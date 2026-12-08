import { useQuery } from "@tanstack/react-query";

import { api } from "../../../lib/api";
import type { BarbeiroDisponivel } from "../types/cliente.types";

// GET /barbeiros/disponiveis exige login (cliente ou barbeiro); o token vai pelo api.ts
export function useBarbeirosDisponiveis() {
  return useQuery({
    queryKey: ["barbeiros", "disponiveis"],
    queryFn: async () => {
      const response = await api.get<BarbeiroDisponivel[]>(
        "/barbeiros/disponiveis"
      );
      return response.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
  });
}
