import {
  BrowserRouter,
  Navigate,
  Route,
  Routes as RouterRoutes,
} from "react-router-dom";

import { LoginPage, RegisterPage, homePath, useAuth } from "../features/auth";
import { ClientePage } from "../features/cliente";
import { DashboardPage } from "../features/dashboard";
import { PrivateRoute } from "./private-route";

// Endereço que não existe: vai para a área de quem está logado (ou para o login)
function NotFoundRedirect() {
  const { session } = useAuth();

  return <Navigate to={session ? homePath(session.tipo) : "/login"} replace />;
}

export const Routes = () => {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />

        {/* Painel do barbeiro */}
        <Route element={<PrivateRoute tipo="barbeiro" />}>
          <Route path="/" element={<DashboardPage />} />
        </Route>

        {/* Página do cliente */}
        <Route element={<PrivateRoute tipo="cliente" />}>
          <Route path="/cliente" element={<ClientePage />} />
        </Route>

        <Route path="*" element={<NotFoundRedirect />} />
      </RouterRoutes>
    </BrowserRouter>
  );
};
