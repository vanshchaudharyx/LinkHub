import api from './api';

export const getPublicProfile = async (username) => {
  const safeUsername = encodeURIComponent(String(username || '').trim().toLowerCase());
  const { data } = await api.get(`/public/${safeUsername}`);
  return data;
};
