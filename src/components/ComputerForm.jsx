import { useState } from 'react';

export default function ComputerForm({
  computer,
  onSave,
  onClose,
}) {
  const isEditing = !!computer;

  const [numeroInventario, setNumeroInventario] = useState(
    computer?.numeroInventario || ''
  );

  const [laboratorio, setLaboratorio] = useState(
    computer?.laboratorio || ''
  );

  const [especificaciones, setEspecificaciones] = useState(
    computer?.especificaciones || ''
  );

  const [perifericos, setPerifericos] = useState(
    computer?.perifericosIncluidos?.join(', ') || ''
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !numeroInventario.trim() ||
      !laboratorio.trim() ||
      !especificaciones.trim()
    ) {
      setError('Completa todos los campos obligatorios.');
      return;
    }

    const payload = {
      laboratorio: laboratorio.trim(),
      especificaciones: especificaciones.trim(),
      perifericosIncluidos: perifericos
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    };

    if (!isEditing) {
      payload.numeroInventario = numeroInventario.trim();
    }

    try {
      setSaving(true);
      await onSave(payload);
    } catch (error) {
      setError(error.message || 'No fue posible guardar el equipo.');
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
        aria-labelledby="computer-form-title"
      >
        <h2 id="computer-form-title">
          {isEditing ? 'Editar computadora' : 'Registrar computadora'}
        </h2>

        <div className="computer-form-accent" />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="numeroInventario">
              Número de inventario
            </label>

            <input
              id="numeroInventario"
              value={numeroInventario}
              onChange={(e) => setNumeroInventario(e.target.value)}
              placeholder="Ej. UTR-PC-25"
              readOnly={isEditing}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="computerLaboratorio">
              Laboratorio
            </label>

            <input
              id="computerLaboratorio"
              value={laboratorio}
              onChange={(e) => setLaboratorio(e.target.value)}
              placeholder="Ej. Lab-A"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="especificaciones">
              Especificaciones
            </label>

            <textarea
              id="especificaciones"
              value={especificaciones}
              onChange={(e) => setEspecificaciones(e.target.value)}
              placeholder="Ej. Core i7, 16GB RAM, SSD 512GB"
              rows={3}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="perifericos">
              Periféricos incluidos
            </label>

            <input
              id="perifericos"
              value={perifericos}
              onChange={(e) => setPerifericos(e.target.value)}
              placeholder="Monitor, Teclado, Mouse"
            />

            <small className="computer-form-hint">
              Separa cada periférico con una coma.
            </small>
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
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}