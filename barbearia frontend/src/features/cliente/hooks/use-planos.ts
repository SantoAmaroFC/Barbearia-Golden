import { useQuery } from "@tanstack/react-query";

import { api } from "../../../lib/api";
import type { Plano } from "../types/cliente.types";

export function usePlanos() {
  return useQuery({
    queryKey: ["planos"],
    queryFn: async () => {
      const response = await api.get<Plano[]>("/planos");
      return response.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
  });
}
