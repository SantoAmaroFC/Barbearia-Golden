import { useState } from "react";
import type { FormEvent } from "react";

import { useRegister } from "../hooks/use-register";
import { registerErrorMessage } from "../utils/error-message";
import Field from "./Field";
import SubmitButton from "./SubmitButton";

export default function RegisterBarberForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");
  const [especialidade, setEspecialidade] = useState("");

  const { mutate: register, isPending, error } = useRegister();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    register({
      nome: nome.trim(),
      email: email.trim(),
      senha,
      telefone: telefone.trim() || undefined,
      especialidade: especialidade.trim() || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field
        label="Nome"
        required
        value={nome}
        onChange={(event) => setNome(event.target.value)}
        placeholder="Seu nome"
      />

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
        minLength={6}
        value={senha}
        onChange={(event) => setSenha(event.target.value)}
        placeholder="Mínimo de 6 caracteres"
      />

      <Field
        label="Telefone"
        optional
        type="tel"
        value={telefone}
        onChange={(event) => setTelefone(event.target.value)}
        placeholder="(11) 90000-0000"
      />

      <Field
        label="Especialidade"
        optional
        value={especialidade}
        onChange={(event) => setEspecialidade(event.target.value)}
        placeholder="Ex.: Degradê, Barba"
      />

      {error && (
        <p className="text-sm font-medium text-danger">
          {registerErrorMessage(error)}
        </p>
      )}

      <SubmitButton
        loading={isPending}
        label="Cadastrar"
        loadingLabel="Cadastrando..."
      />
    </form>
  );
}
