import api from './api';

export async function register(data: { name: string; email: string; password: string; phone?: string }) {
  const res = await api.post('/auth/register', data);
  const { user, accessToken, refreshToken } = res.data.data;
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  return user;
}

export async function login(data: { email: string; password: string }) {
  const res = await api.post('/auth/login', data);
  const { user, accessToken, refreshToken } = res.data.data;
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
  return user;
}

export function logout() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}
