import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './sprints/sprint01-login/pages/LoginPage';
import MenuPage from './sprints/sprint02-cardapio/pages/MenuPage';
import PedidoPage from './sprints/sprint03-pedido/pages/PedidoPage';
import AcompanhamentoPage from './sprints/sprint04-acompanhamento/pages/AcompanhamentoPage';
import AppShell from './shared/layout/AppShell';
import ProtectedRoute from './shared/routing/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="menu" replace />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="pedido" element={<PedidoPage />} />
        <Route path="acompanhamento" element={<AcompanhamentoPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
