import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Upgrade } from "@/features/upgrade/upgrade";

export const metadata: Metadata = { title: "Обновление ПК" };

export default function UpgradePage() {
  return (
    <div className="container-shell page-space">
      <PageHeading label="Апгрейд" title="Обнови свой ПК" description="Выбери исходную конфигурацию, задачу и бюджет. Найди подходящую замену из демокаталога." />
      <Upgrade />
    </div>
  );
}
