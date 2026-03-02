import { useState, useRef, useEffect } from 'react'
import { TbChevronDown } from 'react-icons/tb'

export default function StatusDropdown({
  value,
  options = [],
  placeholder = 'Select',
  onChange,
  variant = 'light' 
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // handle closing when clicking outside the component
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // find label for display, ignoring separators
  const selectedOption = options.find(opt => opt.value === value && !opt.isSeparator)
  const displayText = selectedOption?.label || placeholder

  const isDark = variant === 'dark'

  return (
    <div ref={dropdownRef} className="relative flex-1 h-full">
      {/* main trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-full rounded-[0.5rem] px-[0.75rem] py-[0.5rem] flex items-center gap-[0.5rem] transition-colors ${
          isDark
            ? 'bg-white/10 border-[0.0125rem] border-[#e0e1e1]'
            : 'bg-white border border-[#d9d9d9]'
        }`}
      >
        <span className={`flex-1 text-left text-[0.625rem] leading-[0.75rem] tracking-[-0.00125rem] truncate font-bold ${
          isDark ? 'text-[#bed0ff]' : 'text-[#323638]'
        }`}>
          {displayText}
        </span>
        <TbChevronDown className={`w-[1rem] h-[1rem] shrink-0 transition-transform ${
          isOpen ? 'rotate-180' : ''
        } ${isDark ? 'text-[#bed0ff]' : 'text-[#323638]'}`} />
      </button>

      {/* dropdown menu options */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-[0.25rem] rounded-[0.5rem] shadow-lg z-50 overflow-hidden bg-white border border-[#d9d9d9] max-h-[15rem] overflow-y-auto">
          {options.map((option, index) => {
            
            // logic to render divider if isSeparator is true
            if (option.isSeparator) {
              return (
                <div key={index} className="px-[0.75rem] py-[0.25rem]">
                  <div className="h-[1px] bg-[#e0e1e1]"></div>
                </div>
              )
            }

            return (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={`w-full px-[0.75rem] py-[0.5rem] text-left text-[0.625rem] leading-[0.75rem] tracking-[-0.00125rem] transition-colors text-[#323638] hover:bg-[#f4f6f8] ${
                  value === option.value ? 'bg-[#f4f6f8] font-bold text-[#004c98]' : ''
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}