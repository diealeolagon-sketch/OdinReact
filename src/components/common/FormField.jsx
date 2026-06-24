import { useId } from 'react'

function FormField({
  autoComplete,
  className = '',
  inputMode,
  label,
  name,
  onChange,
  options,
  placeholder,
  required = false,
  type = 'text',
  uppercase = false,
  value = '',
}) {
  const fieldId = useId()
  const labelClassName = `font-bold text-[rgba(51,51,51,0.6)] ${
    uppercase
      ? 'font-work text-xs uppercase leading-4 tracking-[0.6px]'
      : 'font-roboto text-base leading-none'
  }`
  const controlClassName =
    'h-12 w-full rounded-xl bg-[#f2f2f2] px-4 font-public-sans text-[10px] font-bold text-[#333] outline-none transition-colors placeholder:text-[#6b7280] focus:bg-white focus:ring-2 focus:ring-[#39a900]/30'

  return (
    <label className={`flex flex-col gap-2 ${className}`} htmlFor={fieldId}>
      <span className={labelClassName}>{label}</span>
      {options ? (
        <span className="relative block">
          <select
            className={`${controlClassName} appearance-none pr-10`}
            id={fieldId}
            name={name}
            onChange={onChange}
            required={required}
            value={value}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[18px] leading-none text-[#6b7280]">
            ⌄
          </span>
        </span>
      ) : (
        <input
          autoComplete={autoComplete}
          className={controlClassName}
          id={fieldId}
          inputMode={inputMode}
          name={name}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          type={type}
          value={value}
        />
      )}
    </label>
  )
}

export default FormField
