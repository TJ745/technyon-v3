import type { Metadata } from "next";
import { RETURNS_PAGE } from "@/lib/constants";
import ReturnsPage from "@/components/sections/ReturnsPage";

export const metadata: Metadata = {
  title: RETURNS_PAGE.title,
  description: RETURNS_PAGE.description,
};

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <ReturnsPage />
    </main>
  );
}
