
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import {
  getUsers,
  updateUserRole,
} from '../services/users';

import '../styles/computers.css';
import '../styles/users.css';

export default function Users() {
  const { user, token } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!token || user?.rol !== 'ADMIN') return;

    let active = true;

    getUsers(token)
      .then((data) => {
        if (active) {
          setUsers(data);
          setError('');
        }
      })
      .catch((error) => {
        if (active) {
          setError(error.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [token, refreshKey, user?.rol]);

  const filteredUsers = users.filter((item) => {
    const text = [
      item.nombre,
      item.matricula,
    ].join(' ').toLowerCase();

    return text.includes(search.trim().toLowerCase());
  });

  const handleRefresh = () => {
    setLoading(true);
    setError('');
    setRefreshKey((previous) => previous + 1);
  };

  const handleChangeRole = async (targetUser) => {
    if (
      !token ||
      user?.rol !== 'ADMIN' ||
      targetUser.id === user.id ||
      busy
    ) {
      return;
    }

    const newRole =
      targetUser.rol === 'USER' ? 'ADMIN' : 'USER';

    const confirmed = window.confirm(
      `¿Cambiar el rol de ${targetUser.nombre} a ${newRole}?`
    );

    if (!confirmed) return;

    try {
      setBusy(true);
      setActionError('');
      setSuccess('');

      await updateUserRole(
        token,
        targetUser.id,
        newRole
      );

      setSuccess('Rol actualizado correctamente.');

      handleRefresh();
    } catch (error) {
      setActionError(
        error.message || 'No fue posible actualizar el rol.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="computers-page">
      <header className="computers-header">
        <div>
          <h1>LabControl</h1>
          <p>Sistema de Control de Laboratorios</p>
        </div>

        <Link to="/" className="computers-back">
          Volver al inicio
        </Link>
      </header>

      <div className="computers-accent" />

      <main className="computers-content">
        <div className="computers-heading">
          <div>
            <span className="computers-tag">
              ADMINISTRACIÓN
            </span>

            <h2>Gestión de usuarios</h2>

            <p>
              Consulta los usuarios registrados y administra
              sus roles.
            </p>
          </div>

          <button
            className="computer-button"
            onClick={handleRefresh}
            disabled={loading || busy}
          >
            Actualizar
          </button>
        </div>

        <div className="users-search">
          <div className="computer-filter">
            <label htmlFor="userSearch">
              Buscar usuario
            </label>

            <input
              id="userSearch"
              type="search"
              placeholder="Buscar por nombre o matrícula..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {success && (
          <div className="auth-success" role="status">
            {success}
          </div>
        )}

        {actionError && (
          <div className="computers-error" role="alert">
            {actionError}
          </div>
        )}

        {loading ? (
          <div className="computers-message" role="status">
            Cargando usuarios...
          </div>
        ) : error ? (
          <div className="computers-error" role="alert">
            {error}
          </div>
        ) : (
          <>
            <p className="computers-count">
              {filteredUsers.length} usuario(s) encontrado(s)
            </p>

            {filteredUsers.length === 0 ? (
              <div className="computers-message">
                No se encontraron usuarios.
              </div>
            ) : (
              <div className="users-table-container">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Matrícula</th>
                      <th>Correo</th>
                      <th>Estado</th>
                      <th>Rol</th>
                      <th>Acción</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>{item.nombre}</strong>

                          {item.id === user.id && (
                            <small className="current-user">
                              Tu cuenta
                            </small>
                          )}
                        </td>

                        <td>{item.matricula}</td>
                        <td>{item.email}</td>

                        <td>
                          <span
                            className={`user-status ${
                              item.activo ? 'active' : 'inactive'
                            }`}
                          >
                            {item.activo ? 'Activo' : 'Inactivo'}
                          </span>
                        </td>

                        <td>
                          <span className="user-role">
                            {item.rol}
                          </span>
                        </td>

                        <td>
                          {item.id !== user.id ? (
                            <button
                              className="computer-button-secondary"
                              onClick={() => handleChangeRole(item)}
                              disabled={busy || loading}
                            >
                              {item.rol === 'USER'
                                ? 'Hacer ADMIN'
                                : 'Hacer USER'}
                            </button>
                          ) : (
                            <small>Sin acciones</small>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
