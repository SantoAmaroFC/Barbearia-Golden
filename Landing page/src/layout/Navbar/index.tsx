
import { MdAddCircleOutline, MdLogin } from "react-icons/md";
import Button from "../../components/Button";
import { GiRazor } from "react-icons/gi";

// Endereço do front-end da barbearia (login/cadastro). Em produção, defina VITE_APP_URL no .env
const APP_URL = import.meta.env.VITE_APP_URL ?? "http://localhost:5174";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[#39352d] bg-[#111110]/95 px-5 py-5 backdrop-blur md:px-20">
      <a href="#inicio" className="flex items-center gap-2" aria-label="Barbearia Golden - início">
        <GiRazor size={28} color="#c9a45c" />
        <span className="font-display text-lg font-extrabold tracking-[0.12em] text-[#f5f0e6]">BARBEARIA <span className="text-[#c9a45c]">GOLDEN</span></span>
      </a>
      <nav aria-label="Navegação principal">
        <ul className="flex items-center gap-3 md:gap-10">
          <li><a href="#inicio" className="text-xs text-[#e8e0d2] transition hover:text-[#c9a45c] md:text-sm">Início</a></li>
          <li><a href="#servicos" className="text-xs text-[#e8e0d2] transition hover:text-[#c9a45c] md:text-sm">Serviços</a></li>
          <li><a href="#sobre" className="text-xs text-[#e8e0d2] transition hover:text-[#c9a45c] md:text-sm">Sobre</a></li>
          <li><a href="#contato" className="text-xs text-[#e8e0d2] transition hover:text-[#c9a45c] md:text-sm">Contato</a></li>
        </ul>
      </nav>
      <div className="flex items-center gap-3">
        <Button text="Login" textColor="text-[#c9a45c]" fontSize="text-sm" link={`${APP_URL}/login?tipo=cliente`} isBorder border="border border-[#c9a45c]" />
        <Button text="Cadastro" backgroundColor="bg-[#c9a45c]" textColor="text-[#171510]" fontSize="text-sm" link={`${APP_URL}/cadastro?tipo=cliente`} />
      </div>
      <a href={`${APP_URL}/login?tipo=cliente`} aria-label="Login" className="ml-2 rounded-full border border-[#c9a45c] p-2 md:hidden"><MdLogin color="#c9a45c" size={18} /></a>
      <a href="#contato" aria-label="Agendar horário" className="ml-2 rounded-full bg-[#c9a45c] p-2 md:hidden"><MdAddCircleOutline color="#171510" size={18} /></a>
    </header>
  );
}
