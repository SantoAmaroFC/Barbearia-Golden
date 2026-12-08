import { useState } from "react";
import type { FormEvent } from "react";

import { useRegisterClient } from "../hooks/use-register-client";
import { registerErrorMessage } from "../utils/error-message";
import Field from "./Field";
import SubmitButton from "./SubmitButton";

export default function RegisterClientForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");

  const { mutate: register, isPending, error } = useRegisterClient();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    register({
      nome: nome.trim(),
      email: email.trim(),
      senha,
      telefone: telefone.trim() || undefined,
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
