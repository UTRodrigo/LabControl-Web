
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.rol !== 'ADMIN') {
    return (
      <main className="app-loading">
        <h2>Acceso restringido</h2>

        <p>
          Esta sección es exclusiva para administradores.
        </p>

        <a href="/">Volver al inicio</a>
      </main>
    );
  }

  return children;
}
