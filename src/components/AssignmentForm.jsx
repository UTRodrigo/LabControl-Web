import { useState } from 'react';

export default function AssignmentForm({
  computer,
  onSave,
  onClose,
}) {
  const [materia, setMateria] = useState('');
  const [horasUso, setHorasUso] = useState('1');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const hours = Number(horasUso);

    if (!materia.trim()) {
      setError('Ingresa el nombre de la materia.');
      return;
    }

    if (!Number.isInteger(hours) || hours <= 0) {
      setError('Ingresa una cantidad válida de horas.');
      return;
    }

    try {
      setSaving(true);

      await onSave({
        materia: materia.trim(),
        horasUso: hours,
      });
    } catch (error) {
      setError(
        error.message || 'No fue posible asignar la computadora.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="computer-modal-overlay">
      <section
        className="computer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="assignment-title"
      >
        <h2 id="assignment-title">
          Asignar computadora
        </h2>

        <div className="computer-form-accent" />

        <div className="assignment-summary">
          <strong>{computer.numeroInventario}</strong>
          <p>{computer.laboratorio}</p>
          <p>{computer.especificaciones}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="materia">Materia</label>

            <input
              id="materia"
              value={materia}
              onChange={(e) => setMateria(e.target.value)}
              placeholder="Ej. Desarrollo Web Integral"
              disabled={saving}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="horasUso">
              Horas de uso
            </label>

            <input
              id="horasUso"
              type="number"
              min="1"
              step="1"
              value={horasUso}
              onChange={(e) => setHorasUso(e.target.value)}
              disabled={saving}
              required
            />
          </div>

          {error && (
            <p className="computers-error" role="alert">
              {error}
            </p>
          )}

          <div className="computer-form-actions">
            <button
              type="button"
              className="computer-button-secondary"
              onClick={onClose}
              disabled={saving}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="computer-button"
              disabled={saving}
            >
              {saving ? 'Asignando...' : 'Confirmar asignación'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}