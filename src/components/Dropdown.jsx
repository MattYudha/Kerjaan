import { useState, useRef, useEffect } from 'react'
import { ChevronDownIcon } from './Icons'

export default function Dropdown({
  value,
  options = [],
  placeholder = 'Select',
  onChange,
  variant = 'light' // 'light' for white bg, 'dark' for transparent on blue
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selectedOption = options.find(opt => opt.value === value)
  const displayText = selectedOption?.label || placeholder

  const isDark = variant === 'dark'

  return (
    <div ref={dropdownRef} className="relative flex-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full rounded-[0.5rem] px-[0.75rem] py-[0.25rem] flex items-center gap-[0.5rem] transition-colors ${
          isDark
            ? 'bg-white/10 border-[0.0125rem] border-[#e0e1e1]'
            : 'bg-white border border-[#d9d9d9]'
        }`}
      >
        <span className={`flex-1 font-['Inter'] text-[0.625rem] leading-[0.75rem] tracking-[-0.00125rem] text-left truncate ${
          isDark ? 'text-[#bed0ff]' : 'text-[#323638]'
        }`}>
          {displayText}
        </span>
        <ChevronDownIcon className={`w-[1rem] h-[1rem] shrink-0 transition-transform ${
          isOpen ? 'rotate-180' : ''
        } ${isDark ? 'text-[#bed0ff]' : 'text-[#323638]'}`} />
      </button>

      {/* Dropdown menu - always white background */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-[0.25rem] rounded-[0.5rem] shadow-lg z-50 overflow-hidden bg-white border border-[#d9d9d9]">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
              className={`w-full px-[0.75rem] py-[0.5rem] text-left font-['Inter'] text-[0.625rem] leading-[0.75rem] tracking-[-0.00125rem] transition-colors text-[#323638] hover:bg-[#f2f5ff] ${
                value === option.value ? 'bg-[#e1e9ff]' : ''
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
