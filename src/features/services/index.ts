import api from "../api";
import { Personagem}  from  "../types/index";

export async function getPersonagemList(): Promise<Personagem[]> {
  const response = await api.get<Personagem[]>("/people");
  return response.data;
}
