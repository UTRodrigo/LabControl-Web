import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';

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
                <section className="dashboard-modules">
                    <h3>Módulos del sistema</h3>

                    <div className="modules-grid">
                        <Link to="/computers" className="module-card">
                            <span className="module-tag">INVENTARIO</span>

                            <h4>Computadoras</h4>

                            <p>
                                Consulta los equipos, laboratorios y estados
                                de disponibilidad.
                            </p>

                            <span className="module-link">
                                Ver computadoras
                            </span>
                        </Link>

                        <Link to="/equipment" className="module-card">
                            <span className="module-tag">
                                INVENTARIO
                            </span>

                            <h4>Periféricos</h4>

                            <p>
                                Consulta los equipos complementarios,
                                sus características y estados.
                            </p>

                            <span className="module-link">
                                Ver periféricos
                            </span>
                        </Link>


                        <Link to="/assignments" className="module-card">
                            <span className="module-tag">
                                CONTROL DE LABORATORIOS
                            </span>

                            <h4>
                                {user.rol === 'ADMIN'
                                    ? 'Monitor de asignaciones'
                                    : 'Mi sesión activa'}
                            </h4>

                            <p>
                                {user.rol === 'ADMIN'
                                    ? 'Consulta y libera las estaciones ocupadas.'
                                    : 'Consulta tu computadora asignada y finaliza tu sesión de laboratorio.'}
                            </p>

                            <span className="module-link">
                                Ver asignaciones →
                            </span>
                        </Link>


                        {user.rol === 'ADMIN' && (
                            <Link to="/users" className="module-card">
                                <span className="module-tag">
                                    ADMINISTRACIÓN
                                </span>

                                <h4>Gestión de usuarios</h4>

                                <p>
                                    Consulta los usuarios registrados y administra
                                    sus roles dentro del sistema.
                                </p>

                                <span className="module-link">
                                    Ver usuarios →
                                </span>
                            </Link>
                        )}
                    </div>
                </section>
            </main>

            <footer className="dashboard-footer">
                LabControl · Universidad Tecnológica El Retoño
            </footer>
        </div>
    );
}