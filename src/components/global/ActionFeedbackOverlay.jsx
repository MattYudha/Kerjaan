import { useState, useEffect } from 'react'
import { FiAlertTriangle, FiCheckCircle, FiInfo, FiXCircle } from 'react-icons/fi'

import Button from './Button'

export default function ActionFeedbackOverlay({
  isOpen = false,
  variant = 'success', // accepted values on variantConfig
  icon: CustomIcon,
  title,
  subtitle,
  primaryButtonTitle,
  secondaryButtonTitle,
  onPrimaryButtonClick,
  onSecondaryButtonClick
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  // handle smooth mount and unmount animations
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
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  // dictionary to hold the configuration for each variant
  const variantConfig = {
    success: {
        icon: FiCheckCircle, 
        iconColor: 'text-[#30B080]'
    },
    warning: {
        icon: FiAlertTriangle,
        iconColor: 'text-[#e6b869]'
    },
    info: {
        icon: FiInfo,
        iconColor: 'text-[#0066cc]' 
    },
    danger: {
        icon: FiXCircle,
        iconColor: 'text-[#ef4444]'
    }
  }

  // grab active config based on prop, fallback to draft if invalid
  const activeConfig = variantConfig[variant] || variantConfig.success
  const IconToRender = CustomIcon || activeConfig.icon

  return (
    <>
      {/* modal animation styles */}
      <style>{`
        @keyframes slideUpModal { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownModal { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes fadeInBackdrop { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOutBackdrop { from { opacity: 1; } to { opacity: 0; } }

        .animate-slide-up-modal { animation: slideUpModal 0.3s ease-out forwards; }
        .animate-slide-down-modal { animation: slideDownModal 0.3s ease-in forwards; }
        .animate-fade-in-backdrop { animation: fadeInBackdrop 0.3s ease-out forwards; }
        .animate-fade-out-backdrop { animation: fadeOutBackdrop 0.3s ease-in forwards; }
      `}</style>

      {/* dark backdrop */}
      <div 
        className={`fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px] sm:items-center ${
          isClosing ? 'animate-fade-out-backdrop' : 'animate-fade-in-backdrop'
        }`}
      >
        
        {/* modal container (bottom sheet on mobile, rounded box on desktop) */}
        <div 
          className={`bg-white w-full max-w-[500px] rounded-t-[2rem] sm:rounded-[2rem] py-6 px-10 flex flex-col items-center shadow-2xl ${
            isClosing ? 'animate-slide-down-modal' : 'animate-slide-up-modal'
          }`}
        >
          
          {/* dynamic checkmark icon */}
          <IconToRender className={`w-12 h-12 mb-6 ${activeConfig.iconColor}`} />
    
          <h2 className="text-[#0d426b] text-[1rem] font-bold mb-2 text-center">
            {title}
          </h2>
          
          <p className="text-[#a7aaac] text-center text-[13px] leading-relaxed mb-4 px-2 font-medium">
            {subtitle}
          </p>

          {/* primary action button */}
          <div className="w-full flex flex-col gap-2">
            <Button  
                onClick={onPrimaryButtonClick}
            >
                {primaryButtonTitle}
            </Button>

            {/* secondary action button */}
            <Button 
                onClick={onSecondaryButtonClick} 
                variant="secondary"
            >
                {secondaryButtonTitle}
            </Button>
          </div>
          
        </div>
      </div>
    </>
  )
}