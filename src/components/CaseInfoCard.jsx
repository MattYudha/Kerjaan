export default function CaseInfoCard({
  registerId,
  date,
  registerType = 'Register Santunan',
  name,
  paymentType,
  caseType = 'LL' // LL or MD
}) {
  const isLL = caseType === 'LL'

  return (
    <div className="bg-white rounded-[0.75rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.15)] border-b-4 border-[#004c98] overflow-hidden">
      <div className="px-[0.75rem] py-[0.625rem] flex flex-col gap-[0.625rem]">
        {/* Top row: Register ID and Date */}
        <div className="flex items-center">
          <div className="flex-1 flex gap-[0.25rem] items-center">
            <div className="bg-[#e1e9ff] px-[0.5rem] py-[0.25rem] rounded-[0.5rem]">
              <span className="font-['Inter'] font-bold text-[0.625rem] text-[#005dba] leading-[0.75rem] tracking-[-0.00125rem]">
                {registerId}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-['Inter'] font-bold text-[0.5rem] text-[#a7aaac] leading-[0.75rem] tracking-[-0.001rem]">
              TGL LAKA
            </span>
            <span className="font-['Inter'] font-bold text-[0.625rem] text-[#084d8b] leading-[0.75rem] tracking-[-0.00125rem]">
              {date}
            </span>
          </div>
        </div>

        {/* Middle: Register type and Name */}
        <div className="border-b border-[#e0e1e1] pb-[0.5rem]">
          <span className="font-['Inter'] font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[-0.00125rem]">
            {registerType}
          </span>
          <p className="font-['Inter'] font-semibold text-[0.875rem] text-[#525252] leading-[1.375rem] tracking-[-0.00175rem]">
            {name}
          </p>
        </div>

        {/* Bottom: Tags */}
        <div className="flex items-center gap-[0.25rem]">
          <div className="bg-[#e1e9ff] px-[0.25rem] rounded-[0.5rem]">
            <span className="font-['Inter'] font-medium text-[0.75rem] text-[#005dba] leading-[1.125rem] tracking-[-0.0015rem]">
              {paymentType}
            </span>
          </div>
          <div className={`w-[1.75rem] h-[1.125rem] flex items-center justify-center rounded-[0.5rem] ${
            isLL ? 'bg-[#93b4ff]' : 'bg-[#e43231]'
          }`}>
            <span className="font-['Inter'] font-semibold text-[0.75rem] text-[#f2f5ff] leading-[1.125rem] tracking-[-0.0015rem]">
              {caseType}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
