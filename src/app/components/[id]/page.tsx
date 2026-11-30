import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { AddPart } from "@/features/catalog/add-part";
import { PartVisual } from "@/features/catalog/part-card";
import { parts, partsById, partName } from "@/data/parts";
import { partSpecs } from "@/domain/part-specs";
import { t } from "@/i18n";
import { priceLabel, priceText } from "@/i18n/prices";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() { return parts.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const part = partsById.get((await params).id);
  return { title: part ? partName(part) : "Компонент не найден" };
}

export default async function PartPage({ params }: Props) {
  const part = partsById.get((await params).id);
  if (!part) notFound();
  const sources = part.sources ?? [];
  const cpuSupport = part.category === "board" && part.specs.cpuSupport ? Object.entries(part.specs.cpuSupport) : [];

  return (
    <div className="container-shell page-space">
      <Link className="text-link back-link" href="/components"><ArrowLeft size={17} /> К каталогу</Link>
      <PageHeading label={t.categories[part.category]} title={partName(part)} description="Характеристики используемой в конфигураторе модели." />
      <div className="part-detail">
        <div className="panel detail-visual"><PartVisual part={part} /></div>
        <div className="panel detail-panel">
          <h2>Характеристики</h2>
          <dl className="details-list">{partSpecs(part).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          {part.category === "case" && <p className="fine-print">¹ Допустимая длина видеокарты зависит от расположения радиатора и вентиляторов.</p>}
          {cpuSupport.length > 0 && <details className="preset-details"><summary>Подтверждённые пары CPU и BIOS</summary>
            <ul>{cpuSupport.map(([id, version]) => {
              const cpu = partsById.get(id);
              return <li key={id}>{cpu ? partName(cpu) : id} — {version === "all" ? "все версии по таблице производителя" : `от BIOS ${version}`}</li>;
            })}</ul>
          </details>}
          {sources.length > 0 && <ul className="part-sources">{sources.map((source, index) => <li key={source}><a className="text-link" href={source}>Данные производителя{sources.length > 1 ? ` · ${index + 1}` : ""}</a></li>)}</ul>}
          <p className="detail-price"><small>{priceLabel(part.price)}</small><strong>{priceText(part.price)}</strong></p>
          {part.price.source && part.price.updatedAt && <p className="summary-note">{part.price.source} · <time dateTime={part.price.updatedAt}>{part.price.updatedAt}</time></p>}
          <AddPart part={part} />
        </div>
      </div>
    </div>
  );
}
