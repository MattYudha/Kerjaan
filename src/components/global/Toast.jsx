import { useState, useEffect } from 'react';
import { toast } from '../../utils/toast'; 
import { TbCheck, TbX, TbInfoCircle, TbAlertTriangle } from 'react-icons/tb';

export default function Toast() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    // subscribe to toast signals
    const unsubscribe = toast.subscribe((newToast) => {
      setToasts((prev) => [...prev, newToast]);

      // clear toast after 3 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 3000);
    });

    return () => unsubscribe();
  }, []);

  // configuration for elegant styling matching the app's theme
  const getToastStyle = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: <TbCheck className="w-[1.1rem] h-[1.1rem] text-white stroke-[2.5px]" />,
          iconBg: 'bg-[#2ba189]',
          border: 'border-[#e0f2ec]'
        };
      case 'error':
        return {
          icon: <TbX className="w-[1.1rem] h-[1.1rem] text-white stroke-[2.5px]" />,
          iconBg: 'bg-[#ef4444]',
          border: 'border-[#fee2e2]'
        };
      case 'warning':
        return {
          icon: <TbAlertTriangle className="w-[1.1rem] h-[1.1rem] text-white stroke-[2.5px]" />,
          iconBg: 'bg-[#f5a623]',
          border: 'border-[#fef3c7]'
        };
      case 'info':
      default:
        return {
          icon: <TbInfoCircle className="w-[1.1rem] h-[1.1rem] text-white stroke-[2.5px]" />,
          iconBg: 'bg-[#0078f0]',
          border: 'border-[#e1effe]'
        };
    }
  };

  return (
    <>
      {/* smooth entrance animation mimicking premium UI guidelines */}
      <style>{`
        @keyframes elegantSlideUp {
          0% { opacity: 0; transform: translateY(1.5rem) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-toast-in {
          animation: elegantSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* wrapper container: pointer-events-none so it doesn't block clicks on the page */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 w-max max-w-[90vw] pointer-events-none">
        
        {toasts.map((t) => {
          const style = getToastStyle(t.type);
          
          return (
            <div
              key={t.id}
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
              className={`
                animate-toast-in pointer-events-auto flex items-center gap-3.5 px-4 py-3 
                bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] border ${style.border} 
                rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform duration-200
              `}
            >
              {/* solid colored circle for the icon */}
              <div className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${style.iconBg} shadow-sm`}>
                {style.icon}
              </div>
              
              {/* crisp, semi-bold message text */}
              <p className="text-[0.875rem] font-semibold text-[#44484a] tracking-tight leading-snug pr-2">
                {t.message}
              </p>
            </div>
          );
        })}

      </div>
    </>
  );
}