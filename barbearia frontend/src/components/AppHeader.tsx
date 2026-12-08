import { useNavigate } from "react-router-dom";
import { GiRazor } from "react-icons/gi";
import { MdLogout } from "react-icons/md";

import { useAuth } from "../features/auth";

// Cabeçalho das áreas logadas (painel do barbeiro e página do cliente)
export default function AppHeader() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    const tipo = session?.tipo ?? "cliente";

    signOut();
    navigate(`/login?tipo=${tipo}`);
  }

  return (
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
  );
}
