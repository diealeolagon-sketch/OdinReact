function SenaLogo({ className = '' }) {
  return (
    <svg
      aria-label="SENA"
      className={className}
      fill="none"
      role="img"
      viewBox="0 0 210 210"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="#39A900">
        <circle cx="105" cy="18" r="18" />
        <text
          dominantBaseline="middle"
          fontFamily="Arial Black, Arial, sans-serif"
          fontSize="48"
          fontWeight="900"
          letterSpacing="-3"
          textAnchor="middle"
          x="105"
          y="66"
        >
          SENA
        </text>
        <rect height="12" rx="1" width="142" x="34" y="79" />
        <path d="M96 91h18v45H96z" />
        <path d="M99 126h13l37 65h-23l-21-39-21 39H61z" />
        <path d="M82 92h19l-50 88H29z" />
        <path d="M109 92h19l53 88h-22z" />
      </g>
    </svg>
  )
}

export default SenaLogo
