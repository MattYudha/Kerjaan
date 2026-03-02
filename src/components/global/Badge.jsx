export default function Badge({
  children,
  variant = 'info', 
  size = 'md',      
  align = '',       // accepted: 'left' | 'center' | 'right'
  width,            // accepted: 'full' | 'fit' | custom string like '10rem', '200px'
  pill = false,    
  icon: CustomIcon,
  className = ''
}) {
  const baseStyles = 'inline-flex items-center transition-colors'

  const variants = {
    info: 'bg-[#E1E9FF] text-[#005DBA]',
    success: 'bg-[#F2F8F5] text-[#1E6F51]',
    warning: 'bg-[#fff4ce] text-[#b48a00]',
    danger: 'bg-[#fff2f2] text-[#ef4444]',
    basic: 'bg-[#F4F4F4] text-[#464C4F]'
  }

  const sizes = {
    sm: 'px-2 py-[0.125rem] text-[11px] gap-1',
    md: 'px-3 py-1.5 text-[13px] gap-1.5',
    lg: 'px-4 py-2 text-[14px] gap-2'
  }

  const iconSizes = {
    sm: '[&>svg]:w-[1rem] [&>svg]:h-[1rem]',
    md: '[&>svg]:w-[1.2rem] [&>svg]:h-[1.2rem]',
    lg: '[&>svg]:w-[1.5rem] [&>svg]:h-[1.5rem]'
  }

  const alignStyles = {
    left: 'mr-auto justify-start text-left',
    center: 'mx-auto justify-center text-center',
    right: 'ml-auto justify-end text-right'
  }

  let widthClass = 'w-fit'
  let customWidthStyle = {}

  if (width === 'full') {
    widthClass = 'w-full'
  } else if (width === 'fit') {
    widthClass = 'w-fit'
  } else if (width) {
    widthClass = '' 
    customWidthStyle = { width } 
  }

  const activeVariant = variants[variant] || variants.info
  const activeSize = sizes[size] || sizes.md
  const activeAlign = alignStyles[align] || 'justify-center'
  const shapeStyle = pill ? 'rounded-full' : 'rounded-[0.4rem]'

  return (
    <span
      style={customWidthStyle}
      className={`
        ${baseStyles}
        ${activeVariant}
        ${activeSize}
        ${shapeStyle}
        ${activeAlign}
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
        <span>{children}</span>
      )}
    </span>
  )
}