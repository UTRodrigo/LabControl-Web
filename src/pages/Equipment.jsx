import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import { getEquipment, createEquipment, } from '../services/equipment';
import EquipmentCard from '../components/EquipmentCard';
import EquipmentForm from '../components/EquipmentForm';

import '../styles/computers.css';
import '../styles/equipment.css';

export default function Equipment() {
    const { token, user } = useAuth();
    const isAdmin = user?.rol === 'ADMIN';

    const [equipment, setEquipment] = useState([]);
    const [labs, setLabs] = useState([]);
    const [types, setTypes] = useState([]);

    const [search, setSearch] = useState('');
    const [laboratorio, setLaboratorio] = useState('');
    const [tipo, setTipo] = useState('');
    const [estatus, setEstatus] = useState('');

    const [appliedSearch, setAppliedSearch] = useState('');
    const [filters, setFilters] = useState({});
    const [refreshKey, setRefreshKey] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [optionsError, setOptionsError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [success, setSuccess] = useState('');

    // Obtener opciones de laboratorio y tipo
    useEffect(() => {
        if (!token) return;

        let active = true;

        getEquipment(token)
            .then((data) => {
                if (!active) return;

                setLabs(
                    [...new Set(
                        data.map((item) => item.laboratorio)
                            .filter(Boolean)
                    )].sort()
                );

                setTypes(
                    [...new Set(
                        data.map((item) => item.tipo)
                            .filter(Boolean)
                    )].sort()
                );

                setOptionsError('');
            })
            .catch(() => {
                if (active) {
                    setOptionsError(
                        'No fue posible cargar las opciones de filtros.'
                    );
                }
            });

        return () => {
            active = false;
        };
    }, [token, refreshKey]);

    // Obtener periféricos con filtros
    useEffect(() => {
        if (!token) return;

        let active = true;

        getEquipment(token, filters)
            .then((data) => {
                if (active) {
                    setEquipment(data);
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

    // Búsqueda local sobre los resultados de la API
    const filteredEquipment = equipment.filter((item) => {
        const text = [
            item.numeroSerie,
            item.tipo,
            item.descripcion,
            item.laboratorio,
        ].join(' ').toLowerCase();

        return text.includes(appliedSearch.toLowerCase());
    });

    const handleSearch = (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        setAppliedSearch(search.trim());

        setFilters({
            laboratorio,
            tipo,
            estatus,
        });
    };

    const handleReset = () => {
        setSearch('');
        setLaboratorio('');
        setTipo('');
        setEstatus('');

        setAppliedSearch('');
        setFilters({});
        setLoading(true);
        setError('');
    };

    const handleRefresh = () => {
        setLoading(true);
        setError('');
        setRefreshKey((previous) => previous + 1);
    };

    const handleSaveEquipment = async (payload) => {
        if (!isAdmin || !token) {
            throw new Error('Acceso restringido.');
        }

        setSuccess('');

        await createEquipment(token, payload);

        setShowForm(false);
        setSuccess('Periférico registrado correctamente.');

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

            <div className="computers-accent" />

            <main className="computers-content">
                <div className="computers-heading">
                    <div>
                        <span className="computers-tag">
                            INVENTARIO
                        </span>

                        <h2>Periféricos</h2>

                        <p>
                            Consulta los equipos complementarios
                            de los laboratorios.
                        </p>
                    </div>


                    <div className="computers-heading-actions">
                        <button
                            className="computer-button-secondary"
                            onClick={handleRefresh}
                            disabled={loading}
                        >
                            Actualizar
                        </button>

                        {isAdmin && (
                            <button
                                className="computer-button"
                                onClick={() => setShowForm(true)}
                                disabled={loading}
                            >
                                + Registrar periférico
                            </button>
                        )}
                    </div>

                </div>

                <form
                    className="computer-filters equipment-filters"
                    onSubmit={handleSearch}
                >
                    <div className="computer-filter">
                        <label htmlFor="search">
                            Buscar periférico
                        </label>

                        <input
                            id="search"
                            type="search"
                            placeholder="Número de serie, descripción..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="computer-filter">
                        <label htmlFor="laboratorio">
                            Laboratorio
                        </label>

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
                        <label htmlFor="tipo">Tipo</label>

                        <select
                            id="tipo"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >
                            <option value="">Todos los tipos</option>

                            {types.map((type) => (
                                <option key={type} value={type}>
                                    {type}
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
                            <option value="EN_USO">En uso</option>
                            <option value="MANTENIMIENTO">Mantenimiento</option>
                            <option value="BAJA">Baja</option>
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

                {optionsError && (
                    <p className="computers-error" role="alert">
                        {optionsError}
                    </p>
                )}

                {loading ? (
                    <div className="computers-message" role="status">
                        Cargando periféricos...
                    </div>
                ) : error ? (
                    <div className="computers-error" role="alert">
                        {error}
                    </div>
                ) : (
                    <>
                        <p className="computers-count">
                            {filteredEquipment.length} periférico(s)
                            encontrado(s)
                        </p>

                        {filteredEquipment.length === 0 ? (
                            <div className="computers-message">
                                No se encontraron periféricos con estos filtros.
                            </div>
                        ) : (
                            <div className="computers-grid">
                                {filteredEquipment.map((item) => (
                                    <EquipmentCard
                                        key={item.id}
                                        equipment={item}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>
            {isAdmin && showForm && (
                <EquipmentForm
                    onSave={handleSaveEquipment}
                    onClose={() => setShowForm(false)}
                />
            )}
        </div>
    );
}