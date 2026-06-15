import api from './api';

export async function getPlans() {
  const res = await api.get('/memberships/plans');
  return res.data.data;
}

export async function getMyMembership() {
  const res = await api.get('/memberships/my');
  return res.data.data;
}

export async function subscribe(planId: string) {
  const res = await api.post('/memberships/subscribe', { planId });
  return res.data.data;
}

export async function cancelMembership() {
  const res = await api.delete('/memberships/cancel');
  return res.data.data;
}
