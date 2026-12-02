
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

import {
  getAssignments,
  releaseAssignment,
} from '../services/assignment';

import ReleaseForm from '../components/ReleaseForm';

import '../styles/computers.css';
import '../styles/assignments.css';

export default function Assignments() {
  const { user, token } = useAuth();
  const isAdmin = user?.rol === 'ADMIN';

  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!token) return;

    let active = true;
    let requesting = false;

    const loadAssignments = async () => {
      if (requesting) return;

      requesting = true;

      try {
        const data = await getAssignments(token);

        if (active) {
          setAssignments(data);
          setError('');
        }
      } catch (error) {
        if (active) {
          setError(error.message);
        }
      } finally {
        requesting = false;

        if (active) {
          setLoading(false);
        }
      }
    };

    loadAssignments();

    const interval = isAdmin
      ? setInterval(loadAssignments, 15000)
      : null;

    return () => {
      active = false;

      if (interval !== null) {
        clearInterval(interval);
      }
    };
  }, [token, refreshKey, isAdmin]);

  const activeAssignments = assignments.filter(
    (item) => item.estatus === 'ASIGNADA'
  );

  const handleRefresh = () => {
    setLoading(true);
    setError('');
    setRefreshKey((previous) => previous + 1);
  };

  const handleRelease = async (payload) => {
    if (!token || !selectedAssignment) {
      throw new Error('No existe una sesión válida.');
    }

    await releaseAssignment(
      token,
      selectedAssignment.assignmentId,
      payload
    );

    setSelectedAssignment(null);
    setSuccess('Computadora liberada correctamente.');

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
              CONTROL DE LABORATORIOS
            </span>

            <h2>
              {isAdmin
                ? 'Monitor de asignaciones'
                : 'Mi sesión activa'}
            </h2>

            <p>
              {isAdmin
                ? 'Consulta y libera las estaciones ocupadas.'
                : 'Consulta y finaliza tus asignaciones activas.'}
            </p>
          </div>

          <button
            className="computer-button"
            onClick={handleRefresh}
            disabled={loading}
          >
            Actualizar
          </button>
        </div>

        {success && (
          <div className="auth-success" role="status">
            {success}
          </div>
        )}

        {loading ? (
          <div className="computers-message" role="status">
            Cargando asignaciones...
          </div>
        ) : error ? (
          <div className="computers-error" role="alert">
            {error}
          </div>
        ) : activeAssignments.length === 0 ? (
          <div className="computers-message">
            <p>No hay asignaciones activas.</p>

            <Link to="/computers">
              Consultar computadoras disponibles
            </Link>
          </div>
        ) : (
          <>
            <p className="computers-count">
              {activeAssignments.length} asignación(es) activa(s)
            </p>

            <div className="computers-grid">
              {activeAssignments.map((assignment) => (
                <article
                  key={assignment.assignmentId}
                  className="computer-card"
                >
                  <div className="computer-card-header">
                    <span className="computer-inventory">
                      {assignment.pc}
                    </span>

                    <span className="computer-status asignada">
                      ASIGNADA
                    </span>
                  </div>

                  <div className="computer-card-body">
                    <span className="computer-label">
                      Laboratorio
                    </span>
                    <h3>{assignment.laboratorio}</h3>

                    <span className="computer-label">
                      Usuario
                    </span>
                    <p>{assignment.usuario}</p>

                    <span className="computer-label">
                      Materia
                    </span>
                    <p>{assignment.materia || 'No especificada'}</p>

                    <span className="computer-label">
                      Horas de uso
                    </span>
                    <p>{assignment.horasUso ?? 'No especificadas'}</p>

                    {assignment.inicio && (
                      <>
                        <span className="computer-label">
                          Inicio
                        </span>
                        <p>
                          {new Date(assignment.inicio).toLocaleString('es-MX')}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="computer-card-actions">
                    <button
                      className="assignment-release-button"
                      onClick={() => {
                        setSuccess('');
                        setSelectedAssignment(assignment);
                      }}
                    >
                      {isAdmin &&
                      assignment.userId !== undefined &&
                      assignment.userId !== user.id
                        ? 'Liberación forzada'
                        : 'Liberar equipo'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>

      {selectedAssignment && (
        <ReleaseForm
          assignment={selectedAssignment}
          forced={
            isAdmin &&
            selectedAssignment.userId !== undefined &&
            selectedAssignment.userId !== user.id
          }
          onSave={handleRelease}
          onClose={() => setSelectedAssignment(null)}
        />
      )}
    </div>
  );
}
