import { useQuery } from "@tanstack/react-query";
import { getPersonagemList } from "../services/index";

export function usePersonagem() {
  return useQuery({
    queryKey: ["personagem-list"],
    queryFn: getPersonagemList,
  });
}