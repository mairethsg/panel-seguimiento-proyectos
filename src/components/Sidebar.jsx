export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><i className="bi bi-diagram-3-fill"></i></div>
        <div><strong>Proyecta</strong><small>Panel académico</small></div>
      </div>
      <div className="sidebar-label">MENÚ PRINCIPAL</div>
      <nav className="side-nav" aria-label="Menú principal">
        <a className="side-link active" href="#inicio"><i className="bi bi-grid-1x2-fill"></i>Resumen</a>
        <a className="side-link" href="#proyectos"><i className="bi bi-folder"></i>Proyectos</a>
      </nav>
      <div className="sidebar-note">
        <i className="bi bi-info-circle"></i>
        <p>Consulta la información y revisa el avance de cada proyecto.</p>
      </div>
      <div className="sidebar-bottom">Versión académica 1.0</div>
    </aside>
  )
}