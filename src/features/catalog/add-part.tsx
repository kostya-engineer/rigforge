"use client";

import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { partName } from "@/data/parts";
import type { Part } from "@/domain/types";
import { useBuildStore, useBuildReady } from "@/store/build-store";

export function AddPart({ part }: { part: Part }) {
  const router = useRouter();
  const ready = useBuildReady();
  const setPart = useBuildStore((state) => state.setPart);
  const selected = useBuildStore((state) => state.selection[part.category]);
  function add() {
    if (selected !== part.id) {
      setPart(part);
      toast.success(selected ? "Компонент заменён" : "Компонент добавлен", { description: partName(part) });
    }
    router.push(`/builder?category=${part.category}`);
  }
  return <Button disabled={!ready} onClick={add}>{selected !== part.id && <Plus size={17} />}{selected === part.id ? "Открыть сборку" : selected ? "Заменить в сборке" : "Добавить в сборку"}</Button>;
}
