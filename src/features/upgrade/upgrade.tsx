"use client";

import Link from "next/link";
import { ArrowRight, SearchX, SlidersHorizontal } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { CardSkeletons } from "@/components/ui/skeleton";
import { parts, partName } from "@/data/parts";
import { presets } from "@/data/presets";
import { summarize } from "@/domain/builds";
import { checkSelection } from "@/domain/selection-check";
import { priceLabel, priceText } from "@/i18n/prices";
import { categories, type Goal, type Selection } from "@/domain/types";
import { suggestUpgrades } from "@/domain/upgrade";
import { money, t } from "@/i18n";
import { useBuildReady, useBuildStore } from "@/store/build-store";
import { UseSelection } from "@/features/presets/use-selection";

const goals: ReadonlyArray<[Goal, string]> = [["1080p", "Игры в Full HD"], ["1440p", "Игры в 1440p"], ["work", "Монтаж и 3D"], ["4k", "Игры в 4K"]];
type Result = { options: ReturnType<typeof suggestUpgrades>; budget: number };

export function Upgrade() {
  const ready = useBuildReady();
  const draft = useBuildStore((state) => state.selection);
  const draftBios = useBuildStore((state) => state.biosVersion);
  const saved = useBuildStore((state) => state.saved);
  const [source, setSource] = useState("manual");
  const [manual, setManual] = useState<Selection>({});
  const [goal, setGoal] = useState<Goal>("1440p");
  const [budget, setBudget] = useState("4000000");
  const [result, setResult] = useState<Result>();
  const sources = [
    ...presets.map((preset) => ({ id: `preset:${preset.id}`, name: preset.name, selection: preset.selection, biosVersion: "" })),
    ...saved.map((build) => ({ id: `saved:${build.id}`, name: `Сохранено · ${build.name}`, selection: build.selection, biosVersion: build.biosVersion ?? "" })),
    ...(summarize(draft).count ? [{ id: "draft", name: "Текущая сборка", selection: draft, biosVersion: draftBios }] : []),
  ];
  const base = sources.find((item) => item.id === source);
  const selection = base?.selection ?? manual;
  const biosVersion = base?.biosVersion ?? "";
  const compatibility = checkSelection(selection, biosVersion);
  const hasConflict = compatibility.status === "INCOMPATIBLE";
  const { count } = summarize(selection);

  function analyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(budget);
    if (!hasConflict && compatibility.complete && Number.isSafeInteger(amount) && amount > 0) {
      setResult({ options: suggestUpgrades(selection, goal, amount, biosVersion), budget: amount });
    }
  }

  if (!ready) return <CardSkeletons label="Загрузка исходных сборок" />;

  return (
    <div className="upgrade-layout">
      <form className="panel upgrade-form" onSubmit={analyze} onChange={() => setResult(undefined)}>
        <h2>Текущая конфигурация</h2>
        <label className="field"><span>Источник</span><select value={source} onChange={(event) => setSource(event.target.value)}>
          <option value="manual">Указать комплектующие</option>{sources.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label>
        {!base && <div className="manual-grid">{categories.map((key) => <label className="field" key={key}><span>{t.categories[key]}</span>
          <select value={manual[key] ?? ""} onChange={(event) => setManual({ ...manual, [key]: event.target.value })}>
            <option value="">Выбрать</option>{parts.filter((part) => part.category === key).map((part) => <option key={part.id} value={part.id}>{partName(part)}</option>)}
          </select></label>)}</div>}
        <div className="manual-grid">
          <label className="field"><span>Задача</span><select value={goal} onChange={(event) => {
            const next = goals.find(([id]) => id === event.target.value);
            if (next) setGoal(next[0]);
          }}>{goals.map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
          <label className="field"><span>Бюджет на замену, UZS</span><input type="number" min="1" step="1" inputMode="numeric" required value={budget} onChange={(event) => setBudget(event.target.value)} /></label>
        </div>
        {hasConflict && <div className="compat error" role="status"><div><strong>{t.builder.conflict}</strong><ul>{compatibility.issues.filter((issue) => issue.status === "INCOMPATIBLE").map((issue) => <li key={issue.id}>{issue.message}</li>)}</ul></div></div>}
        {compatibility.complete && !hasConflict && compatibility.status !== "COMPATIBLE" && <p className="fine-print">В исходной сборке есть непроверенные параметры. Подбор учитывает известные ограничения.</p>}
        {!compatibility.complete && <p className="fine-print" role="status">Укажи все компоненты для проверки замены. Выбрано {count} из {categories.length}.</p>}
        {base && (!compatibility.complete || hasConflict) && <Link className="text-link" href="/builder">Открыть конфигуратор <ArrowRight size={16} /></Link>}
        <Button type="submit" disabled={!compatibility.complete || hasConflict || !Number.isSafeInteger(Number(budget)) || Number(budget) <= 0}><SlidersHorizontal size={18} /> Подобрать апгрейд</Button>
      </form>
      <section className="upgrade-results" aria-labelledby="upgrade-results-heading">
        <h2 id="upgrade-results-heading">Варианты замены</h2>
        {!result ? <div className="empty panel"><SlidersHorizontal size={28} /><h3>Начни с текущего ПК</h3><p>Укажи комплектующие из каталога или выбери готовую сборку для примера.</p></div>
          : result.options.length === 0 ? <div className="empty panel" role="status"><SearchX size={26} /><h3>Подходящих замен нет</h3><p>В демокаталоге нет совместимых улучшений в пределах {money(result.budget)}.</p></div>
          : <>
            <p className="fine-print" role="status">Варианты подобраны отдельно. Цена — за новый компонент, без учёта продажи старого.</p>
            {result.options.map(({ part, previous, reason, selection }) => <article className="panel upgrade-card" key={part.id}>
              <p className="card-overline">{t.categories[part.category]}</p><h3><Link href={`/components/${part.id}`}>{partName(part)}</Link></h3>
              <p className="muted">Вместо {partName(previous)}. {reason}</p>
              <div><p className="detail-price"><small>{priceLabel(part.price)}</small><strong>{priceText(part.price)}</strong></p>
                <UseSelection selection={selection} biosVersion={biosVersion} label="Примерить замену" /></div>
            </article>)}
          </>}
      </section>
    </div>
  );
}
