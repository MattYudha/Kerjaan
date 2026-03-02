import { useState } from 'react'
import { TbShieldCheck, TbChevronDown, TbChevronRight } from 'react-icons/tb'

export default function ApprovalOtorisasiCard({
  // default props
  value,
  options = [
    { label: 'Otorisasi Disetujui', value: 'disetujui' },
    { label: 'Otorisasi Ditolak', value: 'ditolak' }
  ],
  onOtorisasiChange
}) {
  
  // state to handle the dropdown menu toggle
  const [isOpen, setIsOpen] = useState(true)

  // find the currently selected option object
  const selectedOption = options.find(opt => opt.value === value)

  const handleSelect = (selectedValue) => {
    if (onOtorisasiChange) onOtorisasiChange(selectedValue)
  }

  return (
    // main blue container
    <div className="bg-[#004c98] rounded-[1rem] p-3 w-full shadow-md flex flex-col transition-all">
      
      {/* trigger / header button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white rounded-[0.5rem] p-2 flex items-center justify-between cursor-pointer focus:outline-none transition-transform active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          {/* icon wrapper with light blue background */}
          <div className="bg-[#eef5fe] text-[#004c98] p-[0.35rem] rounded-md flex items-center justify-center">
            <TbShieldCheck className="w-[1.125rem] h-[1.125rem] stroke-[2px]" />
          </div>
          <span className="text-[#004c98] font-bold text-[14px] tracking-wide">
            {selectedOption?  selectedOption.label : 'Otorisasi'}
          </span>
        </div>
        
        {/* dynamic chevron icon */}
        {isOpen ? (
          <TbChevronDown className="w-5 h-5 text-[#004c98] mr-1" />
        ) : (
          <TbChevronRight className="w-5 h-5 text-[#004c98] mr-1" />
        )}
      </button>

      {/* dropdown options container */}
      <div 
        className={`flex flex-col gap-1 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[200px] mt-2 opacity-100' : 'max-h-0 mt-0 opacity-0'
        }`}
      >
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelect(opt.value)}
              className={`w-full text-left px-3 py-[0.625rem] rounded-[0.5rem] text-[13px] transition-colors focus:outline-none ${
                isSelected 
                  ? 'bg-white text-[#004c98] font-semibold' 
                  : 'text-[#8ab3db] hover:text-white hover:bg-white/10'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>

    </div>
  )
}