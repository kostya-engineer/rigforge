"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { categories, type Selection } from "@/domain/types";
import { useBuildReady, useBuildStore } from "@/store/build-store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function UseSelection({ selection, biosVersion, label = "Открыть в конфигураторе" }: { selection: Selection; biosVersion?: string; label?: string }) {
  const router = useRouter();
  const ready = useBuildReady();
  const draft = useBuildStore((state) => state.selection);
  const draftBios = useBuildStore((state) => state.biosVersion);
  const targetBios = biosVersion ?? (draft.board === selection.board ? draftBios : "");
  const replace = useBuildStore((state) => state.replace);
  const wouldReplace = categories.some((category) => draft[category] !== undefined && draft[category] !== selection[category]) || (Boolean(draftBios) && draftBios !== targetBios);

  function open() {
    replace(selection, targetBios);
    toast.success("Сборка загружена");
    router.push("/builder");
  }

  if (!wouldReplace) return <Button disabled={!ready} onClick={open}>{label}<ArrowUpRight size={16} /></Button>;

  return (
    <Dialog>
      <DialogTrigger asChild><Button disabled={!ready}>{label}<ArrowUpRight size={16} /></Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Заменить текущий черновик?</DialogTitle>
        <DialogDescription>Конфигуратор загрузит новую конфигурацию. Ранее сохранённые сборки по-прежнему будут в списке.</DialogDescription>
        <div className="dialog-actions">
          <DialogClose asChild><Button variant="outline">Отмена</Button></DialogClose>
          <DialogClose asChild><Button onClick={open}>Заменить</Button></DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
