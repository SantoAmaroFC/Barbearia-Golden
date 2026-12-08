import { MdCheckCircle, MdOutlineAccessTime } from "react-icons/md";

import AppHeader from "../../../components/AppHeader";
import { LANDING_URL } from "../../../lib/config";
import { formatPrice } from "../../../lib/format";
import { useAuth } from "../../auth";
import { useBarbeirosDisponiveis } from "../hooks/use-barbeiros-disponiveis";
import { usePlanos } from "../hooks/use-planos";
import { useServicos } from "../hooks/use-servicos";
import { parseBenefits, periodLabel } from "../utils/plan";

export default function ClientePage() {
  const { session } = useAuth();
  const barbeiros = useBarbeirosDisponiveis();
  const servicos = useServicos();
  const planos = usePlanos();

  const servicosAtivos =
    servicos.data?.filter((servico) => servico.ativo) ?? [];
  const planosAtivos = planos.data?.filter((plano) => plano.ativo) ?? [];

  return (
    <div className="min-h-screen">
      <AppHeader />

      <main className="px-5 py-10 md:px-20">
        <h2 className="text-3xl font-bold text-cream">
          Olá, <span className="text-gold">{session?.nome}</span>
        </h2>
        <p className="mt-2 text-muted">
          Veja quem está disponível, nossos cortes e o plano de assinatura.
        </p>

        {/* Barbeiros disponíveis */}
        <section className="mt-10 flex flex-col gap-6 rounded-2xl border border-border-soft bg-surface p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted">Barbeiros disponíveis</p>
            <p className="mt-2 text-5xl font-extrabold text-gold">
              {barbeiros.isLoading ? "…" : (barbeiros.data?.length ?? 0)}
            </p>
          </div>

          <ul className="flex flex-wrap gap-2 md:max-w-xl md:justify-end">
            {barbeiros.data?.map((barbeiro) => (
              <li
                key={barbeiro.id}
                className="rounded-full border border-border-soft px-4 py-2 text-sm text-cream"
              >
                {barbeiro.nome}
                {barbeiro.especialidade && (
                  <span className="text-muted"> · {barbeiro.especialidade}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        {barbeiros.isError && (
          <p className="mt-3 text-sm font-medium text-danger">
            Não foi possível carregar os barbeiros.
          </p>
        )}

        {/* Tipos de corte e serviços */}
        <section className="mt-12">
          <h3 className="text-xl font-bold text-cream">
            Tipos de corte e serviços
          </h3>
          <p className="mb-6 mt-1 text-sm text-muted">
            Escolha o estilo do seu próximo corte.
          </p>

          {servicos.isError && (
            <p className="text-sm font-medium text-danger">
              Não foi possível carregar os serviços.
            </p>
          )}

          {servicos.isSuccess && servicosAtivos.length === 0 && (
            <p className="text-sm text-muted">
              Nenhum serviço cadastrado no momento.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicosAtivos.map((servico) => (
              <article
                key={servico.id}
                className="flex flex-col rounded-2xl border border-border-soft bg-surface p-6"
              >
                <h4 className="text-lg font-bold text-cream">{servico.nome}</h4>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  {servico.descricao}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-extrabold text-gold">
                    {formatPrice(servico.preco)}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted">
                    <MdOutlineAccessTime size={16} />
                    {servico.duracao_minutos} min
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Plano de assinatura */}
        <section className="mt-12">
          <h3 className="text-xl font-bold text-cream">Plano de assinatura</h3>
          <p className="mb-6 mt-1 text-sm text-muted">
            Pague um valor fixo por mês e venha quando quiser.
          </p>

          {planos.isError && (
            <p className="text-sm font-medium text-danger">
              Não foi possível carregar o plano.
            </p>
          )}

          {planos.isSuccess && planosAtivos.length === 0 && (
            <p className="text-sm text-muted">
              Nenhum plano disponível no momento.
            </p>
          )}

          <div className="flex flex-col gap-6">
            {planosAtivos.map((plano) => (
              <article
                key={plano.id}
                className="flex flex-col gap-8 rounded-3xl border border-[#725d36] bg-[linear-gradient(115deg,#282319,#171715_65%)] p-8 md:flex-row md:items-center md:justify-between md:p-10"
              >
                <div>
                  <span className="rounded-full border border-[#725d36] bg-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#d8bb7c]">
                    Assinatura
                  </span>
                  <h4 className="mt-4 text-2xl font-extrabold text-cream">
                    {plano.nome}
                  </h4>
                  {plano.descricao && (
                    <p className="mt-2 max-w-md leading-7 text-muted">
                      {plano.descricao}
                    </p>
                  )}
                  <p className="mt-6">
                    <span className="text-5xl font-extrabold text-gold">
                      {formatPrice(plano.preco)}
                    </span>
                    <span className="text-muted">
                      {periodLabel(plano.duracao_dias)}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-5 md:max-w-sm">
                  <ul className="flex flex-col gap-3">
                    {parseBenefits(plano.beneficios).map((beneficio, indice) => (
                      <li
                        key={`${plano.id}-${indice}`}
                        className="flex items-start gap-3 text-sm text-cream"
                      >
                        <MdCheckCircle
                          size={20}
                          className="mt-0.5 shrink-0 text-gold"
                        />
                        {beneficio}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`${LANDING_URL}/#contato`}
                    className="rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold text-[#171510] shadow-brand transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Falar com a barbearia para assinar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
