import { Link, useSearchParams } from "react-router-dom";

import AuthShell from "../components/AuthShell";
import RegisterBarberForm from "../components/RegisterBarberForm";
import RegisterClientForm from "../components/RegisterClientForm";
import type { AccountType } from "../types/auth.types";
import { parseAccountType } from "../utils/account-type";

export default function RegisterPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Cliente ou barbeiro: vem da URL (?tipo=cliente) e muda no seletor
  const tipo = parseAccountType(searchParams.get("tipo"));

  function handleTipoChange(novoTipo: AccountType) {
    setSearchParams({ tipo: novoTipo }, { replace: true });
  }

  return (
    <AuthShell
      title="Criar conta"
      subtitle={
        tipo === "cliente"
          ? "Cadastre-se como cliente"
          : "Cadastre-se como barbeiro"
      }
      tipo={tipo}
      onTipoChange={handleTipoChange}
    >
      {tipo === "cliente" ? <RegisterClientForm /> : <RegisterBarberForm />}

      <div className="mt-6 flex items-center justify-center gap-1 text-sm">
        <p className="text-muted">Já tem conta?</p>
        <Link
          to={`/login?tipo=${tipo}`}
          className="font-medium text-gold underline"
        >
          Entrar
        </Link>
      </div>
    </AuthShell>
  );
}
