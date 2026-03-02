import { useState, useEffect } from 'react'
import { TbShieldX, TbShieldOff } from 'react-icons/tb'

export default function SessionVerificationOverlay({
  isOpen = false,
  status = 'loading', // accepted values: 'loading' | 'invalid' | 'denied'
  onLoginClick
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  // handle mount/unmount animations
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
    } else if (isVisible) {
      setIsClosing(true)
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  // state configurations
  const overlayContent = {
    loading: {
      icon: (
        <div className="w-[5.5rem] h-[5.5rem] bg-[#eef5fe] rounded-[1.25rem] flex items-center justify-center">
          <div className="w-[2.2rem] h-[2.2rem] border-[3px] border-transparent border-t-[#0078f0] border-r-[#0078f0] rounded-full animate-spin"></div>
        </div>
      ),
      title: (
        <>Memverifikasi sesi Anda</>
      ),
      subtitle: "Mohon tunggu sebentar",
      action: (
        <div className="flex gap-[0.5rem]">
          <div className="w-[0.5rem] h-[0.5rem] bg-[#0078f0] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-[0.5rem] h-[0.5rem] bg-[#0078f0] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-[0.5rem] h-[0.5rem] bg-[#0078f0] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      )
    },
    invalid: {
      icon: (
        <div className="w-[5.5rem] h-[5.5rem] bg-[#fff2f2] rounded-[1.25rem] flex items-center justify-center">
          <TbShieldX className="w-[2.5rem] h-[2.5rem] text-[#ef4444] stroke-[1.5px]" />
        </div>
      ),
      title: "Sesi Tidak Valid",
      subtitle: "Token autentikasi Anda tidak valid atau telah rusak. Silakan login kembali melalui SSO.",
      action: (
        <button 
          onClick={onLoginClick}
          className="bg-[#004c98] text-white font-bold text-[14px] px-[3.5rem] py-[0.7rem] rounded-[0.5rem] hover:bg-[#0a3150] transition-colors shadow-sm cursor-pointer"
        >
          Login
        </button>
      )
    },
    denied: {
      icon: (
        <div className="w-[5.5rem] h-[5.5rem] bg-[#fff2f2] rounded-[1.25rem] flex items-center justify-center">
          <TbShieldOff className="w-[2.5rem] h-[2.5rem] text-[#ef4444] stroke-[1.5px]" />
        </div>
      ),
      title: "Akses Ditolak",
      subtitle: "Anda tidak memiliki akses ke fitur ini. Silakan hubungi administrator untuk mendapatkan izin yang diperlukan.",
      action: null
    }
  }

  const currentContent = overlayContent[status] || overlayContent.loading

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
        {/* bottom sheet container (rounded top on mobile, fully rounded on desktop) */}
        <div 
          className={`bg-white w-full max-w-[500px] rounded-t-[1.5rem] sm:rounded-[1.5rem] flex flex-col items-center py-12 px-6 shadow-2xl relative ${
            isClosing ? 'animate-slide-down-sheet' : 'animate-slide-up-sheet'
          }`}
        >

          {currentContent.icon}
          
          <h2 className="text-[#004c98] font-bold text-[1.4rem] text-center leading-[1.3] my-7 tracking-tight">
            {currentContent.title}
          </h2>
          
          <p className="text-[#8f9395] text-[0.85rem] text-center max-w-[280px] min-h-24 leading-relaxed">
            {currentContent.subtitle}
          </p>

          {/* action container */}
          <div className="flex w-full items-center justify-center min-h-[45px] mb-24 mt-8">
            {currentContent.action}
          </div>

          {/* static footer */}
          <p className="text-[#b0b4b8] text-[0.7rem] font-medium tracking-wide">
            Secured by Enterprise SSO
          </p>
        </div>
      </div>
    </>
  )
}