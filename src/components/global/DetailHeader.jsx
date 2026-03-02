import { TbChevronLeft } from 'react-icons/tb'

export default function DetailHeader({ title, onBack, children }) {
  return (
    <div className="bg-[#004c98] rounded-b-[1.5rem] shadow-[0_0.25rem_0.75rem_rgba(19,25,30,0.2)] sticky top-0 z-10">
      {/* Status bar spacer */}
      <div className="h-[2.75rem]" />

      {/* Header content */}
      <div className="px-[1.25rem] pb-[1.25rem]">
        <div className="flex items-center gap-[0.5rem]">
          <button
            onClick={onBack}
            className="bg-white/10 rounded-[0.5rem] w-[2.125rem] h-[2.125rem] flex items-center justify-center"
          >
            <TbChevronLeft className="w-[1rem] h-[1rem] text-white" />
          </button>
          <h1 className="font-extrabold text-[1.3rem] text-white tracking-[-0.002rem]">
            {title}
          </h1>
        </div>
        {/* Slot for additional header content */}
        {children && (
          <div className="mt-[0.6rem] flex flex-col gap-[0.5rem]">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}
