export default function InputField({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  disabled = false,
  readOnly = false,
  className = '',
  inputClassName = ''
}) {
  return (
    <div className={`flex flex-col gap-[0.5rem] w-full ${className}`}>
      {label && (
        <label className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395] leading-[0.75rem] tracking-[-0.00125rem]">
          {label}
        </label>
      )}
      <div className={`
        flex items-center w-full min-w-[7.5rem]
        border border-[#d9d9d9] rounded-[0.5rem]
        px-[1rem] py-[0.75rem]
        ${disabled || readOnly ? 'bg-[#f4f4f4]' : 'bg-[#f9f9f9]'}
      `}>
        {readOnly ? (
          <span className={`
            flex-1 font-['Montserrat'] font-bold italic
            text-[0.75rem] text-[#004c98] leading-[1.125rem]
            tracking-[-0.0015rem] line-through
            ${inputClassName}
          `}>
            {value}
          </span>
        ) : (
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={`
              flex-1 bg-transparent outline-none
              font-['Inter'] font-semibold text-[0.75rem] text-[#004c98]
              leading-[1.125rem] tracking-[-0.0015rem]
              placeholder:text-[#cfd0d1]
              ${inputClassName}
            `}
          />
        )}
      </div>
    </div>
  )
}
