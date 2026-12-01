import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

import '../styles/auth.css';

export default function Register() {
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState('');
    const [matricula, setMatricula] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (
            !nombre.trim() ||
            !matricula.trim() ||
            !email.trim() ||
            !password
        ) {
            setError('Completa todos los campos.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        try {
            setLoading(true);

            await signUp({
                nombre: nombre.trim(),
                matricula: matricula.trim(),
                email: email.trim(),
                password,
            });

            navigate('/login', {
                replace: true,
                state: { registered: true },
            });

        } catch (error) {
            setError(error.message || 'No fue posible registrar tu cuenta.');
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

                    <h2>Tu espacio de trabajo digital</h2>

                    <p>
                        Accede a las herramientas de gestión
                        y control de los laboratorios de cómputo.
                    </p>
                </div>

                <footer className="brand-footer">
                    Proyecto académico · IDGS
                </footer>
            </section>

            <section className="auth-form-section">
                <div className="auth-card">
                    <h2>Crear cuenta</h2>

                    <div className="auth-accent"></div>

                    <p className="auth-subtitle">
                        Completa tus datos para registrarte.
                    </p>

                    <form onSubmit={handleRegister}>
                        <div className="form-group">
                            <label htmlFor="nombre">Nombre completo</label>

                            <input
                                id="nombre"
                                type="text"
                                placeholder="Nombre y apellidos"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="matricula">Matrícula</label>

                            <input
                                id="matricula"
                                type="text"
                                placeholder="Ej. UTR22001"
                                value={matricula}
                                onChange={(e) => setMatricula(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Correo electrónico</label>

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
                            <label htmlFor="password">Contraseña</label>

                            <input
                                id="password"
                                type="password"
                                placeholder="Crea una contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">
                                Confirmar contraseña
                            </label>

                            <input
                                id="confirmPassword"
                                type="password"
                                placeholder="Repite tu contraseña"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                autoComplete="new-password"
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
                            {loading ? 'Registrando...' : 'Registrarme'}
                        </button>
                    </form>

                    <p className="auth-link">
                        ¿Ya tienes una cuenta?{' '}
                        <Link to="/login">Inicia sesión</Link>
                    </p>
                </div>
            </section>
        </main>
    );
}