import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

import '../styles/dashboard.css';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [error, setError] = useState('');

  const handleLogout = () => {
    try {
      signOut();
    } catch {
      setError('No fue posible cerrar sesión.');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>LabControl</h1>
          <p>Sistema de Control de Laboratorios</p>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </header>

      <div className="dashboard-accent"></div>

      <main className="dashboard-content">
        <section className="welcome-section">
          <span className="dashboard-tag">
            PANEL DE CONTROL
          </span>

          <h2>Bienvenido, {user.nombre}</h2>

          <p>
            Universidad Tecnológica El Retoño
          </p>
        </section>

        {error && (
          <p className="dashboard-error" role="alert">
            {error}
          </p>
        )}

        <section className="session-card">
          <h3>Información de la sesión</h3>

          <div className="session-grid">
            <div className="session-field">
              <span>Nombre completo</span>
              <p>{user.nombre}</p>
            </div>

            <div className="session-field">
              <span>Correo electrónico</span>
              <p>{user.email}</p>
            </div>

            <div className="session-field">
              <span>Matrícula</span>
              <p>{user.matricula}</p>
            </div>

            <div className="session-field">
              <span>Rol</span>

              <p className="role-badge">
                {user.rol === 'ADMIN'
                  ? 'Administrador'
                  : 'Usuario'}
              </p>
            </div>
          </div>
        </section>

        <section className="dashboard-notice">
          <h3>Sesión activa</h3>
          <p>
            Has iniciado sesión correctamente en LabControl.
          </p>
        </section>
      </main>

      <footer className="dashboard-footer">
        LabControl · Universidad Tecnológica El Retoño
      </footer>
    </div>
  );
}