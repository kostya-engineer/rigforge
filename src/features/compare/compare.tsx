"use client";

import Link from "next/link";
import { GitCompareArrows } from "lucide-react";
import { useState } from "react";
import { presets } from "@/data/presets";
import { partName } from "@/data/parts";
import { summarize } from "@/domain/builds";
import { checkCompatibility } from "@/domain/compatibility";
import { categories, type Selection } from "@/domain/types";
import { money, t } from "@/i18n";
import { useBuildReady, useBuildStore } from "@/store/build-store";
import { Button } from "@/components/ui/button";
import { CardSkeletons } from "@/components/ui/skeleton";

type Candidate = { id: string; name: string; selection: Selection };

function compareValues(candidate: Candidate): { name: string; value: string; href?: string }[] {
  const { selected, count, total, watts, recommendedPsu } = summarize(candidate.selection);
  const { issues, complete, valid } = checkCompatibility(candidate.selection);
  return [
    { name: "Примерная стоимость", value: money(total) },
    { name: "Расчётная нагрузка", value: `≈ ${watts} Вт` },
    { name: "БП с запасом", value: watts ? `от ${recommendedPsu} Вт` : "—" },
    { name: "Совместимость", value: !valid ? t.builder.conflict : issues.length ? "Есть замечания" : complete ? t.builder.compatible : `${count} из ${categories.length} компонентов` },
    ...categories.map((category) => {
      const part = selected[category];
      return { name: t.categories[category], value: part ? partName(part) : "—", href: part && `/components/${part.id}` };
    }),
  ];
}

export function Compare({ initialLeft }: { initialLeft?: string }) {
  const draft = useBuildStore((state) => state.selection);
  const saved = useBuildStore((state) => state.saved);
  const ready = useBuildReady();
  const [leftId, setLeftId] = useState(initialLeft ?? "preset:spark");
  const [rightId, setRightId] = useState("");
  const [differences, setDifferences] = useState(false);
  const options: Candidate[] = [
    ...presets.map((preset) => ({ id: `preset:${preset.id}`, name: `${preset.name} · ${preset.title}`, selection: preset.selection })),
    ...saved.map((build) => ({ id: `saved:${build.id}`, name: `Сохранено · ${build.name}`, selection: build.selection })),
  ];
  if (summarize(draft).count) options.push({ id: "draft", name: "Текущая сборка", selection: draft });
  const left = options.find(({ id }) => id === leftId) ?? options[0];
  const right = options.find(({ id }) => id === rightId) ?? options.find(({ id }) => id !== left.id) ?? options[0];
  const rightValues = compareValues(right);
  const rows = compareValues(left).map((item, index) => ({ left: item, right: rightValues[index] }))
    .filter((row) => !differences || row.left.value !== row.right.value);
  const priceDifference = summarize(right.selection).total - summarize(left.selection).total;

  if (!ready) return <CardSkeletons label="Загрузка сборок" />;

  return (
    <>
      <div className="panel compare-controls">
        <label className="field"><span>Первая сборка</span><select value={left.id} onChange={(event) => setLeftId(event.target.value)}>{options.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label className="field"><span>Вторая сборка</span><select value={right.id} onChange={(event) => setRightId(event.target.value)}>{options.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label className="check-label"><input type="checkbox" checked={differences} onChange={(event) => setDifferences(event.target.checked)} /> Только различия</label>
      </div>
      {rows.length ? <div className="panel compare-table"><table>
        <caption className="sr-only">Характеристики двух сборок</caption>
        <thead><tr><th scope="col">Параметр</th><th scope="col">{left.name}</th><th scope="col">{right.name}</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row.left.name}><th scope="row">{row.left.name}</th>
          {[row.left, row.right].map((cell, index) => <td key={index}>{cell.href ? <Link href={cell.href}>{cell.value}</Link> : cell.value}</td>)}
        </tr>)}</tbody>
      </table></div> : <div className="panel empty"><GitCompareArrows size={28} /><h2>Различий нет</h2><p>Выбери другую конфигурацию или покажи все параметры.</p><Button variant="outline" onClick={() => setDifferences(false)}>Показать все параметры</Button></div>}
      <p className="fine-print" role="status">{priceDifference === 0 ? "Примерная стоимость сборок совпадает." : `Вторая сборка ${priceDifference > 0 ? "дороже" : "дешевле"} на ${money(Math.abs(priceDifference))}.`}</p>
    </>
  );
}
