export default function InputField({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  disabled = false,
  readOnly = false,
  className = '',
  inputClassName = '',
  error = '' // adding error props for error handler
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
        border rounded-[0.5rem]
        px-[1rem] py-[0.75rem] transition-colors duration-200
        ${error 
            // if error: red border & light red background
            ? 'border-[#e43231] bg-[#fff5f5]' 
            // if normal: gray border & white/gray background based on disabled state
            : 'border-[#d9d9d9] ' + (disabled || readOnly ? 'bg-[#f4f4f4]' : 'bg-[#f9f9f9]')
        }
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
              font-['Inter'] font-semibold text-[0.75rem] 
              leading-[1.125rem] tracking-[-0.0015rem]
              ${error 
                  ? 'text-[#e43231] placeholder:text-[#ffb3b3]' // text color will be red if error
                  : 'text-[#004c98] placeholder:text-[#cfd0d1]' // text color will be blue if not getting an error
              }
              ${inputClassName}
            `}
          />
        )}
      </div>

      {/* show error message below input */}
      {error && (
        <span className="font-['Inter'] font-medium text-[0.625rem] text-[#e43231] animate-pulse">
          * {error}
        </span>
      )}
    </div>
  )
}