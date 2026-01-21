export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  disabled = false,
  onClick,
  className = ''
}) {
  const baseStyles = `
    flex items-center justify-center gap-[0.5rem]
    font-['Inter'] font-semibold tracking-[-0.00125rem]
    transition-colors
  `

  const variants = {
    primary: 'bg-[#0a416d] text-[#f9f9f9] hover:bg-[#083558]',
    secondary: 'bg-white text-[#0a416d] border border-[#0880e7] hover:bg-[#f0f7ff]',
    disabled: 'bg-[#e0e1e1] text-[#8f9395] border border-[#e0e1e1] cursor-not-allowed',
    link: 'text-[#0078f0] hover:text-[#0066cc] hover:underline'
  }

  const sizes = {
    sm: 'px-[0.625rem] py-[0.375rem] text-[0.625rem] leading-[0.75rem] rounded-[0.5rem] min-h-[1.875rem] max-h-[2.125rem]',
    md: 'px-[0.75rem] py-[0.625rem] text-[0.625rem] leading-[0.75rem] rounded-[0.625rem] min-h-[2.5rem] max-h-[3rem] h-[2.625rem]',
    lg: 'px-[1rem] py-[0.75rem] text-[0.75rem] leading-[0.75rem] rounded-[0.5rem] min-h-[3rem]'
  }

  const variantStyle = disabled ? variants.disabled : variants[variant]

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyle}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {icon && <span className="w-[1rem] h-[1rem] flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </button>
  )
}
