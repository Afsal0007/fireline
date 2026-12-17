import { api } from "@/services/api";

export async function listEvacuationZones() {
  const { data } = await api.get("/evacuation/zones");
  return data;
}
