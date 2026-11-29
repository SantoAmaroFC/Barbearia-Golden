import { FaScissors, FaUserTie,  FaPaintbrush, FaFaceSmile, FaCrown } from "react-icons/fa6";
import Cards from "../../components/Cards";
import { GiRazor } from "react-icons/gi";

export default function Ficture() {
  return (
    <section id="servicos" className="bg-[#141412] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="rounded-full border border-[#725d36] bg-[#c9a45c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d8bb7c]">Nossos serviços</span>
          <h2 className="mt-6 font-display text-3xl font-extrabold text-[#f5f0e6] md:text-4xl">Cuidado completo para o seu visual</h2>
          <p className="mt-5 leading-7 text-[#aaa49a]">Tudo o que você precisa para manter o estilo em dia, com atendimento cuidadoso e acabamento de qualidade.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Cards title="Corte masculino" description="Do clássico ao degradê, um corte pensado para combinar com seu estilo." icon={<FaScissors size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
          <Cards title="Barba" description="Aparar, desenhar e alinhar a barba com precisão para um visual impecável." icon={<GiRazor  size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
          <Cards title="Cabelo + barba" description="O combo completo para renovar o visual e sair com tudo alinhado." icon={<FaUserTie size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
          <Cards title="Acabamento" description="Pezinho, contornos e detalhes para deixar seu corte ainda mais definido." icon={<FaPaintbrush size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
          <Cards title="Sobrancelha" description="Limpeza e alinhamento para valorizar a expressão do seu rosto." icon={<FaFaceSmile size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
          <Cards title="Experiência Golden" description="Um momento para cuidar de você, relaxar e sair renovado." icon={<FaCrown size={22} color="#171510" />} fundo="bg-[#c9a45c]" />
        </div>
      </div>
    </section>
  );
}
