import { CloseIcon } from './Icons'

const menuItems = [
  { id: 'home', label: 'Beranda', icon: '🏠' },
  { id: 'queue', label: 'Antrean Berkas', icon: '📋' },
  { id: 'history', label: 'Riwayat', icon: '📜' },
  { id: 'profile', label: 'Profil', icon: '👤' },
  { id: 'settings', label: 'Pengaturan', icon: '⚙️' },
  { id: 'logout', label: 'Keluar', icon: '🚪' }
]

export default function SideMenu({
  isOpen,
  onClose,
  onMenuItemClick,
  userName = 'User',
  userRole = 'KABAG'
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[16rem] bg-white z-50 shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#004c98] px-[1rem] py-[1.25rem]">
          <div className="flex items-center justify-between mb-[1rem]">
            <span className="font-['Inter'] font-bold text-[0.75rem] text-[#bed0ff]">MENU</span>
            <button onClick={onClose} className="p-[0.25rem]">
              <CloseIcon className="w-[1.25rem] h-[1.25rem] text-white" />
            </button>
          </div>

          {/* User info */}
          <div className="flex items-center gap-[0.75rem]">
            <div className="w-[2.5rem] h-[2.5rem] bg-[#93b4ff] rounded-full flex items-center justify-center">
              <span className="font-['Inter'] font-bold text-[1rem] text-white">
                {userName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="font-['Inter'] font-semibold text-[0.875rem] text-white">
                {userName}
              </p>
              <p className="font-['Inter'] text-[0.625rem] text-[#bed0ff]">
                {userRole}
              </p>
            </div>
          </div>
        </div>

        {/* Menu items */}
        <div className="py-[0.5rem]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onMenuItemClick(item.id)
                onClose()
              }}
              className={`w-full px-[1rem] py-[0.875rem] flex items-center gap-[0.75rem] hover:bg-[#f2f5ff] transition-colors ${
                item.id === 'logout' ? 'text-[#e43231]' : 'text-[#323638]'
              }`}
            >
              <span className="text-[1.25rem]">{item.icon}</span>
              <span className="font-['Inter'] font-medium text-[0.875rem]">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-[1rem] border-t border-[#e0e1e1]">
          <p className="font-['Inter'] text-[0.625rem] text-[#8f9395] text-center">
            Otorisasi v1.0.0
          </p>
          <p className="font-['Inter'] text-[0.625rem] text-[#8f9395] text-center">
            PT Jasa Raharja
          </p>
        </div>
      </div>
    </>
  )
}
