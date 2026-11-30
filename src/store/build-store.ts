"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Category, Part, SavedBuild, Selection } from "@/domain/types";

type State = {
  selection: Selection;
  saved: SavedBuild[];
  setPart: (part: Part) => void;
  removePart: (category: Category) => void;
  replace: (selection: Selection) => void;
  save: (name: string) => void;
  removeSaved: (id: string) => void;
};

export const useBuildStore = create<State>()(persist((set) => ({
  selection: {},
  saved: [],
  setPart: (part) => set((state) => ({ selection: { ...state.selection, [part.category]: part.id } })),
  removePart: (category) => set((state) => {
    const selection = { ...state.selection };
    delete selection[category];
    return { selection };
  }),
  replace: (selection) => set({ selection: { ...selection } }),
  save: (name) => set((state) => ({
    saved: [{ id: crypto.randomUUID(), name, selection: { ...state.selection } }, ...state.saved],
  })),
  removeSaved: (id) => set((state) => ({ saved: state.saved.filter((build) => build.id !== id) })),
}), {
  name: "rigforge:builds",
  partialize: ({ selection, saved }) => ({ selection, saved }),
}));

function subscribe(onChange: () => void) {
  const start = useBuildStore.persist?.onHydrate(onChange);
  const end = useBuildStore.persist?.onFinishHydration(onChange);
  return () => { start?.(); end?.(); };
}

export function useBuildReady() {
  return useSyncExternalStore(subscribe, () => useBuildStore.persist?.hasHydrated() ?? true, () => false);
}
