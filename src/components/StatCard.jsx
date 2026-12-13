export default function StatCard({ title, value, icon, tone }) {
  return (
    <article className="stat-card">
      <div>
        <p>{title}</p>
        <strong>{value}</strong>
      </div>
      <div className={`stat-icon ${tone}`}><i className={`bi ${icon}`}></i></div>
    </article>
  )
}