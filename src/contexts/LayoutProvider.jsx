import { useState, useCallback } from 'react'
import { LayoutContext } from './LayoutContext'

export const LayoutProvider = ({ children, menuHandlers }) => {
  // state to manage dynamic header content like titles or extra components
  const [headerConfig, setHeaderConfig] = useState({
    title: 'DASI-JR',
    content: null
  })

  // using usecallback to keep this function stable across renders
  const updateHeader = useCallback((title, content = null) => {
    setHeaderConfig(prev => {
      // avoid unnecessary state updates if the values are identical
      if (prev.title === title && prev.content === content) return prev
      return { title, content }
    })
  }, [])

  return (
    <LayoutContext.Provider value={{ 
      ...menuHandlers, // includes openmenu and opennotif
      headerConfig,
      updateHeader
    }}>
      {children}
    </LayoutContext.Provider>
  )
}