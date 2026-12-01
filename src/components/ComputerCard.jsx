export default function ComputerCard({
    computer,
    isAdmin = false,
    onEdit,
    onChangeStatus,
    onAssign,
    busy = false,
}) {
    const isOccupied = computer.estatus === 'OCUPADA';
    const isAvailable = computer.estatus === 'DISPONIBLE';
    const isMaintenance = computer.estatus === 'MANTENIMIENTO';

    return (
        <article className="computer-card">
            <div className="computer-card-header">
                <span className="computer-inventory">
                    {computer.numeroInventario}
                </span>

                <span className={`computer-status ${computer.estatus.toLowerCase()}`}>
                    {computer.estatus}
                </span>
            </div>

            <div className="computer-card-body">
                <span className="computer-label">Laboratorio</span>
                <h3>{computer.laboratorio}</h3>

                <span className="computer-label">Especificaciones</span>
                <p>{computer.especificaciones}</p>

                <span className="computer-label">Periféricos incluidos</span>

                <div className="peripherals-list">
                    {computer.perifericosIncluidos?.length > 0 ? (
                        computer.perifericosIncluidos.map((item, index) => (
                            <span key={index} className="peripheral-tag">
                                {item}
                            </span>
                        ))
                    ) : (
                        <p>Sin periféricos registrados.</p>
                    )}
                </div>

                {computer.ultimoReporteFalla && (
                    <div className="computer-report">
                        <strong>Último reporte de falla</strong>
                        <p>{computer.ultimoReporteFalla}</p>
                    </div>
                )}
            </div>

            {isAvailable && onAssign && (
                <div className="computer-card-actions">
                    <button
                        type="button"
                        className="computer-button"
                        onClick={() => onAssign(computer)}
                        disabled={busy}
                    >
                        Asignar computadora
                    </button>
                </div>
            )}

            {isAdmin && (
                <div className="computer-card-actions">
                    <button
                        type="button"
                        className="computer-button-secondary"
                        onClick={() => onEdit(computer)}
                        disabled={busy}
                    >
                        Editar
                    </button>

                    {!isOccupied && (isAvailable || isMaintenance) && (
                        <button
                            type="button"
                            className={
                                isAvailable
                                    ? 'maintenance-button'
                                    : 'available-button'
                            }
                            onClick={() => onChangeStatus(computer)}
                            disabled={busy}
                        >
                            {isAvailable
                                ? 'Enviar a mantenimiento'
                                : 'Marcar disponible'}
                        </button>
                    )}

                    {isOccupied && (
                        <small className="computer-form-hint">
                            El estado se gestiona desde las asignaciones.
                        </small>
                    )}
                </div>
            )}
        </article>
    );
}