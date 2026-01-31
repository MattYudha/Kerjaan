import { useState, useEffect } from 'react';
import { toast } from '@/utils/toast'; // Import remote control utility

const Toast = () => {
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

  // toast ui icons
  const icons = {
    success: <span className="text-green-500 text-xl">✓</span>,
    error: <span className="text-red-500 text-xl">✕</span>,
    info: <span className="text-blue-500 text-xl">ℹ</span>,
  };

  const borderColors = {
    success: 'border-l-green-500',
    error: 'border-l-red-500',
    info: 'border-l-blue-500',
  };

  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 w-full max-w-sm px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`
            flex items-center gap-3 p-4 bg-white shadow-xl rounded-lg border-l-4 cursor-pointer 
            animate-bounce-in transition-all
            ${borderColors[t.type] || 'border-l-gray-500'}
          `}
          onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
        >
          {icons[t.type]}
          <p className="text-sm font-medium text-gray-700">{t.message}</p>
        </div>
      ))}
    </div>
  );
};

export default Toast;