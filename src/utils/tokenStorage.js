const TOKEN_KEY = 'labcontrol_jwt';

// Guardar JWT
export const saveToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Recuperar JWT
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Eliminar JWT
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};