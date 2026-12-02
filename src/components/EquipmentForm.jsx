import { useState } from 'react';

export default function EquipmentForm({ onSave, onClose }) {
  const [tipo, setTipo] = useState('');
  const [numeroSerie, setNumeroSerie] = useState('');
  const [laboratorio, setLaboratorio] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !tipo.trim() ||
      !numeroSerie.trim() ||
      !laboratorio.trim()
    ) {
      setError('Completa los campos obligatorios.');
      return;
    }

    try {
      setSaving(true);

      await onSave({
        tipo: tipo.trim(),
        numeroSerie: numeroSerie.trim(),
        laboratorio: laboratorio.trim(),
        descripcion: descripcion.trim(),
      });
    } catch (error) {
      setError(
        error.message || 'No fue posible registrar el periférico.'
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
        aria-labelledby="equipment-form-title"
      >
        <h2 id="equipment-form-title">
          Registrar periférico
        </h2>

        <div className="computer-form-accent" />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="equipmentTipo">Tipo</label>

            <input
              id="equipmentTipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              placeholder="Ej. Proyector, Switch, Cable HDMI"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="numeroSerie">
              Número de serie
            </label>

            <input
              id="numeroSerie"
              value={numeroSerie}
              onChange={(e) => setNumeroSerie(e.target.value)}
              placeholder="Ej. EPS-12345"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="equipmentLaboratorio">
              Laboratorio
            </label>

            <input
              id="equipmentLaboratorio"
              value={laboratorio}
              onChange={(e) => setLaboratorio(e.target.value)}
              placeholder="Ej. Lab-A"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">
              Descripción
            </label>

            <textarea
              id="descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Descripción del periférico"
              rows={3}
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
              {saving ? 'Guardando...' : 'Registrar'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}