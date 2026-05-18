import type { Metadata } from "next";
import { PRODUCTS_PAGE } from "@/lib/constants";
import ProductsPage from "@/components/sections/ProductsPage";

export const metadata: Metadata = {
  title: PRODUCTS_PAGE.title,
  description: PRODUCTS_PAGE.description,
};

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <ProductsPage />
    </main>
  );
}
