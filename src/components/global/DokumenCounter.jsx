export default function DokumenCounter({ data = [] }) {
  // calculate required documents
  const requiredDocs = data.filter(item => item.isRequired)
  const totalRequired = requiredDocs.length
  
  // calculate how many required docs have a file uploaded
  const uploadedRequired = requiredDocs.filter(item => item.file !== null).length
  
  // calculate remaining and percentage
  const remainingRequired = totalRequired - uploadedRequired
  const rawPercentage = totalRequired === 0 ? 100 : (uploadedRequired / totalRequired) * 100
  
  // format percentage to 1 decimal place and use comma (e.g., 33.3 -> 33,3)
  const displayPercentage = parseFloat(rawPercentage.toFixed(1)).toString().replace('.', ',')

  return (
    // main card wrapper
    <div className="bg-white rounded-[1.25rem] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 w-full flex flex-col">
      
      {/* top warning banner (only shows if there are remaining docs) */}
      {remainingRequired > 0 && (
        <div className="bg-[#fdf9ef] border-l-[4px] border-[#d4b05a] px-4 py-3 rounded-r-[0.5rem] mb-6 flex items-center">
          <span className="text-[#8a681c] font-medium text-[15px]">
            {remainingRequired} Berkas Wajib Perlu diunggah
          </span>
        </div>
      )}

      {/* status label */}
      <span className="text-[12px] font-bold text-[#a7aaac] tracking-[0.1em] uppercase mb-1">
        Status Kelengkapan
      </span>

      {/* counter and percentage row */}
      <div className="flex items-end justify-between mb-3">
        
        {/* left side: numbers */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-[36px] font-black text-[#004c98] leading-none">
            {uploadedRequired}
          </span>
          <span className="text-[15px] font-bold text-[#8f9395]">
            dari {totalRequired} dokumen wajib
          </span>
        </div>

        {/* right side: percentage pill */}
        <div className="bg-[#f0f6ff] text-[#004c98] px-3.5 py-1.5 rounded-[0.6rem] flex items-center justify-center">
          <span className="font-bold text-[16px]">
            {displayPercentage}%
          </span>
        </div>
      </div>

      {/* progress bar */}
      <div className="w-full h-[10px] bg-[#f4f6f8] rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#004c98] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${rawPercentage}%` }}
        />
      </div>

    </div>
  )
}