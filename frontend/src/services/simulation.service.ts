import { api } from "@/services/api";

export async function runSimulation(scenarioId: string) {
  const { data } = await api.post(`/simulations/${scenarioId}/run`);
  return data;
}
