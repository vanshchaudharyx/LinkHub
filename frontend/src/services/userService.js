import api from './api';

export const updateProfile = async (payload) => {
  const { data } = await api.patch('/users/profile', payload);
  return data;
};
