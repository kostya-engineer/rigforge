import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import Link from "next/link";
import { ArrowUpRight, Cpu, Gpu, MemoryStick } from "lucide-react";
import { summarize } from "@/domain/builds";
import { totalLabel, totalText } from "@/i18n/prices";
import type { Preset } from "@/domain/types";
import { Button } from "@/components/ui/button";
import { UseSelection } from "./use-selection";

export function BuildCard({ preset, interactive = false }: { preset: Preset; interactive?: boolean }) {
  const cost = summarize(preset.selection);
  const { selected } = cost;
  return (
    <article className={`build-card tone-${preset.tone}`}>
      <div className="build-visual">
        <Image src={publicAsset(preset.image)} alt="" fill sizes="(max-width: 620px) 92vw, (max-width: 950px) 46vw, 31vw" />
        <span className="pill">{preset.label}</span>
      </div>
      <div className="build-body">
        <div><p className="card-overline">{preset.title}</p><h3>{preset.name}</h3></div>
        <p className="muted">{preset.description}</p>
        <ul className="build-specs">
          <li><Cpu /> {selected.cpu?.name}</li>
          <li><Gpu /> {selected.gpu?.name}</li>
          <li><MemoryStick /> {selected.ram?.specs.capacityGb} ГБ {selected.ram?.specs.memory}</li>
        </ul>
        <div className="build-bottom">
          <div><small>{totalLabel(cost)}</small><strong>{totalText(cost)}</strong></div>
          {interactive ? <Link href={`/compare?left=preset:${preset.id}`} className="text-link">Сравнить <ArrowUpRight size={14} /></Link>
            : <Button asChild variant="outline" size="icon"><Link href={`/builds#${preset.id}`} aria-label={`Подробнее о ${preset.name}`}><ArrowUpRight size={17} /></Link></Button>}
        </div>
        {interactive && <>
          <details className="preset-details">
            <summary>Все комплектующие</summary>
            <ul>{Object.values(selected).map((part) => <li key={part.id}><Link href={`/components/${part.id}`}>{part.brand} {part.name}</Link></li>)}</ul>
          </details>
          <UseSelection selection={preset.selection} />
        </>}
      </div>
    </article>
  );
}
