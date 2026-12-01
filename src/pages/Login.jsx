import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

import '../styles/auth.css';

export default function Login() {
  const { signIn } = useAuth();
  const location = useLocation();
  const registered = location.state?.registered;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Ingresa tu correo y contraseña.');
      return;
    }

    try {
      setLoading(true);

      await signIn(email.trim(), password);

    } catch (error) {
      setError(error.message || 'No fue posible iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand-content">
          <span className="brand-tag">
            UNIVERSIDAD TECNOLÓGICA EL RETOÑO
          </span>

          <h1>LabControl</h1>

          <div className="brand-line"></div>

          <h2>Sistema de Control de Laboratorios</h2>

          <p>
            Gestión de equipos de cómputo, periféricos
            y asignaciones desde una sola plataforma.
          </p>
        </div>

        <footer className="brand-footer">
          Proyecto académico · IDGS
        </footer>
      </section>

      <section className="auth-form-section">
        <div className="auth-card">
          <h2>Iniciar sesión</h2>

          <div className="auth-accent"></div>

          <p className="auth-subtitle">
            Ingresa tus credenciales para continuar.
          </p>
          {registered && (
            <div className="auth-success" role="status">
                Tu cuenta ha sido creada exitosamente. Ya puedes iniciar sesión.
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">
                Correo electrónico
              </label>

              <input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Contraseña
              </label>

              <input
                id="password"
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="auth-button"
              disabled={loading}
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>

          <p className="auth-link">
            ¿No tienes una cuenta?{' '}
            <Link to="/register">Regístrate</Link>
          </p>
        </div>
      </section>
    </main>
  );
}