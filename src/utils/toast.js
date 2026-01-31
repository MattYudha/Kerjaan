// simple event bus (observer pattern)
const listeners = [];

export const toast = {
  // ui components will subscribe here
  subscribe: (listener) => {
    listeners.push(listener);
    return () => {
      const index = listeners.indexOf(listener);
      if (index > -1) listeners.splice(index, 1);
    };
  },

  // function to emit signals (can be called from anywhere)
  emit: (message, type) => {
    listeners.forEach((listener) => listener({ message, type, id: Date.now() }));
  },

  // shortcuts for easier calling
  success: (msg) => toast.emit(msg, 'success'),
  error: (msg) => toast.emit(msg, 'error'),
  info: (msg) => toast.emit(msg, 'info'),
};