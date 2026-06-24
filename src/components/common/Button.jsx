const variants = {
  primary: 'bg-emerald-700 text-white hover:bg-emerald-800',
  secondary: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100',
}

function Button({ children, className = '', variant = 'primary', ...props }) {
  const variantClass = variants[variant] ?? variants.primary

  return (
    <button
      className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors ${variantClass} ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
