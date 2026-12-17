import { create } from "zustand";

type IncidentState = {
  activeIncidentId: string | null;
  setActiveIncidentId: (id: string | null) => void;
};

export const useIncidentStore = create<IncidentState>((set) => ({
  activeIncidentId: null,
  setActiveIncidentId: (id) => set({ activeIncidentId: id }),
}));
