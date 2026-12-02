import { apiRequest } from './api';

const BASE_ENDPOINT = '/api/labs/equipment';

// GET: Listar periféricos
export const getEquipment = async (token, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.laboratorio) {
    params.append('laboratorio', filters.laboratorio);
  }

  if (filters.tipo) {
    params.append('tipo', filters.tipo);
  }

  if (filters.estatus) {
    params.append('estatus', filters.estatus);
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

// POST: Registrar periférico
export const createEquipment = async (token, equipmentData) => {
  return apiRequest(BASE_ENDPOINT, {
    method: 'POST',
    token,
    body: JSON.stringify(equipmentData),
  });
};

// PATCH: Actualizar periférico
export const updateEquipment = async (
  token,
  id,
  equipmentData
) => {
  return apiRequest(`${BASE_ENDPOINT}/${id}`, {
    method: 'PATCH',
    token,
    body: JSON.stringify(equipmentData),
  });
};