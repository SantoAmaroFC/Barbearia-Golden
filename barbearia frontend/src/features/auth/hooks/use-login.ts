import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { login } from "../services/auth.service";
import { useAuth } from "../contexts/auth.context";
import type { AccountType, LoginCredentials } from "../types/auth.types";
import { homePath } from "../utils/account-type";

export function useLogin(tipo: AccountType) {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(tipo, credentials),
    onSuccess: (session) => {
      signIn(session);
      // Cliente vai para a página do cliente, barbeiro para o painel
      navigate(homePath(session.tipo));
    },
  });
}
