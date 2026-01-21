import { useState } from 'react'
import { CloseIcon, ChevronDownIcon } from './Icons'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function DatePickerModal({
  isOpen,
  onClose,
  onSelect,
  selectedDate,
  title = 'Select Date'
}) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(selectedDate?.getFullYear() || today.getFullYear())
  const [viewMonth, setViewMonth] = useState(selectedDate?.getMonth() || today.getMonth())

  if (!isOpen) return null

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth)
  const days = []

  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear(viewYear - 1)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear(viewYear + 1)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  const handleDayClick = (day) => {
    if (day) {
      const newDate = new Date(viewYear, viewMonth, day)
      onSelect(newDate)
      onClose()
    }
  }

  const isSelected = (day) => {
    if (!selectedDate || !day) return false
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewMonth &&
      selectedDate.getFullYear() === viewYear
    )
  }

  const isToday = (day) => {
    if (!day) return false
    return (
      today.getDate() === day &&
      today.getMonth() === viewMonth &&
      today.getFullYear() === viewYear
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-[1rem] shadow-xl w-[20rem] mx-[1rem] overflow-hidden">
        {/* Header */}
        <div className="bg-[#004c98] px-[1rem] py-[0.75rem] flex items-center justify-between">
          <h3 className="font-['Inter'] font-bold text-[0.875rem] text-white">
            {title}
          </h3>
          <button onClick={onClose} className="p-[0.25rem]">
            <CloseIcon className="w-[1.25rem] h-[1.25rem] text-white" />
          </button>
        </div>

        {/* Month/Year navigation */}
        <div className="px-[1rem] py-[0.75rem] flex items-center justify-between border-b border-[#e0e1e1]">
          <button
            onClick={handlePrevMonth}
            className="p-[0.25rem] hover:bg-[#f2f5ff] rounded-lg"
          >
            <ChevronDownIcon className="w-[1.25rem] h-[1.25rem] text-[#004c98] rotate-90" />
          </button>
          <span className="font-['Inter'] font-semibold text-[0.875rem] text-[#323638]">
            {MONTHS[viewMonth]} {viewYear}
          </span>
          <button
            onClick={handleNextMonth}
            className="p-[0.25rem] hover:bg-[#f2f5ff] rounded-lg"
          >
            <ChevronDownIcon className="w-[1.25rem] h-[1.25rem] text-[#004c98] -rotate-90" />
          </button>
        </div>

        {/* Calendar grid */}
        <div className="p-[1rem]">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-[0.25rem] mb-[0.5rem]">
            {DAYS.map((day) => (
              <div
                key={day}
                className="h-[2rem] flex items-center justify-center font-['Inter'] font-semibold text-[0.625rem] text-[#8f9395]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-[0.25rem]">
            {days.map((day, index) => (
              <button
                key={index}
                onClick={() => handleDayClick(day)}
                disabled={!day}
                className={`h-[2rem] flex items-center justify-center font-['Inter'] text-[0.75rem] rounded-full transition-colors ${
                  !day
                    ? ''
                    : isSelected(day)
                    ? 'bg-[#004c98] text-white font-semibold'
                    : isToday(day)
                    ? 'bg-[#e1e9ff] text-[#004c98] font-semibold'
                    : 'text-[#323638] hover:bg-[#f2f5ff]'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="px-[1rem] pb-[1rem] flex gap-[0.5rem]">
          <button
            onClick={() => {
              onSelect(today)
              onClose()
            }}
            className="flex-1 py-[0.5rem] bg-[#e1e9ff] text-[#004c98] font-['Inter'] font-semibold text-[0.75rem] rounded-[0.5rem]"
          >
            Today
          </button>
          <button
            onClick={() => {
              onSelect(null)
              onClose()
            }}
            className="flex-1 py-[0.5rem] border border-[#d9d9d9] text-[#8f9395] font-['Inter'] font-semibold text-[0.75rem] rounded-[0.5rem]"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  )
}
