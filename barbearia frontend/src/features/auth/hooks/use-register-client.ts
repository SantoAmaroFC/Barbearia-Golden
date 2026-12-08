import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { registerClient } from "../services/auth.service";

export function useRegisterClient() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: registerClient,
    onSuccess: () => {
      navigate("/login?tipo=cliente", { state: { registered: true } });
    },
  });
}
