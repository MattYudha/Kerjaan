export default function BadgeStatus({
  label,         
  value,         
  icon: CustomIcon,
  variant = 'info',   // accepted: 'info' | 'success' | 'warning' | 'danger'
  isGradient = true,  
  className = ''
}) {
  const styles = {
    info: {
      gradient: {
        container: 'bg-gradient-to-r from-[#0b5fa5] to-[#002543] text-white shadow-sm',
        iconBox: 'bg-white/10 text-white',
        label: 'text-white/80',
        value: 'text-white'
      },
      solid: {
        container: 'bg-[#eef5fe] text-[#004c98]',
        iconBox: 'bg-[#ccdef6] text-[#004c98]',
        label: 'text-[#004c98]/70',
        value: 'text-[#004c98]'
      }
    },
    success: {
      gradient: {
        container: 'bg-gradient-to-r from-[#2a7e58] to-[#41c686] text-white shadow-sm',
        iconBox: 'bg-white/10 text-white',
        label: 'text-white/90',
        value: 'text-white'
      },
      solid: {
        container: 'bg-[#eaf2ed] text-[#115b3b]',
        iconBox: 'bg-[#79b99e] text-white', 
        label: 'text-[#115b3b]/80',
        value: 'text-[#115b3b]'
      }
    },
    warning: {
      gradient: {
        container: 'bg-gradient-to-r from-[#d97706] to-[#f59e0b] text-white shadow-sm',
        iconBox: 'bg-white/20 text-white',
        label: 'text-white/90',
        value: 'text-white'
      },
      solid: {
        container: 'bg-[#fff8e6] text-[#9c6500]',
        iconBox: 'bg-[#fce5a3] text-[#9c6500]',
        label: 'text-[#9c6500]/80',
        value: 'text-[#9c6500]'
      }
    },
    danger: {
      gradient: {
        container: 'bg-gradient-to-r from-[#b91c1c] to-[#ef4444] text-white shadow-sm',
        iconBox: 'bg-white/20 text-white',
        label: 'text-white/90',
        value: 'text-white'
      },
      solid: {
        container: 'bg-[#fef2f2] text-[#b91c1c]',
        iconBox: 'bg-[#fecaca] text-[#b91c1c]',
        label: 'text-[#b91c1c]/80',
        value: 'text-[#b91c1c]'
      }
    }
  }

  // grab the active style based on variant and isGradient prop
  const activeTheme = styles[variant] || styles.info
  const activeStyle = isGradient ? activeTheme.gradient : activeTheme.solid

  return (
    <div className={`flex items-center gap-3 px-3 py-1.5 rounded-[0.5rem] w-full transition-colors ${activeStyle.container} ${className}`}>
      
      {/* icon container */}
      {CustomIcon && (
        <div className={`flex items-center justify-center w-[2rem] h-[2rem] rounded-[0.3rem] shrink-0 ${activeStyle.iconBox}`}>
          <CustomIcon className="w-5 h-5 stroke-[1.5px]" />
        </div>
      )}

      {/* text content container */}
      <div className="flex flex-col justify-center">
        {label && (
          <span className={`text-[12px] font-medium leading-tight mb-[2px] ${activeStyle.label}`}>
            {label}
          </span>
        )}
        {value && (
          <span className={`text-[14px] font-bold leading-none tracking-wide ${activeStyle.value}`}>
            {value}
          </span>
        )}
      </div>

    </div>
  )
}