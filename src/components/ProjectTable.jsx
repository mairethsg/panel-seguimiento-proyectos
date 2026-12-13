function StatusBadge({ status }) {
  const className = status === 'Completado'
    ? 'status-completed'
    : status === 'En progreso'
      ? 'status-progress'
      : 'status-pending'

  return <span className={`status-badge ${className}`}>{status}</span>
}

export default function ProjectTable({ projects, onSelect }) {
  return (
    <div className="table-responsive">
      <table className="table project-table align-middle">
        <thead>
          <tr>
            <th>Proyecto</th>
            <th>Responsable</th>
            <th>Estado</th>
            <th>Avance</th>
            <th>Entrega</th>
            <th><span className="visually-hidden">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td>
                <div className="project-name">{project.nombre}</div>
                <div className="project-category">{project.categoria}</div>
              </td>
              <td>{project.responsable}</td>
              <td><StatusBadge status={project.estado} /></td>
              <td>
                <div className="progress-cell">
                  <span>{project.avance}%</span>
                  <div className="progress" role="progressbar" aria-valuenow={project.avance} aria-valuemin="0" aria-valuemax="100">
                    <div className="progress-bar" style={{ width: `${project.avance}%` }}></div>
                  </div>
                </div>
              </td>
              <td>{new Date(`${project.fechaEntrega}T12:00:00`).toLocaleDateString('es-CO')}</td>
              <td>
                <button className="btn btn-sm detail-button" onClick={() => onSelect(project)} aria-label={`Ver detalles de ${project.nombre}`}>
                  Ver <i className="bi bi-arrow-right-short"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}