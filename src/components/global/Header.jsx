import { TbBell, TbMenu2 } from 'react-icons/tb'

export default function Header({
  title = 'OTORISASI',
  onNotificationClick,
  onMenuClick,
  children
}) {
  return (
  <div className="sticky top-0 z-30 w-full">
    <div className="bg-[#004c98] rounded-b-[1.5rem] shadow-[0_0.25rem_0.75rem_rgba(19,25,30,0.2)] sticky top-0 z-10">
      {/* Status bar spacer */}
      <div className="h-[2.75rem]" />

      {/* Main header content */}
      <div className="px-[1.25rem] pb-[1.25rem]">
        {/* Logo and menu row */}
        <div className="flex items-center justify-between">
          {/* Logo + Title */}
          <div className="flex items-center gap-[0.5rem]">
            <img
              src="/assets/images/jasa-raharja-logo.png"
              alt="Jasa Raharja"
              className="h-[2.25rem] w-[2.25rem] object-contain"
            />
            <h1 className="font-extrabold text-[1.5rem] text-white tracking-[-0.003rem]">
              {title}
            </h1>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-[0.5rem]">
            <button
              onClick={onNotificationClick}
              className="p-[0.25rem] hover:bg-white/10 rounded-lg transition-colors"
            >
              <TbBell className="w-[1.5rem] h-[1.5rem] text-white" />
            </button>
            <button
              onClick={onMenuClick}
              className="p-[0.25rem] hover:bg-white/10 rounded-lg transition-colors"
            >
              <TbMenu2 className="w-[1.5rem] h-[1.5rem] text-white" />
            </button>
          </div>
        </div>

        {/* Slot for additional header content (search, filters) */}
        {children && (
          <div className="mt-[1.25rem] flex flex-col gap-[0.5rem]">
            {children}
          </div>
        )}
      </div>
    </div>
  </div>
  )
}
