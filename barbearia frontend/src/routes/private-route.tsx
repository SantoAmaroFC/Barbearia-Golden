import { Navigate, Outlet } from "react-router-dom";

import { homePath, useAuth } from "../features/auth";
import type { AccountType } from "../features/auth";

interface PrivateRouteProps {
  tipo: AccountType;
}

export function PrivateRoute({ tipo }: PrivateRouteProps) {
  const { session } = useAuth();

  if (!session) {
    return <Navigate to={`/login?tipo=${tipo}`} replace />;
  }

  // Cliente não entra no painel do barbeiro (e vice-versa): vai para a própria área
  if (session.tipo !== tipo) {
    return <Navigate to={homePath(session.tipo)} replace />;
  }

  return <Outlet />;
}
