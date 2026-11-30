import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { AddPart } from "@/features/catalog/add-part";
import { PartVisual } from "@/features/catalog/part-card";
import { parts, partsById, partName } from "@/data/parts";
import { partSpecs } from "@/domain/builds";
import { money, t } from "@/i18n";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() { return parts.map(({ id }) => ({ id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const part = partsById.get((await params).id);
  return { title: part ? partName(part) : "Компонент не найден" };
}

export default async function PartPage({ params }: Props) {
  const part = partsById.get((await params).id);
  if (!part) notFound();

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
          <p className="detail-price"><small>Примерная цена</small><strong>{money(part.price)}</strong></p>
          <AddPart part={part} />
        </div>
      </div>
    </div>
  );
}
