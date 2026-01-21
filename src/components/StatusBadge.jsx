import { StackIcon } from './Icons'

export default function StatusBadge({ status }) {
  return (
    <div className="bg-[#004c98] rounded-[0.75rem] p-[0.625rem] flex items-start gap-[0.625rem]">
      {/* Icon container */}
      <div className="bg-white/10 rounded-[0.5rem] p-[0.25rem]">
        <StackIcon className="w-[1.5rem] h-[1.5rem] text-[#eab308]" />
      </div>

      {/* Status text */}
      <div className="flex-1 flex flex-col justify-center">
        <span className="font-['Inter'] font-bold text-[0.5rem] text-[#93b4ff] leading-[0.75rem] tracking-[0.125rem]">
          STATUS SAAT INI
        </span>
        <span className="font-['Inter'] font-semibold italic text-[0.625rem] text-white leading-[0.75rem] tracking-[-0.00125rem]">
          "{status}"
        </span>
      </div>
    </div>
  )
}
