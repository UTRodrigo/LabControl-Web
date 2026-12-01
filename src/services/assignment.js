import { apiRequest } from './api';

const BASE_ENDPOINT = '/api/labs/assignments';

// Consultar asignaciones
export const getAssignments = async (token, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.estatus) {
    params.append('estatus', filters.estatus);
  }

  if (filters.laboratorio) {
    params.append('laboratorio', filters.laboratorio);
  }

  const query = params.toString();

  return apiRequest(
    `${BASE_ENDPOINT}${query ? `?${query}` : ''}`,
    {
      method: 'GET',
      token,
    }
  );
};

// Asignar computadora
export const createAssignment = async (token, payload) => {
  return apiRequest(BASE_ENDPOINT, {
    method: 'POST',
    token,
    body: JSON.stringify(payload),
  });
};

// Liberar computadora
export const releaseAssignment = async (token, id, payload) => {
  return apiRequest(`${BASE_ENDPOINT}/${id}/release`, {
    method: 'PATCH',
    token,
    body: JSON.stringify(payload),
  });
};