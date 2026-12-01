
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_APP_TOKEN = import.meta.env.VITE_API_APP_TOKEN;

if (!API_BASE_URL || !API_APP_TOKEN) {
  throw new Error(
    'Faltan las variables de entorno de la API. Revisa el archivo .env'
  );
}

export const apiRequest = async (endpoint, options = {}) => {
  const { token, headers, ...requestOptions } = options;

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...requestOptions,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'x-api-token': API_APP_TOKEN,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    }
  );

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || `Error en la API: ${response.status}`
    );
  }

  return data;
};