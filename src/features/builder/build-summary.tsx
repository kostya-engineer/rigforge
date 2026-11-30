"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ChevronUp, CircleDashed, ShieldCheck, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { categoryIcons } from "@/components/category-icon";
import { partName } from "@/data/parts";
import { summarize } from "@/domain/builds";
import { checkCompatibility } from "@/domain/compatibility";
import { categories, type Category, type Selection } from "@/domain/types";
import { money, t } from "@/i18n";
import { SaveBuild } from "./saved-builds";

export function BuildSummary({ selection, onRemove, onCategory }: { selection: Selection; onRemove: (category: Category) => void; onCategory: (category: Category) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selected, count, total, watts, recommendedPsu } = summarize(selection);
  const { issues, complete, valid } = checkCompatibility(selection);
  const state = !valid ? "error" : issues.length ? "warning" : complete ? "good" : "pending";
  const Icon = !valid || issues.length ? AlertTriangle : complete ? ShieldCheck : CircleDashed;
  const status = !valid ? t.builder.conflict : issues.length ? "Есть замечания" : complete ? t.builder.compatible : t.builder.incomplete;

  const summary = (mobile: boolean) => (
    <div className="summary-body">
      <div className="progress-meta"><span>Комплектующие</span><span>{count} / {categories.length}</span></div>
      <progress value={count} max={categories.length} aria-label="Заполненные категории" />
      <ul className="selection-list">
        {categories.map((key) => {
          const PartIcon = categoryIcons[key];
          const part = selected[key];
          return <li key={key}>
            <button className="selection-jump" onClick={() => {
              if (mobile) setMobileOpen(false);
              onCategory(key);
            }}><PartIcon size={16} /><span><small>{t.categories[key]}</small><strong>{part ? partName(part) : "Не выбран"}</strong></span></button>
            {part && <Button variant="ghost" size="icon" aria-label={`Убрать ${partName(part)}`} onClick={() => onRemove(key)}><X size={15} /></Button>}
          </li>;
        })}
      </ul>
      <div className="summary-cost"><span>{t.builder.estimated}</span><strong>{money(total)}</strong></div>
      <div className="summary-metric"><span><Zap size={16} /> {t.builder.watts}</span><strong>{count ? `≈ ${watts} Вт` : "—"}</strong></div>
      {watts > 0 && <div className="summary-metric"><span>БП с запасом</span><strong>от {recommendedPsu} Вт</strong></div>}
      <div className={`compat ${state}`} role="status"><Icon size={18} /><div><strong>{status}</strong>
        {issues.length > 0 && <ul>{issues.map((issue) => <li key={issue.id}>{issue.message}</li>)}</ul>}
        {complete && valid && <p>Перед покупкой сверь версии BIOS, кабели и зазоры по спецификациям.</p>}
      </div></div>
      <SaveBuild disabled={count === 0} />
      {count > 0 && (mobile
        ? <DialogClose asChild><Link className="text-link" href="/compare?left=draft">Сравнить текущую сборку</Link></DialogClose>
        : <Link className="text-link" href="/compare?left=draft">Сравнить текущую сборку</Link>)}
    </div>
  );

  return (
    <>
      <aside className="panel builder-summary"><h2>{t.builder.summary}</h2>{summary(false)}</aside>
      <div className="mobile-summary">
        <div><small>{count} / {categories.length} компонентов</small><strong>{money(total)}</strong></div>
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger asChild><Button variant={valid ? "default" : "outline"} aria-label="Открыть сводку сборки">Сводка <ChevronUp size={16} /></Button></DialogTrigger>
          <DialogContent><DialogTitle>{t.builder.summary}</DialogTitle><DialogDescription>Состав, стоимость и совместимость</DialogDescription>{summary(true)}</DialogContent>
        </Dialog>
      </div>
    </>
  );
}
