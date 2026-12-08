import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { registerBarber } from "../services/auth.service";

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerBarber,
    onSuccess: () => {
      navigate("/login?tipo=barbeiro", { state: { registered: true } });
    },
  });
}
