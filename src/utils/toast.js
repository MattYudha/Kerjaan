// set to keep track of all active toast listeners
const listeners = new Set()

// counter to generate unique ids for each toast
let idCounter = 0

// internal helper to fire off the toast events
const emit = (type, message, summary) => {
  const id = ++idCounter
  const newToast = { id, type, message, summary }
  
  // broadcast the new toast to everyone listening (usually just the toast ui component)
  listeners.forEach((listener) => listener(newToast))
}

export const toast = {
  success: (message, summary = 'Berhasil') => emit('success', message, summary),
  error: (message, summary = 'Terjadi Kesalahan') => emit('error', message, summary),
  info: (message, summary = 'Informasi') => emit('info', message, summary),
  warn: (message, summary = 'Peringatan') => emit('warning', message, summary),

  // let components subscribe to toast events
  subscribe: (listener) => {
    listeners.add(listener)
    
    // return a cleanup function to unsubscribe when unmounting
    return () => listeners.delete(listener)
  }
}