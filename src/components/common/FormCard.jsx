function FormCard({ children, className = '', icon: Icon, title }) {
  return (
    <section
      className={`rounded-2xl border border-[#e0e0e0] bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] ${className}`}
    >
      <div className="mb-5 flex items-start gap-3">
        {Icon && <Icon className="mt-[3px] size-5 shrink-0 text-black" />}
        <h3 className="max-w-[270px] font-roboto text-xl font-extrabold uppercase leading-[1.05] text-[#333]">
          {title}
        </h3>
      </div>
      {children}
    </section>
  )
}

export default FormCard
