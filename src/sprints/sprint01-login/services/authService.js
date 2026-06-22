import api from '../../../shared/services/api';

const demoUser = {
  nome: 'Aluno',
  email: 'aluno@pizzaria.com',
  senha: '123456',
  token: 'demo-token'
};

export async function login(credentials) {
  try {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  } catch {
    if (credentials.email === demoUser.email && credentials.senha === demoUser.senha) {
      return demoUser;
    }
    throw new Error('Credenciais inválidas');
  }
}
