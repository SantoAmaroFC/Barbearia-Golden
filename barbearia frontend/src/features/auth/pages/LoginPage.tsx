import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import SubmitButton from "../components/SubmitButton";
import { useLogin } from "../hooks/use-login";
import type { AccountType } from "../types/auth.types";
import { parseAccountType } from "../utils/account-type";
import { loginErrorMessage } from "../utils/error-message";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Cliente ou barbeiro: vem da URL (?tipo=cliente) e muda no seletor
  const tipo = parseAccountType(searchParams.get("tipo"));
  const justRegistered = Boolean(location.state?.registered);

  const { mutate: login, isPending, error, reset } = useLogin(tipo);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    login({ email: email.trim(), senha });
  }

  function handleTipoChange(novoTipo: AccountType) {
    reset();
    setSearchParams({ tipo: novoTipo }, { replace: true });
  }

  return (
    <AuthShell
      title="Entrar na sua conta"
      subtitle={
        tipo === "cliente"
          ? "Acesse sua área de cliente"
          : "Acesse o painel do barbeiro"
      }
      tipo={tipo}
      onTipoChange={handleTipoChange}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {justRegistered && (
          <p className="text-sm font-medium text-gold">
            Cadastro realizado! Faça login para continuar.
          </p>
        )}

        <Field
          label="E-mail"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="voce@email.com"
        />

        <Field
          label="Senha"
          type="password"
          required
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          placeholder="Sua senha"
        />

        {error && (
          <p className="text-sm font-medium text-danger">
            {loginErrorMessage(error)}
          </p>
        )}

        <SubmitButton
          loading={isPending}
          label="Entrar"
          loadingLabel="Entrando..."
        />
      </form>

      <div className="mt-6 flex items-center justify-center gap-1 text-sm">
        <p className="text-muted">Ainda não tem conta?</p>
        <Link
          to={`/cadastro?tipo=${tipo}`}
          className="font-medium text-gold underline"
        >
          Cadastre-se
        </Link>
      </div>
    </AuthShell>
  );
}
