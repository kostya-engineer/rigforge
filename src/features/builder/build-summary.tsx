"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ChevronUp, CircleDashed, ShieldCheck, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { categoryIcons } from "@/components/category-icon";
import { partName } from "@/data/parts";
import { summarize } from "@/domain/builds";
import { checkSelection } from "@/domain/selection-check";
import { categories, type Category, type Selection } from "@/domain/types";
import { money, t } from "@/i18n";
import { totalLabel, totalText } from "@/i18n/prices";
import { useBuildStore } from "@/store/build-store";
import { SaveBuild } from "./saved-builds";
import { resultLabels, statusTone } from "./status";

export function BuildSummary({ selection, onRemove, onCategory }: { selection: Selection; onRemove: (category: Category) => void; onCategory: (category: Category) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const biosVersion = useBuildStore((state) => state.biosVersion);
  const budget = useBuildStore((state) => state.budget);
  const setBios = useBuildStore((state) => state.setBios);
  const setBudget = useBuildStore((state) => state.setBudget);
  const cost = summarize(selection, budget);
  const { selected, count, watts, recommendedPsu, powerComplete, budgetDelta, missingPrices } = cost;
  const result = checkSelection(selection, biosVersion);
  const conflicts = new Set(result.issues.filter((issue) => issue.status === "INCOMPATIBLE").flatMap((issue) => issue.categories));
  const Icon = result.status === "COMPATIBLE" ? ShieldCheck : result.status === "UNKNOWN" ? CircleDashed : AlertTriangle;
  const status = result.status === "UNKNOWN" && !result.complete ? t.builder.incomplete : resultLabels[result.status];
  const delta = budgetDelta === null ? null : budgetDelta === 0 ? "Равна бюджету" : `${budgetDelta > 0 ? "Выше" : "Ниже"} на ${money(Math.abs(budgetDelta))}`;

  function changeCategory(key: Category, mobile: boolean) {
    if (mobile) setMobileOpen(false);
    onCategory(key);
  }

  const summary = (mobile: boolean) => (
    <div className="summary-body">
      <div className="progress-meta"><span>Комплектующие</span><span>{count} / {categories.length}</span></div>
      <progress value={count} max={categories.length} aria-label="Заполненные категории" />
      <ul className="selection-list">
        {categories.map((key) => {
          const PartIcon = categoryIcons[key];
          const part = selected[key];
          const conflict = conflicts.has(key);
          return <li key={key} className={conflict ? "selection-conflict" : undefined}>
            <button className="selection-jump" onClick={() => changeCategory(key, mobile)}><PartIcon size={16} /><span><small>{t.categories[key]}{conflict ? " · Конфликт" : ""}</small><strong>{part ? partName(part) : "Не выбран"}</strong></span></button>
            {part && <Button variant="ghost" size="icon" aria-label={`Убрать ${partName(part)}`} onClick={() => onRemove(key)}><X size={15} /></Button>}
          </li>;
        })}
      </ul>
      {selected.board && <label className="field"><span>Установленная версия BIOS</span><input value={biosVersion} maxLength={24} onChange={(event) => setBios(event.target.value)} placeholder="Например, 2423" /></label>}
      <label className="field"><span>Бюджет, UZS</span><input value={budget ?? ""} inputMode="numeric" type="number" min={1} step={1} placeholder="Без лимита"
        onChange={(event) => {
          const value = event.target.valueAsNumber;
          setBudget(Number.isSafeInteger(value) && value > 0 ? value : null);
        }} /></label>
      <div className="summary-cost"><span>{totalLabel(cost)}</span><strong>{totalText(cost)}</strong></div>
      {missingPrices > 0 && <p className="summary-note">Позиций без цены: {missingPrices}. Сумма неполная.</p>}
      {delta && <div className="summary-metric"><span>{missingPrices ? "Известная сумма к бюджету" : "Относительно бюджета"}</span><strong>{delta}</strong></div>}
      <div className="summary-metric"><span><Zap size={16} /> {t.builder.watts}</span><strong>{watts ? `≈ ${watts} Вт` : "—"}</strong></div>
      {watts > 0 && <div className="summary-metric"><span>Ориентир по БП</span><strong>от {recommendedPsu} Вт</strong></div>}
      {watts > 0 && !powerComplete && <p className="summary-note">Оценка мощности неполная. Учитываются доступные параметры CPU и GPU.</p>}
      <div className={`compat ${statusTone[result.status]}`} role="status"><Icon size={18} /><div><strong>{status}</strong>
        {result.issues.length > 0 && <ul>{result.issues.map((issue) => <li key={issue.id} className={`issue-${statusTone[issue.status]}`}>{issue.message}</li>)}</ul>}
        {result.status === "COMPATIBLE" && <p>Пройдены проверки по доступным характеристикам.</p>}
      </div></div>
      {conflicts.size > 0 && <div className="conflict-actions" aria-label="Подобрать замену">{[...conflicts].map((key) => <Button key={key} size="sm" variant="outline" onClick={() => changeCategory(key, mobile)}>{t.categories[key]}</Button>)}</div>}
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
        <div><small>{count} / {categories.length} компонентов{missingPrices ? " · неполная сумма" : ""}</small><strong>{totalText(cost)}</strong></div>
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger asChild><Button variant={result.status === "INCOMPATIBLE" ? "outline" : "default"} aria-label="Открыть сводку сборки">Сводка <ChevronUp size={16} /></Button></DialogTrigger>
          <DialogContent><DialogTitle>{t.builder.summary}</DialogTitle><DialogDescription>Состав, стоимость и совместимость</DialogDescription>{summary(true)}</DialogContent>
        </Dialog>
      </div>
    </>
  );
}
