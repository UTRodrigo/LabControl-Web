
import { apiRequest } from './api';

const BASE_ENDPOINT = '/api/users';

// GET: Consultar usuarios
export const getUsers = async (token) => {
  return apiRequest(BASE_ENDPOINT, {
    method: 'GET',
    token,
  });
};

// PATCH: Actualizar rol de usuario
export const updateUserRole = async (token, id, rol) => {
  return apiRequest(`${BASE_ENDPOINT}/${id}/role`, {
    method: 'PATCH',
    token,
    body: JSON.stringify({ rol }),
  });
};
