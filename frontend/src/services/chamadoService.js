import api from './api';

export const chamadoService = {
  listar: async (params = {}) => {
    const { data } = await api.get('/chamados', { params });
    return data;
  },

  buscarPorId: async (id) => {
    const { data } = await api.get(`/chamados/${id}`);
    return data;
  },

  criar: async (payload) => {
    const { data } = await api.post('/chamados', payload);
    return data;
  },

  atualizar: async (id, payload) => {
    const { data } = await api.put(`/chamados/${id}`, payload);
    return data;
  },

  atualizarStatus: async (id, status) => {
    const { data } = await api.patch(`/chamados/${id}/status`, { status });
    return data;
  },

  excluir: async (id) => {
    await api.delete(`/chamados/${id}`);
  },
};
