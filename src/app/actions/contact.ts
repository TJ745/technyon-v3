"use server";

import { Resend } from "resend";
import { SITE } from "@/lib/constants";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

export type ContactFormState = {
  success: boolean;
  message: string;
};

export async function submitContactForm(
  formData: FormData,
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const subject = formData.get("subject")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !subject || !message) {
    return { success: false, message: "All fields are required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  try {
    await resend.emails.send({
      from: SITE.emailFrom,
      to: [SITE.contactEmail],
      replyTo: email,
      subject: `[${SITE.name} Contact] ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0005; color: #f5f0f2; padding: 32px; border-radius: 12px; border: 1px solid rgba(200,0,58,0.3);">
          <h1 style="color: #d4a843; font-size: 24px; margin-bottom: 8px;">New Contact Message</h1>
          <p style="color: #a08890; font-size: 14px; margin-bottom: 32px;">From the ${SITE.name} website contact form</p>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #a08890; font-size: 13px; width: 100px;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #f5f0f2; font-size: 14px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #a08890; font-size: 13px;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #f5f0f2; font-size: 14px;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #a08890; font-size: 13px;">Subject</td>
              <td style="padding: 12px 0; border-bottom: 1px solid rgba(200,0,58,0.15); color: #f5f0f2; font-size: 14px;">${safeSubject}</td>
            </tr>
          </table>

          <div style="margin-top: 24px;">
            <p style="color: #a08890; font-size: 13px; margin-bottom: 8px;">Message</p>
            <div style="background: rgba(128,0,32,0.15); border: 1px solid rgba(200,0,58,0.2); border-radius: 8px; padding: 16px; color: #f5f0f2; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${safeMessage}</div>
          </div>

          <p style="margin-top: 32px; color: #a08890; font-size: 12px; text-align: center;">
            © 2026 ${SITE.name}. All rights reserved.
          </p>
        </div>
      `,
    });

    return {
      success: true,
      message: "Your message has been sent! We'll get back to you shortly.",
    };
  } catch (error) {
    console.error("Resend error:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again or email us directly.",
    };
  }
}
