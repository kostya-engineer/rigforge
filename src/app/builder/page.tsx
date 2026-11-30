import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Suspense } from "react";
import { BuilderRoute } from "@/features/builder/builder";
import { CardSkeletons } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Конфигуратор" };

export default function BuilderPage() {
  return (
    <div className="container-shell page-space builder-space">
      <PageHeading label="Конфигуратор" title="Собери свой ПК" description="Выбирай компоненты по категориям. Стоимость и совместимость обновляются сразу." />
      <Suspense fallback={<CardSkeletons label="Загрузка конфигуратора" />}><BuilderRoute /></Suspense>
    </div>
  );
}
