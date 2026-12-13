export default function ProjectModal({ project, show, onClose }) {
  if (!show || !project) return null

  return (
    <div className="modal-backdrop-custom" role="presentation" onMouseDown={onClose}>
      <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">DETALLE DEL PROYECTO</span>
            <h2 id="modal-title">{project.nombre}</h2>
          </div>
          <button className="close-button" onClick={onClose} aria-label="Cerrar ventana"><i className="bi bi-x-lg"></i></button>
        </div>
        <p className="modal-description">{project.descripcion}</p>
        <div className="detail-grid">
          <div><span>Responsable</span><strong>{project.responsable}</strong></div>
          <div><span>Categoría</span><strong>{project.categoria}</strong></div>
          <div><span>Estado</span><strong>{project.estado}</strong></div>
          <div><span>Fecha de entrega</span><strong>{new Date(`${project.fechaEntrega}T12:00:00`).toLocaleDateString('es-CO')}</strong></div>
        </div>
        <div className="modal-progress">
          <div className="d-flex justify-content-between mb-2"><strong>Avance del proyecto</strong><strong>{project.avance}%</strong></div>
          <div className="progress"><div className="progress-bar" style={{ width: `${project.avance}%` }}></div></div>
        </div>
        <button className="btn btn-success w-100 mt-4" onClick={onClose}>Cerrar</button>
      </section>
    </div>
  )
}