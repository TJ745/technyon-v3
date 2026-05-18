import type { Metadata } from "next";
import { WARRANTY_PAGE } from "@/lib/constants";
import WarrantyPage from "@/components/sections/WarrantyPage";

export const metadata: Metadata = {
  title: WARRANTY_PAGE.title,
  description: WARRANTY_PAGE.description,
};

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <WarrantyPage />
    </main>
  );
}
