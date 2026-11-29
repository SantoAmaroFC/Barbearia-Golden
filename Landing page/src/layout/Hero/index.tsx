import { FaArrowRight, FaScissors } from "react-icons/fa6";
import { IoMdStar } from "react-icons/io";
import Button from "../../components/Button";

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#111110] px-5 py-24 text-center md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_15%,rgba(201,164,92,0.19),transparent_55%)]" />
      <div className="mx-auto flex max-w-4xl flex-col items-center">
        <div className="flex items-center gap-2 rounded-full border border-[#725d36] bg-[#c9a45c]/10 px-4 py-2 text-[#d8bb7c]"><FaScissors size={14} /><span className="text-xs font-bold uppercase tracking-[0.2em]">Estilo, tradição e atitude</span></div>
        <h1 className="mt-8 font-display text-5xl font-extrabold leading-tight text-[#f5f0e6] md:text-7xl">Seu estilo merece<br /><span className="text-[#c9a45c]">um corte de respeito.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#aaa49a] md:text-lg">Na BARBEARIA GOLDEN, cada detalhe importa. Do corte clássico ao visual moderno, realçamos sua personalidade com técnica e cuidado.</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#contato" className="inline-flex items-center gap-3 rounded-full bg-[#c9a45c] px-7 py-3.5 text-sm font-bold text-[#171510] transition hover:-translate-y-0.5 hover:brightness-110">Agende seu horário <FaArrowRight /></a>
          <Button text="Conheça os serviços" backgroundColor="bg-transparent" textColor="text-[#f5f0e6]" fontSize="text-sm" link="#servicos" isBorder border="border border-[#625944]" />
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-10 text-[#f5f0e6]">
          <div><p className="text-2xl font-extrabold text-[#c9a45c]">100%</p><p className="mt-1 text-xs text-[#aaa49a]">Atenção aos detalhes</p></div>
          <div><p className="flex items-center justify-center gap-1 text-2xl font-extrabold text-[#c9a45c]">5.0 <IoMdStar /></p><p className="mt-1 text-xs text-[#aaa49a]">Experiência Golden</p></div>
          <div><p className="text-2xl font-extrabold text-[#c9a45c]">Seu</p><p className="mt-1 text-xs text-[#aaa49a]">Estilo em primeiro lugar</p></div>
        </div>
      </div>
    </section>
  );
}
