import api from './api';

export const getLinks = async () => {
  const { data } = await api.get('/links');
  return data;
};

export const createLink = async (payload) => {
  const { data } = await api.post('/links', payload);
  return data;
};

export const updateLink = async (id, payload) => {
  const { data } = await api.patch(`/links/${id}`, payload);
  return data;
};

export const toggleLink = async (id) => {
  const { data } = await api.patch(`/links/${id}/toggle`);
  return data;
};

export const reorderLinks = async (orderedIds) => {
  const { data } = await api.patch('/links/reorder', { orderedIds });
  return data;
};

export const deleteLink = async (id) => {
  const { data } = await api.delete(`/links/${id}`);
  return data;
};
