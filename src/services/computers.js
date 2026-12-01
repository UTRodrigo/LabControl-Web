import { apiRequest } from './api';

const BASE_ENDPOINT = '/api/labs/computers';

// GET: Listar computadoras y aplicar filtros
export const getComputers = async (token, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.laboratorio) {
    params.append('laboratorio', filters.laboratorio);
  }

  if (filters.estatus) {
    params.append('estatus', filters.estatus);
  }

  if (filters.search) {
    params.append('search', filters.search);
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

// GET: Consultar laboratorios existentes
export const getLabs = async (token) => {
  return apiRequest(`${BASE_ENDPOINT}/labs`, {
    method: 'GET',
    token,
  });
};

// GET: Consultar detalle de una computadora
export const getComputerById = async (token, id) => {
  return apiRequest(`${BASE_ENDPOINT}/${id}`, {
    method: 'GET',
    token,
  });
};

// POST: Registrar computadora (ADMIN)
export const createComputer = async (token, computerData) => {
  return apiRequest(BASE_ENDPOINT, {
    method: 'POST',
    token,
    body: JSON.stringify(computerData),
  });
};

// PATCH: Editar computadora (ADMIN)
export const updateComputer = async (token, id, computerData) => {
  return apiRequest(`${BASE_ENDPOINT}/${id}`, {
    method: 'PATCH',
    token,
    body: JSON.stringify(computerData),
  });
};