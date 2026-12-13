import { useEffect, useMemo, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import StatCard from './components/StatCard.jsx'
import ProjectTable from './components/ProjectTable.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import { getProjects } from './services/projectService.js'

export default function App() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // useEffect ejecuta la consulta cuando se carga la aplicación.
  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    try {
      setLoading(true)
      setError('')
      const data = await getProjects()
      setProjects(data)
    } catch (err) {
      setError(err.message || 'No fue posible cargar los proyectos.')
    } finally {
      setLoading(false)
    }
  }

  // useMemo calcula la lista visible cuando cambian los datos o los filtros.
  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesText =
        project.nombre.toLowerCase().includes(normalizedSearch) ||
        project.responsable.toLowerCase().includes(normalizedSearch)
      const matchesStatus = statusFilter === 'Todos' || project.estado === statusFilter
      return matchesText && matchesStatus
    })
  }, [projects, search, statusFilter])

  const stats = {
    total: projects.length,
    progress: projects.filter((p) => p.estado === 'En progreso').length,
    completed: projects.filter((p) => p.estado === 'Completado').length,
    pending: projects.filter((p) => p.estado === 'Pendiente').length,
  }

  function openDetails(project) {
    setSelectedProject(project)
    setShowModal(true)
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow mb-1">GESTIÓN ACADÉMICA</p>
            <h1>Seguimiento de proyectos</h1>
            <p className="text-secondary mb-0">Consulta el estado y avance de los proyectos registrados.</p>
          </div>
          <div className="profile-chip">
            <span className="profile-avatar">ES</span>
            <span className="d-none d-sm-inline">Estudiante</span>
          </div>
        </header>

        <section className="welcome-panel">
          <div>
            <span className="welcome-label">RESUMEN GENERAL</span>
            <h2>Hola, bienvenido</h2>
            <p className="mb-0">Aquí puedes revisar la información de los proyectos.</p>
          </div>
          <div className="welcome-icon"><i className="bi bi-kanban"></i></div>
        </section>

        <section className="stats-grid" aria-label="Resumen de proyectos">
          <StatCard title="Total de proyectos" value={stats.total} icon="bi-folder2-open" tone="green" />
          <StatCard title="En progreso" value={stats.progress} icon="bi-hourglass-split" tone="blue" />
          <StatCard title="Completados" value={stats.completed} icon="bi-check2-circle" tone="purple" />
          <StatCard title="Pendientes" value={stats.pending} icon="bi-clock" tone="orange" />
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Listado de proyectos</h2>
              <p className="text-secondary mb-0">Busca por nombre o responsable y filtra por estado.</p>
            </div>
            <button className="btn btn-outline-success refresh-button" onClick={loadProjects} disabled={loading}>
              <i className="bi bi-arrow-clockwise me-2"></i>Actualizar
            </button>
          </div>

          <div className="filters-row">
            <div className="search-box">
              <i className="bi bi-search"></i>
              <input
                type="search"
                className="form-control"
                placeholder="Buscar proyecto o responsable..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Buscar proyecto o responsable"
              />
            </div>
            <select
              className="form-select status-select"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filtrar por estado"
            >
              <option>Todos</option>
              <option>En progreso</option>
              <option>Completado</option>
              <option>Pendiente</option>
            </select>
          </div>

          {loading && (
            <div className="feedback-state" role="status">
              <div className="spinner-border text-success" aria-hidden="true"></div>
              <p className="mb-0 mt-3">Cargando proyectos...</p>
            </div>
          )}

          {!loading && error && (
            <div className="feedback-state error-state" role="alert">
              <i className="bi bi-exclamation-triangle"></i>
              <h3>No se pudieron cargar los datos</h3>
              <p>{error}</p>
              <button className="btn btn-success" onClick={loadProjects}>Intentar nuevamente</button>
            </div>
          )}

          {!loading && !error && filteredProjects.length === 0 && (
            <div className="feedback-state">
              <i className="bi bi-inbox empty-icon"></i>
              <h3>No hay proyectos para mostrar</h3>
              <p className="text-secondary">Prueba con otra búsqueda o selecciona otro estado.</p>
              <button className="btn btn-outline-success" onClick={() => { setSearch(''); setStatusFilter('Todos') }}>
                Limpiar filtros
              </button>
            </div>
          )}

          {!loading && !error && filteredProjects.length > 0 && (
            <ProjectTable projects={filteredProjects} onSelect={openDetails} />
          )}
          {!loading && !error && (
            <div className="table-footer">
              Mostrando <strong>{filteredProjects.length}</strong> de <strong>{projects.length}</strong> proyectos
            </div>
          )}
        </section>
        <footer className="page-footer">Panel de seguimiento de proyectos · Aplicación académica</footer>
      </main>

      <ProjectModal
        project={selectedProject}
        show={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  )
}