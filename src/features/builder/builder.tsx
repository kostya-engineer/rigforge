"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, SearchX } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CardSkeletons } from "@/components/ui/skeleton";
import { categoryIcons } from "@/components/category-icon";
import { parts, partName } from "@/data/parts";
import { checkCompatibility } from "@/domain/compatibility";
import { categories, type Category, type Part } from "@/domain/types";
import { t } from "@/i18n";
import { useBuildReady, useBuildStore } from "@/store/build-store";
import { PartCard } from "@/features/catalog/part-card";
import { BuildSummary } from "./build-summary";
import { SavedBuilds } from "./saved-builds";

export function Builder({ category }: { category: Category }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const ready = useBuildReady();
  const selection = useBuildStore((state) => state.selection);
  const setPart = useBuildStore((state) => state.setPart);
  const removePart = useBuildStore((state) => state.removePart);
  const options = parts.filter((part) => part.category === category && partName(part).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
    .filter((part) => !onlyCompatible || !checkCompatibility({ ...selection, [category]: part.id }).issues.some((issue) =>
      issue.severity === "error" && (issue.categories.includes(category) || issue.id === "psu-capacity")));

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
    router.replace(`/builder?category=${key}`, { scroll: false });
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
            <label className="check-label"><input type="checkbox" checked={onlyCompatible} onChange={(event) => setOnlyCompatible(event.target.checked)} /> Без конфликтов с выбором</label>
          </div>
          <p className="result-line" role="status">Вариантов: {options.length}</p>
          {options.length > 0 ? <div className="builder-grid">{options.map((part) => <PartCard part={part} chosen={selection[category] === part.id} key={part.id} onChoose={() => choose(part)} />)}</div>
            : <div className="empty panel"><SearchX size={27} /><h3>Нет подходящих моделей</h3><p>Измени запрос или отключи фильтр совместимости.</p><Button variant="outline" onClick={() => { setQuery(""); setOnlyCompatible(false); }}>Сбросить</Button></div>}
        </section>
        <BuildSummary selection={selection} onRemove={remove} onCategory={pickCategory} />
      </div>
      <SavedBuilds />
    </>
  );
}
