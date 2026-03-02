import { Calendar } from 'primereact/calendar'
import { TbX } from 'react-icons/tb'

export default function DatePickerModal({
  isOpen,
  onClose,
  onSelect,
  selectedDate,
  title = 'Pilih Tanggal'
}) {
  if (!isOpen) return null // don't render anything if the modal is closed

  const handleDateChange = (e) => {
    onSelect(e.value)
  }

  const handleToday = () => {
    const today = new Date()
    onSelect(today)
    onClose()
  }

  const handleClear = () => {
    onSelect(null)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* semi-transparent backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* modal main container */}
      <div className="relative bg-white rounded-[1rem] shadow-2xl w-full max-w-[22rem] overflow-hidden transform transition-all scale-100">
        
        {/* header with blue accent */}
        <div className="bg-[#004c98] px-4 py-3 flex items-center justify-between">
          <h3 className="font-bold text-[0.875rem] text-white tracking-wide">
            {title}
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <TbX className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* calendar body */}
        <div className="p-2">
          <Calendar
            value={selectedDate}
            onChange={handleDateChange}
            inline
            className="w-full"
            pt={{
              // custom styling via pass through to match the blue theme
              panel: { className: 'border-none shadow-none w-full' },
              header: { className: 'bg-white border-b border-gray-100 text-[#004c98]' },
              title: { className: 'text-[#004c98] font-bold' },
              tableHeader: { className: 'text-[#8f9395] font-medium text-xs' },
              dayLabel: { className: 'text-[#323638] font-medium hover:bg-[#e1e9ff] hover:text-[#004c98] w-8 h-8 rounded-full transition-colors' },
              day: { className: 'p-1' } 
            }}
          />
        </div>

        {/* action buttons footer */}
        <div className="p-4 border-t border-[#e0e1e1] flex gap-3 bg-[#f8f9fa]">
          <button
            onClick={handleToday}
            className="flex-1 py-2 bg-[#e1e9ff] hover:bg-[#d0e1ff] text-[#004c98] font-bold text-xs rounded-lg transition-colors"
          >
            HARI INI
          </button>
          <button
            onClick={handleClear}
            className="flex-1 py-2 border border-[#d9d9d9] hover:bg-gray-50 text-[#8f9395] font-bold text-xs rounded-lg transition-colors"
          >
            HAPUS
          </button>
        </div>

      </div>
    </div>
  )
}