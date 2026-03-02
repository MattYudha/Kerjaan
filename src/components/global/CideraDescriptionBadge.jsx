export default function CideraDescriptionBadge({
  children,
  variant = 'info',
  className = '',
  pill = false,
}) {
  // min-w ensures it looks good even if there's only 1 character.
  const baseStyles = 'inline-flex items-center justify-center min-w-[2.2rem] h-[1.5rem] py-2 px-2 rounded-[0.3rem] font-medium text-[0.8rem] leading-none shadow-[0_3px_8px_rgba(0,0,0,0.08)] select-none transition-colors'
  const shapeStyle = pill ? 'rounded-full' : 'rounded-[0.4rem]'

  // color configuration mimicking the provided images
  const variants = {
    info: 'bg-[#8cb1fa] text-white',
    danger: 'bg-[#e43636] text-[#ffeded]',
    success: 'bg-[#2ba189] text-white',
    warning: 'bg-[#f0a500] text-white'
  }

  // fallback to info if an invalid variant is passed
  const activeVariant = variants[variant] || variants.info

  return (
    <span className={`${baseStyles} ${activeVariant} ${shapeStyle} ${className}`}>
      {children}
    </span>
  )
}