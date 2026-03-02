export default function Button({
  children,
  variant = 'primary',
  size = 'sm',
  icon: CustomIcon,
  width,  // accepted: 'full' | 'fit' | custom string like '10rem', '200px'
  disabled = false,
  onClick,
  type = 'button',
  className = ''
}) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-semibold tracking-[-0.00125rem]
    transition-all duration-200
    focus:outline-none select-none
  `
  
  const variants = {
    primary: 'bg-[#0a416d] text-[#f9f9f9] hover:bg-[#083558] border border-transparent',
    secondary: 'bg-white text-[#0a416d] border border-[#0880e7] hover:bg-[#f0f7ff]',
    disabled: 'bg-[#e0e1e1] text-[#8f9395] border border-[#e0e1e1] cursor-not-allowed',
    link: 'text-[#0078f0] hover:text-[#0066cc] hover:underline bg-transparent'
  }

  const sizes = {
    sm: 'px-[0.625rem] py-[0.375rem] text-[0.75rem] rounded-[0.5rem] min-h-[1.875rem]',
    md: 'px-[0.75rem] py-[0.525rem] text-[1rem] rounded-[0.625rem] min-h-[2.5rem]',
    lg: 'px-[1rem] py-[0.65rem] text-[1rem] rounded-[0.5rem] min-h-[3rem]'
  }

  const iconSizes = {
    sm: '[&>svg]:w-[1.2rem] [&>svg]:h-[1.2rem]',
    md: '[&>svg]:w-[1.5rem] [&>svg]:h-[1.5rem]',
    lg: '[&>svg]:w-[2rem] [&>svg]:h-[2rem]'
  }

  const variantStyle = disabled ? variants.disabled : variants[variant]

  let widthClass = 'min-w-[8rem]' 
  let customWidthStyle = {}

  if (width === 'full') {
    widthClass = 'w-full'
  } else if (width === 'fit') {
    widthClass = 'w-fit'
  } else if (width) {
    widthClass = '' // reset the tailwind class
    customWidthStyle = { width } // shoot from inline style attributes for precision
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={customWidthStyle}
      className={`
        ${baseStyles}
        ${variantStyle}
        ${variant !== 'link' ? sizes[size] : 'p-0'} 
        ${widthClass}
        ${className}
      `}
    >
      {CustomIcon && (
        <span className={`shrink-0 flex items-center justify-center ${iconSizes[size]}`}>
          <CustomIcon />
        </span>
      )}
      
      {children && (
        <span className="truncate">{children}</span>
      )}
    </button>
  )
}