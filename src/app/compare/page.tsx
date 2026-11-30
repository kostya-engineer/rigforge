import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Compare } from "@/features/compare/compare";

export const metadata: Metadata = { title: "Сравнение сборок" };

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ left?: string | string[] }> }) {
  const { left } = await searchParams;
  const initialLeft = typeof left === "string" ? left : undefined;
  return (
    <div className="container-shell page-space">
      <PageHeading label="Сравнение" title="Сравни сборки" description="Посмотри состав, примерную стоимость и расчётную нагрузку двух конфигураций рядом." />
      <Compare key={initialLeft} initialLeft={initialLeft} />
    </div>
  );
}
