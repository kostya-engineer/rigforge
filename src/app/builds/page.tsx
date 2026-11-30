import type { Metadata } from "next";
import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { presets } from "@/data/presets";
import { BuildCard } from "@/features/presets/build-card";

export const metadata: Metadata = { title: "Готовые сборки" };

export default function BuildsPage() {
  return (
    <div className="container-shell page-space">
      <PageHeading label="Готовые конфигурации" title="Готовые сборки" description="Четыре конфигурации для игр и работы. Открой любую в конфигураторе и адаптируй под себя."
        action={<Button asChild variant="outline"><Link href="/compare"><GitCompareArrows size={18} /> Сравнить сборки</Link></Button>} />
      <div className="preset-grid">{presets.map((preset) => <div className="scroll-target" id={preset.id} key={preset.id}><BuildCard preset={preset} interactive /></div>)}</div>
      <p className="fine-print">Цены в UZS приведены для ориентира. Фотографии иллюстрируют тип ПК.</p>
    </div>
  );
}
