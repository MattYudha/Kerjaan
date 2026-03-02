import { useState, useEffect } from 'react'

export default function VerificationOverlay({
  isOpen = false,
  variant = 'info', 
  icon: CustomIcon,
  isLoading = false,
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  footerText = "Secured by Enterprise SSO"
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  // handle smooth mount/unmount animations
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
    } else if (isVisible) {
      setIsClosing(true)
      // wait for animation to finish before unmounting
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  // color schemes mapping mimicking the badge configurations
  const variantStyles = {
    info: { 
        bg: 'bg-[#eef5fe]', 
        text: 'text-[#0078f0]' 
    },
    success: { 
        bg: 'bg-[#f0f9f5]', 
        text: 'text-[#2ba189]' 
    },
    warning: { 
        bg: 'bg-[#fff4ce]', 
        text: 'text-[#b48a00]' 
    },
    danger: { 
        bg: 'bg-[#fff2f2]', 
        text: 'text-[#ef4444]' 
    },
  }

  // fallback to info if an invalid variant is passed
  const activeStyle = variantStyles[variant] || variantStyles.info

  return (
    <>
      <style>{`
        @keyframes slideUpSheet { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownSheet { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes fadeInBg { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOutBg { from { opacity: 1; } to { opacity: 0; } }

        .animate-slide-up-sheet { animation: slideUpSheet 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-down-sheet { animation: slideDownSheet 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-bg { animation: fadeInBg 0.3s ease-out forwards; }
        .animate-fade-out-bg { animation: fadeOutBg 0.3s ease-in forwards; }
      `}</style>

      {/* dark backdrop */}
      <div 
        className={`fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] ${
          isClosing ? 'animate-fade-out-bg' : 'animate-fade-in-bg'
        }`}
      >
        {/* modal container */}
        <div 
          className={`bg-white w-full max-w-[500px] rounded-t-[1.5rem] sm:rounded-[1.5rem] flex flex-col items-center py-10 px-6 shadow-2xl relative ${
            isClosing ? 'animate-slide-down-sheet' : 'animate-slide-up-sheet'
          }`}
        >

          {/* dynamic icon/loading container */}
          <div className={`w-[5.5rem] h-[5.5rem] rounded-[1.25rem] flex items-center justify-center mb-6 transition-colors ${activeStyle.bg}`}>
            {isLoading ? (
              <div className={`w-[2.2rem] h-[2.2rem] border-[3px] border-transparent border-t-current border-r-current rounded-full animate-spin ${activeStyle.text}`}></div>
            ) : CustomIcon ? (
              <CustomIcon className={`w-[2.5rem] h-[2.5rem] stroke-[1.5px] ${activeStyle.text}`} />
            ) : null}
          </div>
          
          {/* typography section */}
          {title && (
            <h2 className="text-[#004c98] font-bold text-[1.4rem] text-center leading-[1.3] mb-3 tracking-tight">
              {title}
            </h2>
          )}
          
          {subtitle && (
            <p className="text-[#8f9395] text-[0.85rem] text-center max-w-[300px] leading-relaxed mb-10">
              {subtitle}
            </p>
          )}
          
          {isLoading && 
            <div className="flex-1 flex items-center justify-center mb-10">
                <div className="flex gap-[0.5rem]">
                    <div className={`w-[0.5rem] h-[0.5rem] rounded-full animate-bounce bg-current ${activeStyle.text}`} style={{ animationDelay: '0ms' }}></div>
                    <div className={`w-[0.5rem] h-[0.5rem] rounded-full animate-bounce bg-current ${activeStyle.text}`} style={{ animationDelay: '150ms' }}></div>
                    <div className={`w-[0.5rem] h-[0.5rem] rounded-full animate-bounce bg-current ${activeStyle.text}`} style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
          }

          {/* dynamic action buttons container */}
          {(primaryButton || secondaryButton) && (
            <div className="flex flex-col w-full max-w-[300px] gap-3 mb-12">
              {primaryButton}
              {secondaryButton}
            </div>
          )}

          {/* dynamic footer */}
          {footerText && (
            <p className="text-[#b0b4b8] text-[0.7rem] font-medium tracking-wide mt-auto">
              {footerText}
            </p>
          )}

        </div>
      </div>
    </>
  )
}