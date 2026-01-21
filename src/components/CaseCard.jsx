import { CalendarIcon, ClockIcon, EyeIcon, HeartbeatIcon } from './Icons'

export default function CaseCard({
  registerId,
  startDate,
  endDate,
  type = 'LL', // LL (Luka-luka) or MD (Meninggal Dunia)
  name,
  status,
  paymentType,
  onViewClick,
  onJrCareClick,
  showJrCare = true
}) {
  const isLL = type === 'LL'

  return (
    <div className="bg-white rounded-[0.75rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.15)] border-l-4 border-[#004c98] overflow-hidden">
      <div className="px-[0.75rem] py-[0.625rem] flex flex-col gap-[0.625rem]">
        {/* Top row: Register ID, Dates, Type badge */}
        <div className="flex items-stretch justify-between gap-[0.25rem]">
          {/* Left group: Register ID + Dates */}
          <div className="flex items-stretch gap-[0.25rem]">
            {/* Register ID badge */}
            <div className="bg-[#e1e9ff] px-[0.5rem] rounded-[0.5rem] flex items-center">
              <span className="font-['Inter'] font-bold text-[0.625rem] text-[#005dba] leading-[0.75rem] tracking-[-0.00125rem]">
                {registerId}
              </span>
            </div>

            {/* Date range */}
            <div className="flex">
              {/* Start date */}
              <div className="flex items-center gap-[0.25rem] border border-[#9f9f9f] rounded-l-[0.25rem] px-[0.25rem]">
                <CalendarIcon className="w-[0.75rem] h-[0.75rem] text-[#7d7d7d]" />
                <span className="font-['Inter'] font-bold text-[0.625rem] text-[#7d7d7d] leading-[0.75rem] tracking-[-0.00125rem]">
                  {startDate}
                </span>
              </div>
              {/* End date */}
              <div className="flex items-center gap-[0.25rem] border border-[#9f9f9f] rounded-r-[0.25rem] px-[0.25rem] border-l-0">
                <ClockIcon className="w-[0.75rem] h-[0.75rem] text-[#7ac2a2]" />
                <span className="font-['Inter'] font-bold text-[0.625rem] text-[#30b080] leading-[0.75rem] tracking-[-0.00125rem]">
                  {endDate}
                </span>
              </div>
            </div>
          </div>

          {/* Type badge - right side */}
          <div
            className={`w-[1.75rem] flex items-center justify-center rounded-[0.25rem] ${
              isLL ? 'bg-[#93b4ff]' : 'bg-[#e43231]'
            }`}
          >
            <span className="font-['Inter'] font-semibold text-[0.75rem] text-[#f2f5ff] leading-[1.125rem] tracking-[-0.0015rem]">
              {type}
            </span>
          </div>
        </div>

        {/* Middle: Name, Status, Payment type */}
        <div className="border-b border-[#e0e1e1] pb-[0.5rem]">
          <p className="font-['Inter'] font-semibold text-[0.875rem] text-[#525252] leading-[1.375rem] tracking-[-0.00175rem]">
            {name}
          </p>
          <div className="flex items-center gap-[0.25rem]">
            <span className="font-['Inter'] font-medium text-[0.75rem] text-[#a7aaac] leading-[1.125rem] tracking-[-0.0015rem]">
              Alur:
            </span>
            <span className="font-['Inter'] font-medium italic text-[0.75rem] text-[#a7aaac] leading-[1.125rem] tracking-[-0.0015rem]">
              "{status}"
            </span>
            <span className="flex-1 font-['Inter'] font-medium text-[0.75rem] text-[#a7aaac] leading-[1.125rem] tracking-[-0.0015rem] text-right">
              {paymentType}
            </span>
          </div>
        </div>

        {/* Bottom: Action buttons */}
        <div className={`flex gap-[0.625rem] ${!showJrCare ? '' : ''}`}>
          <button
            onClick={onViewClick}
            className="flex-1 bg-[#0a416d] rounded-[0.5rem] px-[0.625rem] py-[0.375rem] flex items-center justify-center gap-[0.5rem] min-h-[1.875rem]"
          >
            <EyeIcon className="w-[1rem] h-[1rem] text-white" />
            <span className="font-['Inter'] font-semibold text-[0.75rem] text-[#f9f9f9] leading-[1.125rem] tracking-[-0.0015rem]">
              VIEW
            </span>
          </button>

          {showJrCare && (
            <button
              onClick={onJrCareClick}
              className="flex-1 bg-white border border-[#0880e7] rounded-[0.5rem] px-[0.625rem] py-[0.375rem] flex items-center justify-center gap-[0.5rem] min-h-[1.875rem]"
            >
              <HeartbeatIcon className="w-[1rem] h-[1rem] text-[#0a416d]" />
              <span className="font-['Inter'] font-semibold text-[0.75rem] text-[#0a416d] leading-[1.125rem] tracking-[-0.0015rem]">
                JR CARE
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
