import { create } from "zustand";

type ScenarioState = {
  activeScenarioId: string | null;
  setActiveScenarioId: (id: string | null) => void;
};

export const useScenarioStore = create<ScenarioState>((set) => ({
  activeScenarioId: null,
  setActiveScenarioId: (id) => set({ activeScenarioId: id }),
}));
