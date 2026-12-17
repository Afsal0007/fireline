import { create } from "zustand";

type SimulationStatus = "idle" | "running" | "complete" | "error";

type SimulationState = {
  status: SimulationStatus;
  setStatus: (status: SimulationStatus) => void;
};

export const useSimulationStore = create<SimulationState>((set) => ({
  status: "idle",
  setStatus: (status) => set({ status }),
}));
