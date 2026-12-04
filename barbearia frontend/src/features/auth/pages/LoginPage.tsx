import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { GiRazor } from "react-icons/gi";

import { useLogin } from "../hooks/use-login";

const LANDING_URL = import.meta.env.VITE_LANDING_URL ?? "http://localhost:5173";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const location = useLocation();
  const justRegistered = Boolean(location.state?.registered);

  const { mutate: login, isPending, error } = useLogin();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    login({ email, senha });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5">
      <a href={LANDING_URL} className="flex items-center gap-2">
        <GiRazor size={28} color="#c9a45c" />
        <span className="font-display text-lg font-extrabold tracking-[0.12em] text-cream">
          BARBEARIA <span className="text-gold">GOLDEN</span>
        </span>
      </a>

      <div className="mt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold text-cream">
          Entrar na sua conta
        </h2>
        <p className="mb-10 text-muted">Acesse o painel do barbeiro</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        {justRegistered && (
          <p className="text-sm font-medium text-gold">
            Cadastro realizado! Faça login para continuar.
          </p>
        )}

        <div>
          <p className="mb-1 text-sm font-medium text-cream">E-mail</p>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            className="w-full border-b border-border-soft bg-transparent pb-3 text-sm font-medium text-cream"
          />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium text-cream">Senha</p>
          <input
            type="password"
            required
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Sua senha"
            className="w-full border-b border-border-soft bg-transparent pb-3 text-sm font-medium text-cream"
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-danger">
            E-mail ou senha inválidos.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-8 w-full cursor-pointer rounded-full bg-gold py-3 font-semibold text-[#171510] shadow-brand transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
        >
          {isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <div className="mt-6 flex items-center gap-1 text-sm">
        <p className="text-muted">Ainda não tem conta?</p>
        <Link to="/cadastro" className="font-medium text-gold underline">
          Cadastre-se
        </Link>
      </div>
    </div>
  );
}
