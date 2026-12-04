import { useNavigate } from "react-router-dom";
import { GiRazor } from "react-icons/gi";
import { MdLogout } from "react-icons/md";

import { useAuth } from "../../auth";
import { useBarbeiros } from "../hooks/use-barbeiros";

export default function DashboardPage() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const { data: barbeiros, isLoading, isError } = useBarbeiros();

  const ativos = barbeiros?.filter((barbeiro) => barbeiro.ativo).length ?? 0;

  function handleSignOut() {
    signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-border-soft px-5 py-5 md:px-20">
        <div className="flex items-center gap-2">
          <GiRazor size={28} color="#c9a45c" />
          <span className="font-display text-lg font-extrabold tracking-[0.12em] text-cream">
            BARBEARIA <span className="text-gold">GOLDEN</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-border-soft px-4 py-2 text-sm text-cream transition hover:border-gold hover:text-gold"
        >
          <MdLogout size={18} />
          Sair
        </button>
      </header>

      <main className="px-5 py-10 md:px-20">
        <h2 className="text-3xl font-bold text-cream">
          Olá, <span className="text-gold">{session?.nome}</span>
        </h2>
        <p className="mt-2 text-muted">{session?.email}</p>

        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border-soft bg-surface p-6">
            <p className="text-sm text-muted">Barbeiros cadastrados</p>
            <p className="mt-2 text-4xl font-extrabold text-gold">
              {isLoading ? "…" : (barbeiros?.length ?? 0)}
            </p>
          </div>

          <div className="rounded-2xl border border-border-soft bg-surface p-6">
            <p className="text-sm text-muted">Barbeiros ativos</p>
            <p className="mt-2 text-4xl font-extrabold text-gold">
              {isLoading ? "…" : ativos}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h3 className="mb-4 text-xl font-bold text-cream">Equipe</h3>

          {isError && (
            <p className="text-sm font-medium text-danger">
              Não foi possível carregar os barbeiros.
            </p>
          )}

          <div className="overflow-x-auto rounded-2xl border border-border-soft bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-soft text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Nome</th>
                  <th className="px-5 py-3 font-medium">Especialidade</th>
                  <th className="px-5 py-3 font-medium">Telefone</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {barbeiros?.map((barbeiro) => (
                  <tr
                    key={barbeiro.id}
                    className="border-b border-border-soft last:border-0"
                  >
                    <td className="px-5 py-3 text-cream">{barbeiro.nome}</td>
                    <td className="px-5 py-3 text-muted">
                      {barbeiro.especialidade || "—"}
                    </td>
                    <td className="px-5 py-3 text-muted">
                      {barbeiro.telefone || "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={
                          barbeiro.ativo ? "text-gold" : "text-danger"
                        }
                      >
                        {barbeiro.ativo ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
