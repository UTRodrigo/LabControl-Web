import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import {
    getComputers,
    getLabs,
    createComputer,
    updateComputer,
} from '../services/computers';
import ComputerCard from '../components/ComputerCard';
import ComputerForm from '../components/ComputerForm';
import AssignmentForm from '../components/AssignmentForm';
import { createAssignment } from '../services/assignment';

import '../styles/computers.css';
import '../styles/assignments.css';

export default function Computers() {
    const { token, user } = useAuth();
    const isAdmin = user?.rol === 'ADMIN';

    const [computers, setComputers] = useState([]);
    const [labs, setLabs] = useState([]);

    const [search, setSearch] = useState('');
    const [laboratorio, setLaboratorio] = useState('');
    const [estatus, setEstatus] = useState('');

    const [filters, setFilters] = useState({});
    const [refreshKey, setRefreshKey] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [labsError, setLabsError] = useState('');

    const [editor, setEditor] = useState(null);
    const [actionBusy, setActionBusy] = useState(false);
    const [actionError, setActionError] = useState('');
    const [success, setSuccess] = useState('');

    const [selectedComputer, setSelectedComputer] = useState(null);

    // Consultar laboratorios existentes
    useEffect(() => {
        let active = true;

        getLabs(token)
            .then((data) => {
                if (active) {
                    setLabs(data);
                    setLabsError('');
                }
            })
            .catch(() => {
                if (active) {
                    setLabsError('No fue posible cargar los laboratorios.');
                }
            });

        return () => {
            active = false;
        };
    }, [token, refreshKey]);

    // Consultar computadoras
    useEffect(() => {
        let active = true;

        getComputers(token, filters)
            .then((data) => {
                if (active) {
                    setComputers(data);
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
    }, [token, filters, refreshKey]);

    const handleSearch = (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        setFilters({
            search: search.trim(),
            laboratorio,
            estatus,
        });
    };

    const handleReset = () => {
        setSearch('');
        setLaboratorio('');
        setEstatus('');
        setError('');
        setLoading(true);
        setFilters({});
    };

    const handleRefresh = () => {
        setError('');
        setLoading(true);
        setRefreshKey((previous) => previous + 1);
    };


    const handleSaveComputer = async (payload) => {
        if (!isAdmin || !token || !editor) {
            throw new Error('Acceso restringido.');
        }

        setSuccess('');
        setActionError('');

        if (editor.computer) {
            await updateComputer(
                token,
                editor.computer.id,
                payload
            );

            setSuccess('Computadora actualizada correctamente.');
        } else {
            await createComputer(token, payload);

            setSuccess('Computadora registrada correctamente.');
        }

        setEditor(null);
        handleRefresh();
    };

    const handleChangeStatus = async (computer) => {
        if (!isAdmin || !token || actionBusy) return;

        if (
            computer.estatus !== 'DISPONIBLE' &&
            computer.estatus !== 'MANTENIMIENTO'
        ) {
            return;
        }

        const newStatus =
            computer.estatus === 'DISPONIBLE'
                ? 'MANTENIMIENTO'
                : 'DISPONIBLE';

        const confirmed = window.confirm(
            `¿Cambiar ${computer.numeroInventario} a ${newStatus}?`
        );

        if (!confirmed) return;

        try {
            setActionBusy(true);
            setActionError('');
            setSuccess('');

            await updateComputer(token, computer.id, {
                estatus: newStatus,
            });

            setSuccess('Estado actualizado correctamente.');

            handleRefresh();
        } catch (error) {
            setActionError(
                error.message || 'No fue posible actualizar el estado.'
            );
        } finally {
            setActionBusy(false);
        }
    };


    const handleAssignComputer = async (payload) => {
        if (!token || !user || !selectedComputer) {
            throw new Error('No existe una sesión válida.');
        }

        if (selectedComputer.estatus !== 'DISPONIBLE') {
            throw new Error('La computadora no está disponible.');
        }

        setSuccess('');
        setActionError('');

        await createAssignment(token, {
            computerId: selectedComputer.id,
            userId: user.id,
            materia: payload.materia,
            horasUso: payload.horasUso,
        });

        setSelectedComputer(null);

        setSuccess('Computadora asignada correctamente.');

        handleRefresh();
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

            <div className="computers-accent"></div>

            <main className="computers-content">
                <div className="computers-heading">
                    <div>
                        <span className="computers-tag">INVENTARIO</span>
                        <h2>Computadoras</h2>
                        <p>Consulta los equipos de los laboratorios.</p>
                    </div>


                    <div className="computers-heading-actions">
                        <button
                            className="computer-button-secondary"
                            onClick={handleRefresh}
                            disabled={loading || actionBusy}
                        >
                            Actualizar
                        </button>

                        {isAdmin && (
                            <button
                                className="computer-button"
                                onClick={() => setEditor({ computer: null })}
                                disabled={actionBusy}
                            >
                                + Registrar computadora
                            </button>
                        )}
                    </div>
                </div>

                <form
                    className="computer-filters"
                    onSubmit={handleSearch}
                >
                    <div className="computer-filter">
                        <label htmlFor="search">Buscar computadora</label>

                        <input
                            id="search"
                            type="search"
                            placeholder="Buscar equipo..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="computer-filter">
                        <label htmlFor="laboratorio">Laboratorio</label>

                        <select
                            id="laboratorio"
                            value={laboratorio}
                            onChange={(e) => setLaboratorio(e.target.value)}
                        >
                            <option value="">Todos los laboratorios</option>

                            {labs.map((lab) => (
                                <option key={lab} value={lab}>
                                    {lab}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="computer-filter">
                        <label htmlFor="estatus">Estado</label>

                        <select
                            id="estatus"
                            value={estatus}
                            onChange={(e) => setEstatus(e.target.value)}
                        >
                            <option value="">Todos los estados</option>
                            <option value="DISPONIBLE">Disponible</option>
                            <option value="OCUPADA">Ocupada</option>
                            <option value="MANTENIMIENTO">Mantenimiento</option>
                        </select>
                    </div>

                    <div className="computer-filter-actions">
                        <button
                            type="submit"
                            className="computer-button"
                            disabled={loading}
                        >
                            Buscar
                        </button>

                        <button
                            type="button"
                            className="computer-button-secondary"
                            onClick={handleReset}
                            disabled={loading}
                        >
                            Limpiar
                        </button>
                    </div>
                </form>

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

                {labsError && (
                    <p className="computers-error" role="alert">
                        {labsError}
                    </p>
                )}

                {loading ? (
                    <div className="computers-message" role="status">
                        Cargando computadoras...
                    </div>
                ) : error ? (
                    <div className="computers-error" role="alert">
                        {error}
                    </div>
                ) : (
                    <>
                        <p className="computers-count">
                            {computers.length} computadora(s) encontrada(s)
                        </p>

                        {computers.length === 0 ? (
                            <div className="computers-message">
                                No se encontraron computadoras con estos filtros.
                            </div>
                        ) : (
                            <div className="computers-grid">
                                {computers.map((computer) => (
                                    <ComputerCard
                                        key={computer.id}
                                        computer={computer}
                                        isAdmin={isAdmin}
                                        busy={actionBusy || loading}
                                        onEdit={(computer) => setEditor({ computer })}
                                        onChangeStatus={handleChangeStatus}
                                        onAssign={setSelectedComputer}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>
            {isAdmin && editor && (
                <ComputerForm
                    computer={editor.computer}
                    onSave={handleSaveComputer}
                    onClose={() => setEditor(null)}
                />
            )}
            {selectedComputer && (
                <AssignmentForm
                    computer={selectedComputer}
                    onSave={handleAssignComputer}
                    onClose={() => setSelectedComputer(null)}
                />
            )}
        </div>
    );
}