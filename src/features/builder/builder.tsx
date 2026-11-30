"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, SearchX } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CardSkeletons } from "@/components/ui/skeleton";
import { categoryIcons } from "@/components/category-icon";
import { partName } from "@/data/parts";
import { isCategory } from "@/domain/builds";
import { rankOptions } from "@/domain/selection-check";
import { categories, type Category, type Part } from "@/domain/types";
import { t } from "@/i18n";
import { useBuildReady, useBuildStore } from "@/store/build-store";
import { PartCard } from "@/features/catalog/part-card";
import { BuildSummary } from "./build-summary";
import { SavedBuilds } from "./saved-builds";

export function BuilderRoute() {
  const values = useSearchParams().getAll("category");
  const category = values.length === 1 && isCategory(values[0]) ? values[0] : "cpu";
  return <Builder category={category} />;
}

function Builder({ category }: { category: Category }) {
  const [query, setQuery] = useState("");
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const ready = useBuildReady();
  const selection = useBuildStore((state) => state.selection);
  const biosVersion = useBuildStore((state) => state.biosVersion);
  const setPart = useBuildStore((state) => state.setPart);
  const removePart = useBuildStore((state) => state.removePart);
  const ranked = rankOptions(category, selection, biosVersion);
  const hasReference = categories.some((key) => key !== category && selection[key]);
  const options = ranked.filter(({ part, status }) =>
    (!onlyCompatible || status === "COMPATIBLE") && partName(part).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const hasConflict = ranked.some(({ part, status }) => selection[category] === part.id && status === "INCOMPATIBLE");
  const alternatives = hasConflict
    ? ranked.filter(({ part, status, issues }) => part.id !== selection[category] &&
      (status === "COMPATIBLE" || (status === "WARNING" && issues.every((issue) => issue.id.startsWith("cpu-bios")))))
      .filter(({ status }) => !onlyCompatible || status === "COMPATIBLE").slice(0, 3)
    : [];
  const memoryGuide = category === "ram" && selection.board
    ? ranked.find(({ status }) => status === "COMPATIBLE")?.part
    : undefined;

  function choose(part: Part) {
    if (selection[part.category] === part.id) {
      remove(part.category);
    } else {
      setPart(part);
      toast.success(selection[part.category] ? "Компонент заменён" : "Компонент добавлен", { description: partName(part) });
    }
  }

  function remove(key: Category) {
    removePart(key);
    toast("Компонент убран из сборки");
  }

  function pickCategory(key: Category) {
    setQuery("");
    const url = new URL(window.location.href);
    url.searchParams.set("category", key);
    window.history.replaceState(null, "", url);
  }

  if (!ready) return <CardSkeletons label="Загрузка черновика сборки" />;

  return (
    <>
      <div className="builder-layout">
        <aside className="side-panel panel">
          <h2>Категории</h2>
          {categories.map((key) => {
            const Icon = categoryIcons[key];
            return <button className="side-button" key={key} onClick={() => pickCategory(key)} aria-pressed={key === category}><Icon size={17} /> {t.categories[key]}{selection[key] && <span className="selection-dot" aria-label="Выбрано" />}</button>;
          })}
          <Link href="/builds" className="text-link side-link">Готовые сборки <ArrowRight size={15} /></Link>
        </aside>
        <section className="builder-options" aria-labelledby="builder-options">
          <h2 id="builder-options">{t.categories[category]}</h2>
          <div className="builder-controls">
            <label className="field search-field"><span className="sr-only">Поиск модели</span><Search size={17} /><input type="search" placeholder="Поиск модели" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
            <label className="check-label"><input type="checkbox" checked={onlyCompatible} onChange={(event) => setOnlyCompatible(event.target.checked)} /> Только совместимые компоненты</label>
          </div>
          {category === "board" && selection.cpu && <p className="summary-note">Платы отсортированы по результату проверки с выбранным процессором. Для подтверждения BIOS выбери плату и укажи установленную версию.</p>}
          {memoryGuide?.category === "ram" && <p className="summary-note">Подходящий тип памяти — {memoryGuide.specs.memory}.</p>}
          {alternatives.length > 0 && <div className="builder-alternatives panel"><strong>Варианты замены</strong>
            {alternatives.map(({ part, status }) => <Button key={part.id} size="sm" variant="outline" onClick={() => choose(part)}>{partName(part)}{status === "WARNING" ? " · проверь BIOS" : ""}</Button>)}
          </div>}
          {category === "cpu" && selection.cpu && <Button variant="outline" size="sm" className="mt-2" onClick={() => pickCategory("board")}>Подобрать материнскую плату <ArrowRight size={15} /></Button>}
          <p className="result-line" role="status">Вариантов: {options.length}</p>
          {options.length > 0 ? <div className="builder-grid">{options.map(({ part, status, issues }) => <PartCard part={part} chosen={selection[category] === part.id} key={part.id} onChoose={() => choose(part)}
              assessment={hasReference ? { status, message: issues.find((issue) => issue.status === status)?.message } : undefined} />)}</div>
            : <div className="empty panel"><SearchX size={27} /><h3>Нет подходящих моделей</h3><p>{onlyCompatible ? "Показаны только позиции с подтверждёнными проверками. Уточни выбранные детали или отключи фильтр, чтобы увидеть варианты с предупреждениями." : "Измени запрос."}</p><Button variant="outline" onClick={() => { setQuery(""); setOnlyCompatible(false); }}>Сбросить</Button></div>}
        </section>
        <BuildSummary selection={selection} onRemove={remove} onCategory={pickCategory} />
      </div>
      <SavedBuilds />
    </>
  );
}
