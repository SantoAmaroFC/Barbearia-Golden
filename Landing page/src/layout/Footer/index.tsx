

import { TbRazorElectric } from "react-icons/tb";

export default function Footer() {
  return (
    <footer className="border-t border-[#39352d] bg-[#111110] px-5 py-8 md:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <a href="#inicio" className="flex items-center gap-2"><TbRazorElectric size={25} color="#c9a45c" /><span className="font-display font-extrabold tracking-[0.12em] text-[#f5f0e6]">BARBEARIA <span className="text-[#c9a45c]">GOLDEN</span></span></a>
        <p className="text-center text-xs text-[#8f897f]">© {new Date().getFullYear()} BARBEARIA GOLDEN. Todos os direitos reservados.</p>
        <a href="#contato" className="text-sm text-[#c9a45c] hover:text-[#e4c987]">Entre em contato</a>
      </div>
    </footer>
  );
}
