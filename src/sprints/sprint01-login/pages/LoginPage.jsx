import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../../../shared/components/PageTitle';
import { useAuth } from '../auth/AuthContext';
import { login } from '../services/authService';

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { email: 'aluno@pizzaria.com', senha: '123456' }
  });
  const navigate = useNavigate();
  const { login: setUser } = useAuth();

  const onSubmit = async (formData) => {
    const user = await login(formData);
    setUser(user);
    navigate('/app/menu');
  };

  return (
    <div className="app-page d-flex align-items-center py-5">
      <div className="container" style={{ maxWidth: 520 }}>
        <div className="surface p-4 p-md-5">
          <PageTitle
            title="Entrada no sistema"
            subtitle="Sprint 1: autenticação e base da navegação"
          />

          <form className="row g-3" onSubmit={handleSubmit(onSubmit)}>
            <div className="col-12">
              <label className="form-label">E-mail</label>
              <input
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                type="email"
                {...register('email', { required: 'Informe o e-mail' })}
              />
              {errors.email ? <div className="invalid-feedback">{errors.email.message}</div> : null}
            </div>

            <div className="col-12">
              <label className="form-label">Senha</label>
              <input
                className={`form-control ${errors.senha ? 'is-invalid' : ''}`}
                type="password"
                {...register('senha', { required: 'Informe a senha' })}
              />
              {errors.senha ? <div className="invalid-feedback">{errors.senha.message}</div> : null}
            </div>

            <div className="col-12 d-flex gap-2 align-items-center">
              <button type="submit" className="btn brand-btn text-white" disabled={isSubmitting}>
                {isSubmitting ? 'Entrando...' : 'Entrar'}
              </button>
              <span className="text-secondary small">Use a conta demo para acessar o sistema.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
