import { useQuery } from "@tanstack/react-query";

import { api } from "../../../lib/api";
import type { Servico } from "../types/cliente.types";

export function useServicos() {
  return useQuery({
    queryKey: ["servicos"],
    queryFn: async () => {
      const response = await api.get<Servico[]>("/servicos");
      return response.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
  });
}
