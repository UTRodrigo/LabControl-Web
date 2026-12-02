
import { useState } from 'react';

export default function ReleaseForm({
  assignment,
  forced,
  onSave,
  onClose,
}) {
  const [reporteFalla, setReporteFalla] = useState(false);
  const [descripcionFalla, setDescripcionFalla] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (reporteFalla && !descripcionFalla.trim()) {
      setError('Describe la falla del equipo.');
      return;
    }

    try {
      setSaving(true);

      await onSave({
        reporteFalla,
        descripcionFalla: reporteFalla
          ? descripcionFalla.trim()
          : '',
      });
    } catch (error) {
      setError(
        error.message || 'No fue posible liberar el equipo.'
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
        aria-labelledby="release-title"
      >
        <h2 id="release-title">
          {forced ? 'Liberación forzada' : 'Liberar equipo'}
        </h2>

        <div className="computer-form-accent" />

        <div className="assignment-summary">
          <strong>{assignment.pc}</strong>
          <p>{assignment.laboratorio}</p>
          <p>Usuario: {assignment.usuario}</p>
        </div>

        <p>
          ¿Confirmas que deseas finalizar esta asignación?
        </p>

        <form onSubmit={handleSubmit}>
          <label className="assignment-checkbox">
            <input
              type="checkbox"
              checked={reporteFalla}
              onChange={(e) => setReporteFalla(e.target.checked)}
              disabled={saving}
            />

            Reportar falla del equipo
          </label>

          {reporteFalla && (
            <div className="form-group">
              <label htmlFor="descripcionFalla">
                Descripción de la falla
              </label>

              <textarea
                id="descripcionFalla"
                value={descripcionFalla}
                onChange={(e) => setDescripcionFalla(e.target.value)}
                placeholder="Describe el problema encontrado..."
                rows={4}
                disabled={saving}
                required
              />
            </div>
          )}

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
              className="assignment-release-button"
              disabled={saving}
            >
              {saving ? 'Liberando...' : 'Confirmar liberación'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
