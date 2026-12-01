import api from "../api";
import type { Personagem } from "../types";

export async function getPersonagemList(): Promise<Personagem[]> {
  const response = await api.get<Personagem[]>("/people");
  return response.data;
}
