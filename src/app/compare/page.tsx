import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Suspense } from "react";
import { CompareRoute } from "@/features/compare/compare";
import { CardSkeletons } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Сравнение сборок" };

export default function ComparePage() {
  return (
    <div className="container-shell page-space">
      <PageHeading label="Сравнение" title="Сравни сборки" description="Посмотри состав, примерную стоимость и расчётную нагрузку двух конфигураций рядом." />
      <Suspense fallback={<CardSkeletons label="Загрузка сравнения" />}><CompareRoute /></Suspense>
    </div>
  );
}
