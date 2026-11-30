"use client";

import { useState } from "react";
import { Boxes, Search, SearchX } from "lucide-react";
import { categoryIcons } from "@/components/category-icon";
import { Button } from "@/components/ui/button";
import { categories, type Category } from "@/domain/types";
import { parts, partName } from "@/data/parts";
import { money, t } from "@/i18n";
import { PartCard } from "./part-card";

const priceLimits = [2000000, 5000000, 10000000];

export function Catalog() {
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [limit, setLimit] = useState("");
  const [sort, setSort] = useState("default");

  const pool = parts.filter((part) => category === "all" || part.category === category);
  const brands = [...new Set(pool.map((part) => part.brand))].sort();
  const match = query.trim().toLocaleLowerCase();
  const results = pool.filter((part) => (!brand || part.brand === brand) && (!limit || (part.price.amount !== null && part.price.amount <= Number(limit)))
    && `${partName(part)} ${t.categories[part.category]}`.toLocaleLowerCase().includes(match));

  if (sort === "price-asc") results.sort((a, b) => (a.price.amount ?? Infinity) - (b.price.amount ?? Infinity));
  if (sort === "price-desc") results.sort((a, b) => (b.price.amount ?? -Infinity) - (a.price.amount ?? -Infinity));
  if (sort === "name") results.sort((a, b) => partName(a).localeCompare(partName(b), "ru"));

  function reset() {
    setCategory("all"); setQuery(""); setBrand(""); setLimit(""); setSort("default");
  }

  return (
    <div className="catalog-layout">
      <aside className="side-panel panel">
        <h2>Категории</h2>
        <button className="side-button" aria-pressed={category === "all"} onClick={() => { setCategory("all"); setBrand(""); }}><Boxes size={17} /> Все компоненты</button>
        {categories.map((item) => {
          const Icon = categoryIcons[item];
          return <button className="side-button" key={item} aria-pressed={category === item} onClick={() => { setCategory(item); setBrand(""); }}><Icon size={17} /> {t.categories[item]}</button>;
        })}
      </aside>
      <section aria-label="Результаты каталога">
        <div className="filter-bar panel">
          <label className="field search-field"><span className="sr-only">Поиск по моделям</span><Search size={18} /><input type="search" placeholder="Название или бренд" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label className="field"><span className="sr-only">Бренд</span><select value={brand} onChange={(event) => setBrand(event.target.value)}><option value="">Все бренды</option>{brands.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field"><span className="sr-only">Максимальная цена</span><select value={limit} onChange={(event) => setLimit(event.target.value)}><option value="">Любая цена</option>{priceLimits.map((item) => <option key={item} value={item}>До {money(item)}</option>)}</select></label>
          <label className="field"><span className="sr-only">Сортировка</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="default">По умолчанию</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="name">По названию</option></select></label>
        </div>
        <div className="result-line"><p role="status">Найдено: {results.length}</p>{(category !== "all" || query || brand || limit || sort !== "default") && <Button size="sm" variant="ghost" onClick={reset}>Сбросить фильтры</Button>}</div>
        {results.length ? <div className="catalog-grid">{results.map((part) => <PartCard part={part} key={part.id} />)}</div>
          : <div className="empty panel"><SearchX size={28} /><h2>Компоненты не найдены</h2><p>Измени запрос или сбрось фильтры.</p><Button variant="outline" onClick={reset}>Сбросить</Button></div>}
      </section>
    </div>
  );
}
