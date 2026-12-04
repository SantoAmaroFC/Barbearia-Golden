import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { GiRazor } from "react-icons/gi";

import { useRegister } from "../hooks/use-register";

const LANDING_URL = import.meta.env.VITE_LANDING_URL ?? "http://localhost:5173";

const inputClass =
  "w-full border-b border-border-soft bg-transparent pb-3 text-sm font-medium text-cream";

export default function RegisterPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [especialidade, setEspecialidade] = useState("");

  const { mutate: register, isPending, error } = useRegister();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    register({
      nome,
      email,
      senha,
      telefone: telefone || undefined,
      especialidade: especialidade || undefined,
    });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-10">
      <a href={LANDING_URL} className="flex items-center gap-2">
        <GiRazor size={28} color="#c9a45c" />
        <span className="font-display text-lg font-extrabold tracking-[0.12em] text-cream">
          BARBEARIA <span className="text-gold">GOLDEN</span>
        </span>
      </a>

      <div className="mt-10 text-center">
        <h2 className="mb-3 text-3xl font-bold text-cream">Criar conta</h2>
        <p className="mb-10 text-muted">Cadastre-se como barbeiro</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        <div>
          <p className="mb-1 text-sm font-medium text-cream">Nome</p>
          <input
            required
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            placeholder="Seu nome"
            className={inputClass}
          />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium text-cream">E-mail</p>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            className={inputClass}
          />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium text-cream">Senha</p>
          <input
            type="password"
            required
            minLength={6}
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Mínimo de 6 caracteres"
            className={inputClass}
          />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium text-cream">
            Telefone <span className="text-muted">(opcional)</span>
          </p>
          <input
            type="tel"
            value={telefone}
            onChange={(event) => setTelefone(event.target.value)}
            placeholder="(11) 90000-0000"
            className={inputClass}
          />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium text-cream">
            Especialidade <span className="text-muted">(opcional)</span>
          </p>
          <input
            value={especialidade}
            onChange={(event) => setEspecialidade(event.target.value)}
            placeholder="Ex.: Degradê, Barba"
            className={inputClass}
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-danger">
            Não foi possível cadastrar. Verifique os dados (o e-mail pode já
            estar em uso).
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-8 w-full cursor-pointer rounded-full bg-gold py-3 font-semibold text-[#171510] shadow-brand transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
        >
          {isPending ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      <div className="mt-6 flex items-center gap-1 text-sm">
        <p className="text-muted">Já tem conta?</p>
        <Link to="/login" className="font-medium text-gold underline">
          Entrar
        </Link>
      </div>
    </div>
  );
}
