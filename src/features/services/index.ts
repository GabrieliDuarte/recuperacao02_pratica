import api from "../features/api";
import type { PersonagemListResponse } from "../types";

export async function getPersonagemList(): Promise<PersonagemListResponse> {
  const response = await api.get<PersonagemListResponse>("/people?limit=151");
  return response.data;
}