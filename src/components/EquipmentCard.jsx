export default function EquipmentCard({ equipment }) {
  return (
    <article className="computer-card">
      <div className="computer-card-header">
        <span className="computer-inventory">
          {equipment.tipo}
        </span>

        <span
          className={`computer-status ${equipment.estatus.toLowerCase()}`}
        >
          {equipment.estatus.replaceAll('_', ' ')}
        </span>
      </div>

      <div className="computer-card-body">
        <span className="computer-label">
          Número de serie
        </span>

        <h3>{equipment.numeroSerie}</h3>

        <span className="computer-label">
          Laboratorio
        </span>

        <p>{equipment.laboratorio}</p>

        <span className="computer-label">
          Descripción
        </span>

        <p>
          {equipment.descripcion || 'Sin descripción.'}
        </p>
      </div>
    </article>
  );
}