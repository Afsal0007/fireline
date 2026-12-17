import { api } from "@/services/api";

export async function listTeams() {
  const { data } = await api.get("/teams");
  return data;
}
