import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Catalog } from "@/features/catalog/catalog";

export const metadata: Metadata = { title: "Комплектующие" };

export default function ComponentsPage() {
  return (
    <div className="container-shell page-space">
      <PageHeading label="Каталог" title="Комплектующие" description="Подбери детали для своей конфигурации. Цены ориентировочные, в узбекских сумах (UZS)." />
      <Catalog />
    </div>
  );
}
