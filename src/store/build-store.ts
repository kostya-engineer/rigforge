"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, type PersistStorage } from "zustand/middleware";
import type { Category, Part, SavedBuild, Selection } from "@/domain/types";

type Draft = { selection: Selection; biosVersion: string; budget: number | null; saved: SavedBuild[] };
type State = Draft & {
  setPart: (part: Part) => void;
  removePart: (category: Category) => void;
  replace: (selection: Selection, biosVersion?: string) => void;
  setBudget: (budget: number | null) => void;
  setBios: (biosVersion: string) => void;
  save: (name: string) => void;
  removeSaved: (id: string) => void;
};

export function createBuildStore(storage?: PersistStorage<Draft>) {
  return create<State>()(persist((set) => ({
    selection: {},
    saved: [],
    biosVersion: "",
    budget: null,
    setPart: (part) => set((state) => ({
      selection: { ...state.selection, [part.category]: part.id },
      biosVersion: part.category === "board" && part.id !== state.selection.board ? "" : state.biosVersion,
    })),
    removePart: (category) => set((state) => {
      const selection = { ...state.selection };
      delete selection[category];
      return { selection, biosVersion: category === "board" ? "" : state.biosVersion };
    }),
    replace: (selection, biosVersion = "") => set({ selection: { ...selection }, biosVersion: selection.board ? biosVersion : "" }),
    setBudget: (budget) => set({ budget }),
    setBios: (biosVersion) => set((state) => ({ biosVersion: state.selection.board ? biosVersion : "" })),
    save: (name) => set((state) => ({
      saved: [{ id: crypto.randomUUID(), name, selection: { ...state.selection }, biosVersion: state.biosVersion }, ...state.saved],
    })),
    removeSaved: (id) => set((state) => ({ saved: state.saved.filter((build) => build.id !== id) })),
  }), {
    name: "rigforge:builds",
    partialize: ({ selection, saved, biosVersion, budget }) => ({ selection, saved, biosVersion, budget }),
    ...(storage ? { storage } : {}),
  }));
}

export const useBuildStore = createBuildStore();

function subscribe(onChange: () => void) {
  const start = useBuildStore.persist?.onHydrate(onChange);
  const end = useBuildStore.persist?.onFinishHydration(onChange);
  return () => { start?.(); end?.(); };
}

export function useBuildReady() {
  return useSyncExternalStore(subscribe, () => useBuildStore.persist?.hasHydrated() ?? true, () => false);
}
