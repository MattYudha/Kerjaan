import { CalendarIcon, ChevronDownIcon } from './Icons'

export function DateFilter({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 bg-white/10 border-[0.0125rem] border-[#e0e1e1] rounded-[0.5rem] px-[0.75rem] py-[0.25rem] flex items-center gap-[0.5rem]"
    >
      <span className="flex-1 font-['Inter'] text-[0.625rem] text-[#bed0ff] leading-[0.75rem] tracking-[-0.00125rem] text-left truncate">
        {value || 'Date'}
      </span>
      <CalendarIcon className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0" />
    </button>
  )
}

export function StatusFilter({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 bg-white/10 border-[0.0125rem] border-[#e0e1e1] rounded-[0.5rem] px-[0.75rem] py-[0.25rem] flex items-center gap-[0.5rem]"
    >
      <span className="flex-1 font-['Inter'] text-[0.625rem] text-[#bed0ff] leading-[0.75rem] tracking-[-0.00125rem] text-left truncate">
        {value || 'Semua Status'}
      </span>
      <ChevronDownIcon className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0" />
    </button>
  )
}

export default function FilterBar({
  dateValue,
  onDateClick,
  statusValue,
  onStatusClick
}) {
  return (
    <div className="flex gap-[0.5rem]">
      <DateFilter value={dateValue} onClick={onDateClick} />
      <StatusFilter value={statusValue} onClick={onStatusClick} />
    </div>
  )
}
