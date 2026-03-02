import { useState, useEffect } from 'react'
import { TbInfoCircle, TbCircleCheck, TbAlertCircle, TbAlertTriangle } from 'react-icons/tb'

export default function ModalConfirmation({
  isOpen = false,
  onClose,
  variant = 'warning', // accepted: 'info' | 'success' | 'warning' | 'danger'
  title = 'Konfirmasi Tindakan',
  subtitle = 'Anda yakin melanjutkan proses ini?',
  icon: CustomIcon,
  primaryButton,
  secondaryButton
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
      // wait for animation to finish before removing from dom
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
      }, 200)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  // configuration for colors and default icons based on variant
  const variantStyles = {
    info: {
      accent: 'bg-[#0078f0]', // blue
      iconColor: 'text-[#0078f0]',
      DefaultIcon: TbInfoCircle
    },
    success: {
      accent: 'bg-[#2ba189]', // green
      iconColor: 'text-[#2ba189]',
      DefaultIcon: TbCircleCheck
    },
    warning: {
      accent: 'bg-[#f5a623]', 
      iconColor: 'text-[#fa8269]', 
      DefaultIcon: TbAlertCircle
    },
    danger: {
      accent: 'bg-[#ef4444]', // red
      iconColor: 'text-[#ef4444]',
      DefaultIcon: TbAlertTriangle
    }
  }

  const activeStyle = variantStyles[variant] || variantStyles.warning
  const RenderIcon = CustomIcon || activeStyle.DefaultIcon

  return (
    <>
      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalFadeOut { from { opacity: 1; } to { opacity: 0; } }
        @keyframes modalScaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes modalScaleOut { from { transform: scale(1); opacity: 1; } to { transform: scale(0.95); opacity: 0; } }

        .animate-modal-bg-in { animation: modalFadeIn 0.2s ease-out forwards; }
        .animate-modal-bg-out { animation: modalFadeOut 0.2s ease-in forwards; }
        .animate-modal-box-in { animation: modalScaleIn 0.2s ease-out forwards; }
        .animate-modal-box-out { animation: modalScaleOut 0.2s ease-in forwards; }
      `}</style>

      {/* dark backdrop */}
      <div 
        className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px] ${
          isClosing ? 'animate-modal-bg-out' : 'animate-modal-bg-in'
        }`}
        onClick={onClose} // close when clicking outside
      >
        {/* modal container */}
        <div 
          onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside the modal
          className={`relative bg-white rounded-[1rem] shadow-xl w-full max-w-[24rem] p-5 flex flex-col ${
            isClosing ? 'animate-modal-box-out' : 'animate-modal-box-in'
          }`}
        >
          
          {/* header section: accent line, title, and right icon */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              {/* little accent line on the left */}
              <div className={`w-[3px] h-[1.1rem] rounded-full ${activeStyle.accent}`} />
              <h3 className="font-bold text-[1.1rem] text-[#44484a] tracking-tight">
                {title}
              </h3>
            </div>
            {/* icon on the right */}
            <RenderIcon className={`w-[1.4rem] h-[1.4rem] stroke-[1.5px] shrink-0 ${activeStyle.iconColor}`} />
          </div>

          {/* subtitle text */}
          <p className="text-[#a7aaac] text-[0.875rem] font-medium leading-relaxed mb-6 pl-3">
            {subtitle}
          </p>

          {/* buttons container */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              {secondaryButton}
            </div>
            <div className="flex-1">
              {primaryButton}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}