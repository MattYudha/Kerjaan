import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { routePath } from '../../router/routePath'

import { TbCarCrash, TbCreditCard, TbDatabase, TbFileDatabase, TbFileDollar, TbFileText, TbFileUpload, TbHeartHandshake, TbHeartRateMonitor, TbHotelService, TbLogout, TbPlaneDeparture, TbRegistered, TbShield, TbShip, TbSmartHome, TbTrain, TbUsers } from "react-icons/tb";
import { LuPanelLeftClose } from 'react-icons/lu';

// hardcoded menu data
const menuData = [
  { id: 'home', label: 'Home', icon: <TbSmartHome/>, path: routePath.HOME },
  { id: 'file', label: 'File', icon: <TbUsers/>, path: '/file' },
  { id: 'admin', label: 'Admin Sistem', icon: <TbCreditCard/>, path: '/admin' },
  { id: 'iwkl', label: 'IWKL', icon: <TbShip/>, path: '/iwkl' },
  { id: 'iwpu', label: 'IWPU', icon: <TbPlaneDeparture/>, path: '/iwpu' },
  { id: 'iwka', label: 'IWKA', icon: <TbTrain/>, path: '/iwka' },
  {
    id: 'pelayanan',
    label: 'Pelayanan',
    icon: <TbHotelService/>,
    children: [
      { id: 'data-master', label: 'Data Master', icon: <TbDatabase/>, path: '/master' },
      {
        id: 'data-operasional',
        label: 'Data Operasional',
        icon: <TbFileDatabase/>,
        children: [
          { id: 'data-kecelakaan', label: 'Data Kecelakaan', icon: <TbCarCrash/>, path: '/kecelakaan' },
          { id: 'register-sementara', label: 'Register Sementara', icon: <TbRegistered/>, path: '/register' },
          { id: 'pengajuan', label: 'Pengajuan', icon: <TbFileUpload/>, path: '/pengajuan' },
          { id: 'persetujuan', label: 'Persetujuan', icon: <TbHeartHandshake/>, path: routePath.APPROVAL_LIST },
          { id: 'otorisasi', label: 'Otorisasi', icon: <TbShield/>, path: routePath.OTORISASI_LIST }
        ]
      },
      { id: 'insidentil', label: 'Insidentil', icon: <TbSmartHome/>, path: '/insidentil' },
      { id: 'laporan', label: 'Laporan Pelayanan', icon: <TbFileText/>, path: '/laporan' },
      { id: 'monitoring', label: 'Monitoring', icon: <TbHeartRateMonitor/>, path: '/monitoring' }
    ]
  },
  { id: 'lban', label: 'LBAN', icon: <TbFileDollar/>, path: '/lban' },
  { id: 'sw', label: 'SW', icon: <TbFileDollar/>, path: '/sw' },
  { id: 'logout', label: 'Keluar', icon: <TbLogout/> }
]

// recursive helper to figure out the active menu and trace its parent tree
const findActiveMenu = (menus, currentPath) => {
  for (let menu of menus) {
    
    // use .includes() so sub-paths (like /pengajuan/detail) keep the parent active.
    // strictly check for the home path so other routes don't accidentally trigger it.
    if (menu.path) {
      const isHome = menu.path === '/' || menu.path === routePath.HOME;
      if (isHome ? currentPath === menu.path : currentPath.includes(menu.path)) {
        return { id: menu.id, parents: [] }
      }
    }

    if (menu.children) {
      const child = findActiveMenu(menu.children, currentPath)
      if (child) return { id: child.id, parents: [menu.id, ...child.parents] }
    }
  }
  return null
}

export default function SideMenu({ isOpen, onClose, onLogout }) {
  const location = useLocation()
  const navigate = useNavigate()
  
  // auto detect the active menu item based on the current url path
  const activeData = findActiveMenu(menuData, location.pathname)
  const activeId = activeData ? activeData.id : null

  // initialize expanded state directly from active data so it stays open on refresh
  const [expandedIds, setExpandedIds] = useState(activeData ? activeData.parents : [])

  const [prevPath, setPrevPath] = useState(location.pathname)

  // instantly update the expanded state if the route changes
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname) 
    if (activeData && activeData.parents.length > 0) {
      setExpandedIds(prev => Array.from(new Set([...prev, ...activeData.parents])))
    }
  }

  const toggleExpand = (id) => {
    setExpandedIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
  }

  const handleSelect = (item) => {
    if (item.id === 'logout') {
      onLogout?.()
    } else if (item.path) {
      navigate(item.path)
    }
    onClose?.() // always close sidebar after navigation so it doesn't stay open
  }

  const renderMenuItem = (item, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedIds.includes(item.id)
    const isActive = activeId === item.id

    // base button styling for all menu items
    let buttonStyle = "w-full flex items-center justify-between px-4 py-2.5 rounded-lg transition-colors text-sm font-medium "
    
    // figure out text and icon colors based on whether it's active or expanded
    let iconColor = isActive ? "text-[#004c98]" : (hasChildren && isExpanded) ? "text-[#004c98]" : "text-white"
    let textColor = isActive ? "text-[#004c98] font-bold" : (hasChildren && isExpanded) ? "text-[#004c98] font-semibold" : "text-white"

    if (isActive) buttonStyle += "bg-[#f4f6f8]"
    else if (hasChildren && isExpanded) buttonStyle += "bg-[#e2e8f0]"
    else buttonStyle += "hover:bg-white/10"

    return (
      <div key={item.id} className="flex flex-col gap-1">
        <button
          onClick={() => hasChildren ? toggleExpand(item.id) : handleSelect(item)}
          className={`${buttonStyle}`}
        >
          <div className="flex items-center gap-3">
            {typeof item.icon === 'string' ? (
              <i className={`${item.icon} text-xl ${iconColor}`}></i>
            ) : (
              <span className={`flex items-center justify-center text-xl w-5 h-5 ${iconColor}`}>
                {item.icon}
              </span>
            )}
            <span className={textColor}>{item.label}</span>
          </div>
          {hasChildren && <i className={`pi pi-chevron-down transition-transform duration-300 text-xs ${iconColor} ${isExpanded ? 'rotate-180' : ''}`}></i>}
        </button>

        {hasChildren && (
          <div 
            className={`grid transition-all duration-300 ease-in-out ${
              isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden flex flex-col gap-1">
              {/* padding-left pushes all nested children to the right while keeping alignment */}
              <div className="pt-1 flex flex-col gap-1 pl-5">
                {item.children.map(child => renderMenuItem(child, depth + 1))}
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* backdrop overlay */}
      <div className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      
      {/* sidebar fixed to the right side */}
      <div className={`fixed top-0 right-0 bottom-0 w-[300px] bg-[#004c98] z-50 shadow-xl transform transition-transform duration-300 overflow-hidden flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <div className="px-6 py-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img src="/assets/images/jasa-raharja-logo.png" alt="Logo" className="w-8 h-8 object-contain filter" />
            <span className="font-bold text-xl text-white tracking-wide">DASI-JR</span>
          </div>
          
          {/* close button for the right-side sliding drawer */}
          <button onClick={onClose} className="text-white hover:bg-white/10 p-1.5 rounded-md">
            <LuPanelLeftClose className="text-xl"/>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-8 flex flex-col gap-1 custom-scrollbar">
          {menuData.map(item => renderMenuItem(item, 0))}
        </div>
      </div>
    </>
  )
}