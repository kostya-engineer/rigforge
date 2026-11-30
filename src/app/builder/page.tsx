import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Builder } from "@/features/builder/builder";
import { isCategory } from "@/domain/builds";

export const metadata: Metadata = { title: "Конфигуратор" };

export default async function BuilderPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return (
    <div className="container-shell page-space builder-space">
      <PageHeading label="Конфигуратор" title="Собери свой ПК" description="Выбирай компоненты по категориям. Стоимость и совместимость обновляются сразу." />
      <Builder category={typeof category === "string" && isCategory(category) ? category : "cpu"} />
    </div>
  );
}
