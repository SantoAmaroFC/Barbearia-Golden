import { useQuery } from "@tanstack/react-query";

import { api } from "../../../lib/api";
import type { Barbeiro } from "../types/barbeiro.types";

// GET /barbeiros é protegido por JWT (o token é enviado pelo interceptor do api.ts)
export function useBarbeiros() {
  return useQuery({
    queryKey: ["barbeiros"],
    queryFn: async () => {
      const response = await api.get<Barbeiro[]>("/barbeiros");
      return response.data;
    },
    staleTime: 60_000,
    gcTime: 5 * 60_000,
  });
}
