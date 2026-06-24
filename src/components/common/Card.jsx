function Card({ children, className = '' }) {
  return (
    <article
      className={`rounded-lg border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </article>
  )
}

export default Card
