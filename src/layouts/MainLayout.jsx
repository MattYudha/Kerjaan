import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// grab layout context and provider
import { LayoutContext } from '../contexts/LayoutContext'
import { LayoutProvider } from '../contexts/LayoutProvider'

// state stores
import useAuthStore from '../stores/authStore'

// ui components
import SideMenu from '../components/global/SideMenu'
import NotificationPanel from '../components/global/NotificationPanel'
import Header from '../components/global/Header'

export default function MainLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <LayoutProvider menuHandlers={{ 
      openMenu: () => setIsMenuOpen(true), 
      openNotif: () => setIsNotifOpen(true) 
    }}>
      <div className="flex flex-col h-screen w-full bg-[#f2f5ff] overflow-hidden">
        
        {/* header wrapper */}
        <LayoutContext.Consumer>
          {({ headerConfig, openMenu, openNotif }) => (
            <div className="flex-none z-30 w-full relative"> 
              <Header 
                title={headerConfig.title || "DASI-JR"} // fallback title just in case
                onMenuClick={openMenu}
                onNotificationClick={openNotif}
              >
                {headerConfig.content}
              </Header>
            </div>
          )}
        </LayoutContext.Consumer>

        {/* main scrollable content area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar relative w-full">
          {children}
        </div>

        {/* sliding overlays for nav and notifs */}
        <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onLogout={handleLogout} />
        <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
      </div>
    </LayoutProvider>
  )
}