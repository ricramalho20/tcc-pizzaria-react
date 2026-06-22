import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../sprints/sprint01-login/auth/AuthContext';

export default function AppShell() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-page">
      <header className="border-bottom bg-white">
        <div className="container py-3 d-flex flex-wrap gap-3 align-items-center justify-content-between">
          <div>
            <div className="fw-semibold">Pizzaria TCC</div>
            <div className="text-secondary small">Frontend React com Vite por sprint</div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="small text-secondary">Olá, {user?.nome ?? 'usuário'}</span>
            <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Sair</button>
          </div>
        </div>
      </header>

      <nav className="bg-white border-bottom">
        <div className="container py-2 d-flex flex-wrap gap-2">
          <NavLink className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-dark' : 'btn-outline-dark'}`} to="/app/menu">
            Cardápio
          </NavLink>
          <NavLink className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-dark' : 'btn-outline-dark'}`} to="/app/pedido">
            Pedido
          </NavLink>
          <NavLink className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-dark' : 'btn-outline-dark'}`} to="/app/acompanhamento">
            Acompanhamento
          </NavLink>
        </div>
      </nav>

      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  );
}
