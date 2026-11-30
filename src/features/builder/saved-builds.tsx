"use client";

import Link from "next/link";
import { Bookmark, FolderOpen, Save, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { summarize } from "@/domain/builds";
import { totalText } from "@/i18n/prices";
import { useBuildStore } from "@/store/build-store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UseSelection } from "@/features/presets/use-selection";

export function SaveBuild({ disabled }: { disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const save = useBuildStore((state) => state.save);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || disabled) return;
    save(name.trim());
    setOpen(false);
    setName("");
    toast.success("Сборка сохранена");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button className="w-full" disabled={disabled}><Save size={17} /> Сохранить сборку</Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Сохранить сборку</DialogTitle>
        <DialogDescription>Она появится в списке сохранённых сборок в этом браузере.</DialogDescription>
        <form onSubmit={submit} className="dialog-form">
          <label className="field"><span>Название сборки</span><input autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} required maxLength={60} placeholder="Например, ПК для 1440p" /></label>
          <div className="dialog-actions"><DialogClose asChild><Button variant="outline">Отмена</Button></DialogClose><Button type="submit" disabled={!name.trim()}>Сохранить</Button></div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function SavedBuilds() {
  const saved = useBuildStore((state) => state.saved);
  const removeSaved = useBuildStore((state) => state.removeSaved);
  return (
    <section className="panel saved-section" aria-labelledby="saved-heading">
      <h2 id="saved-heading"><Bookmark size={21} /> Сохранённые сборки</h2>
      {saved.length === 0 ? <div className="saved-empty"><FolderOpen size={24} /><p>Здесь появятся сборки, которые ты сохранишь.</p></div>
        : <ul className="saved-list">{saved.map((build) => {
          const cost = summarize(build.selection);
          return <li key={build.id}>
            <div><strong>{build.name}</strong><small>{cost.count} из 8 · {totalText(cost)}{cost.missingPrices ? " · неполная сумма" : ""}</small></div>
            <div className="saved-actions">
              <UseSelection selection={build.selection} biosVersion={build.biosVersion ?? ""} label="Загрузить" />
              <Button asChild variant="outline"><Link href={`/compare?left=saved:${build.id}`}>Сравнить</Link></Button>
              <Dialog>
                <DialogTrigger asChild><Button size="icon" variant="ghost" aria-label={`Удалить ${build.name}`}><Trash2 size={17} /></Button></DialogTrigger>
                <DialogContent><DialogTitle>Удалить сборку?</DialogTitle><DialogDescription>Сохранённый вариант «{build.name}» будет удалён из этого браузера.</DialogDescription>
                  <div className="dialog-actions"><DialogClose asChild><Button variant="outline">Отмена</Button></DialogClose>
                    <DialogClose asChild><Button onClick={() => { removeSaved(build.id); toast.success("Сборка удалена"); }}>Удалить</Button></DialogClose></div>
                </DialogContent>
              </Dialog>
            </div>
          </li>;
        })}</ul>}
    </section>
  );
}
