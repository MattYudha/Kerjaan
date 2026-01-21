export default function InfoCard({
  icon: Icon,
  iconBgColor = 'bg-[#e1e9ff]',
  iconColor = 'text-[#006bd7]',
  title,
  fields = [] // Array of { label, value }
}) {
  return (
    <div className="bg-white rounded-[0.75rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.15)] overflow-hidden">
      <div className="px-[0.75rem] py-[0.625rem] flex flex-col gap-[0.625rem]">
        {/* Header */}
        <div className="flex items-center gap-[0.625rem] pb-[0.25rem] border-b border-[#e0e1e1]">
          <div className={`${iconBgColor} rounded-[0.25rem] w-[1.5rem] h-[1.5rem] flex items-center justify-center`}>
            <Icon className={`w-[1.25rem] h-[1.25rem] ${iconColor}`} />
          </div>
          <div className="flex-1 pb-[0.5rem]">
            <h3 className="font-['Inter'] font-semibold text-[1rem] text-[#004c98] leading-[1.5rem] tracking-[-0.002rem]">
              {title}
            </h3>
          </div>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-[0.5rem]">
          {fields.map((field, index) => (
            <div key={index} className="flex flex-col">
              <span className="font-['Inter'] font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[-0.00125rem]">
                {field.label}
              </span>
              <span className="font-['Inter'] font-bold text-[0.75rem] text-[#004c98] leading-[1.125rem] tracking-[-0.0015rem]">
                {field.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
