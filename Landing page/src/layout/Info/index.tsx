import Button from "../../components/Button";

export default function Info() {
  return (
    <section id="sobre" className="mx-5 my-20 flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#725d36] bg-[linear-gradient(115deg,#282319,#171715_65%)] px-8 py-12 md:mx-20 md:my-28 md:flex-row md:items-center md:px-14 md:py-16">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#c9a45c]">Sobre a Golden</p>
        <h2 className="max-w-xl font-display text-3xl font-extrabold text-[#f5f0e6]">Mais que um corte. Um cuidado com você.</h2>
        <p className="mt-4 max-w-xl leading-7 text-[#aaa49a]">A BARBEARIA GOLDEN nasceu para oferecer uma experiência de barbearia que une técnica, personalidade e atenção em cada detalhe. Seu visual, do seu jeito.</p>
      </div>
      <Button text="Agendar meu horário" backgroundColor="bg-[#c9a45c]" textColor="text-[#171510]" fontSize="text-sm" link="#contato" />
      <a href="#contato" className="rounded-full bg-[#c9a45c] px-6 py-3 text-sm font-bold text-[#171510] md:hidden">Agendar meu horário</a>
    </section>
  );
}
