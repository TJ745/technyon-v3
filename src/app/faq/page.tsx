import type { Metadata } from "next";
import { FAQ_PAGE } from "@/lib/constants";
import FaqPage from "@/components/sections/FaqPage";

export const metadata: Metadata = {
  title: FAQ_PAGE.title,
  description: FAQ_PAGE.description,
};

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <FaqPage />
    </main>
  );
}
