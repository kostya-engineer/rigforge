import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { Category, Part } from "@/domain/types";
import { partSpecs } from "@/domain/builds";
import { partName } from "@/data/parts";
import { money, t } from "@/i18n";
import { Button } from "@/components/ui/button";
import { categoryIcons } from "@/components/category-icon";

const photos: Partial<Record<Category, string>> = { cpu: "cpu", gpu: "gpu", board: "board", ram: "ram", storage: "storage", case: "pc-tower" };

export function PartVisual({ part }: { part: Part }) {
  const { category } = part;
  const cpuPhoto = part.id === "ryzen-7600" ? "cpu" : part.id === "ryzen-7800x3d" ? "board-am5" : undefined;
  const boardPhoto = part.category === "board" && part.specs.socket === "AM5" ? "board-am5" : photos.board;
  const photo = category === "cpu" ? cpuPhoto : category === "board" ? boardPhoto : photos[category];
  const Icon = categoryIcons[category];
  return <div className={`part-visual part-visual-${category}`}>
    {photo ? <Image src={`/images/${photo}.webp`} alt="" fill sizes="(max-width: 620px) 92vw, (max-width: 1000px) 45vw, 30vw" />
      : <Icon size={56} strokeWidth={1.1} />}
    <span>{photo ? (cpuPhoto ? "Фото модели" : "Фото категории") : t.categories[category]}</span>
  </div>;
}

export function PartCard({ part, chosen, onChoose }: { part: Part; chosen?: boolean; onChoose?: () => void }) {
  return (
    <article className={`part-card ${chosen ? "is-chosen" : ""}`}>
      <Link href={`/components/${part.id}`} aria-label={`Характеристики ${partName(part)}`}><PartVisual part={part} /></Link>
      <div className="part-body">
        <p className="card-overline">{t.categories[part.category]} · {part.brand}</p>
        <h3><Link href={`/components/${part.id}`}>{part.name}</Link></h3>
        <div className="part-tags">{partSpecs(part).slice(0, 2).map(([key, value]) => <span key={key} title={key}>{value}</span>)}</div>
        <div className="part-bottom">
          <div><small>Примерная цена</small><strong>{money(part.price)}</strong></div>
          {onChoose
            ? <Button size="icon" variant={chosen ? "default" : "outline"} onClick={onChoose} aria-label={`${chosen ? "Убрать" : "Добавить"} ${partName(part)}`} aria-pressed={Boolean(chosen)}>{chosen ? <Check size={17} /> : <Plus size={17} />}</Button>
            : <Button asChild size="icon" variant="outline"><Link href={`/components/${part.id}`} aria-label={`Открыть ${partName(part)}`}><ArrowUpRight size={17} /></Link></Button>}
        </div>
      </div>
    </article>
  );
}
