import { useEffect, useState } from 'react'

// import icons
import { TbShieldCheck } from 'react-icons/tb'

// import components
import CustomDropdown from '../../global/CustomDropdown'
import DatePickerModal from '../../global/DatePickerModal'

export default function ApprovalFormProcessRegister({ 
  onSubmit, 
  showProses = true, 
  initialData = null,
}) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)

  const [formData, setFormData] = useState({
    prosesPengajuan: '', 
    disposisi: ''
  })

  useEffect(() => {
    if (!showProses && initialData) {
      setFormData(initialData)
    } else {
      setFormData({
        prosesPengajuan: '', 
        disposisi: ''
      })
    }
  }, [showProses, initialData])

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(formData)
  }

  const PROSES_OPTIONS = [
    { value: 'Y', label: 'PROSES SELANJUTNYA' },
    { value: 'N', label: 'DITOLAK' }
  ]

  return (
    <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] overflow-hidden">
      <div className="p-[1.25rem] flex flex-col gap-[1rem]">
          
        <div className="border-l-[4px] border-[#eec572] bg-gradient-to-r from-[#fbf2e4] to-white px-[0.5rem] py-[0.125rem]">
            <span className="font-bold text-[0.875rem] text-[#525252] tracking-wide">
                APPROVAL
            </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[1rem]">
        
            <CustomDropdown 
              label="Proses Pengajuan"
              value={formData.prosesPengajuan} 
              options={PROSES_OPTIONS} 
              onChange={(value) => handleChange('prosesPengajuan', value)} 
              disabled={!showProses}
            />

            <div className="flex flex-col gap-[0.375rem]">
                <label className="font-medium text-[0.75rem] text-[#8f9395] leading-[1.25rem]">
                    Disposisi
                </label>
                <textarea
                  value={formData.disposisi}
                  onChange={(e) => handleChange('disposisi', e.target.value)}
                  placeholder={!showProses ? "" : "Masukkan catatan...."}
                  className={`w-full border rounded-[0.5rem] px-[0.75rem] py-[0.625rem] min-h-[5rem] font-semibold italic text-[0.75rem] resize-y outline-none transition-colors ${
                    !showProses 
                      ? '!bg-[#F4F4F4] !border-[#e0e1e1] !text-[#8F9395] !cursor-not-allowed !opacity-100' 
                      : 'bg-white border-[#e0e1e1] text-[#A7AAAC] placeholder:text-[#a7aaac] placeholder:font-normal hover:border-[#b0b4b8] focus:border-[#0880e7]'
                  }`}
                  disabled={!showProses}
                />
            </div>

            {showProses && (
              <button
                type="submit"
                className="w-full bg-[#0a416d] hover:bg-[#083558] rounded-[0.5rem] py-[0.75rem] flex items-center justify-center gap-[0.5rem] transition-colors mt-[0.5rem]"
              >
                <TbShieldCheck className="w-[1.25rem] h-[1.25rem] text-white" />
                <span className="font-bold text-[0.875rem] text-white tracking-wide">
                  SIMPAN
                </span>
              </button>
            )}
        </form>

      </div>

      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        selectedDate={formData.tanggal}
        onSelect={(date) => {
          handleChange('tanggal', date)
          setIsDatePickerOpen(false) 
        }}
      />
    </div>
  )
}