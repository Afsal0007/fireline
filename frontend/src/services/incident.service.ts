import { api } from "@/services/api";

export async function getIncident(id: string) {
  const { data } = await api.get(`/incidents/${id}`);
  return data;
}
