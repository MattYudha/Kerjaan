import { useState } from 'react'
import { ChevronDownIcon, CalendarIcon, ShieldCheckIcon } from './Icons'

// Dropdown options
const PROSES_OPTIONS = [
  { value: '', label: 'PROSES SELANJUTNYA' },
  { value: 'verifikasi', label: 'Verifikasi' },
  { value: 'otorisasi', label: 'Otorisasi' },
  { value: 'selesai', label: 'Selesai' }
]

const KESIMPULAN_OPTIONS = [
  { value: '', label: 'Pilih Kesimpulan' },
  { value: 'terjamin', label: 'TERJAMIN' },
  { value: 'tidak-terjamin', label: 'TIDAK TERJAMIN' }
]

const OTORISASI_OPTIONS = [
  { value: '', label: 'Pilih Otorisasi' },
  { value: 'dibayar', label: 'DIBAYAR' },
  { value: 'ditolak', label: 'DITOLAK' },
  { value: 'pending', label: 'PENDING' }
]

const JENIS_PEMBAYARAN_OPTIONS = [
  { value: '', label: 'Pilih Jenis' },
  { value: 'normal', label: 'NORMAL' },
  { value: 'cepat', label: 'CEPAT' }
]

function FormDropdown({ label, value, options, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options.find(opt => opt.value === value)
  const displayText = selectedOption?.label || placeholder

  return (
    <div className="flex flex-col gap-[0.375rem]">
      <label className="font-['Inter'] font-medium text-[0.5rem] text-[#8f9395] leading-[1.25rem] tracking-[-0.001rem]">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-[#f9f9f9] border border-[#e0e1e1] rounded-[0.5rem] px-[0.75rem] py-[0.5rem] h-[2.25rem] flex items-center justify-between"
        >
          <span className="font-['Inter'] font-semibold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[-0.00125rem]">
            {displayText}
          </span>
          <ChevronDownIcon className={`w-[1rem] h-[1rem] text-[#323638] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-[0.25rem] bg-white border border-[#d9d9d9] rounded-[0.5rem] shadow-lg z-50 overflow-hidden">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={`w-full px-[0.75rem] py-[0.5rem] text-left font-['Inter'] text-[0.625rem] text-[#323638] hover:bg-[#f2f5ff] ${
                  value === option.value ? 'bg-[#e1e9ff]' : ''
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function FormOtorisasi({ onSubmit }) {
  const [formData, setFormData] = useState({
    catatan: '',
    proses: '',
    kesimpulan: '',
    otorisasi: '',
    jenisPembayaran: '',
    tanggal: ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.(formData)
  }

  return (
    <div className="bg-white rounded-[0.75rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.15)] overflow-hidden">
      <div className="px-[0.75rem] py-[0.625rem] flex flex-col gap-[0.625rem]">
        {/* Header with yellow accent */}
        <div className="border-l-4 border-[#eec572] bg-gradient-to-r from-[#fbf2e4] to-white px-[0.5rem]">
          <span className="font-['Inter'] font-bold text-[0.75rem] text-[#525252] leading-[1.1875rem] tracking-[-0.0015rem]">
            FORM OTORISASI
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[0.625rem]">
          {/* Catatan Verifikator */}
          <div className="flex flex-col gap-[0.5rem]">
            <label className="font-['Inter'] font-bold text-[0.5rem] text-[#8f9395] tracking-[-0.001rem]">
              CATATAN VERIFIKATOR
            </label>
            <textarea
              value={formData.catatan}
              onChange={(e) => handleChange('catatan', e.target.value)}
              placeholder="Masukkan catatan...."
              className="bg-[#f9f9f9] border border-[#d9d9d9] rounded-[0.5rem] px-[1rem] py-[0.75rem] min-h-[5rem] font-['Inter'] font-semibold italic text-[0.625rem] text-[#1e1e1e] placeholder:text-[#a7aaac] resize-y"
            />
          </div>

          {/* Proses Pengajuan */}
          <FormDropdown
            label="PROSES PENGAJUAN"
            value={formData.proses}
            options={PROSES_OPTIONS}
            onChange={(value) => handleChange('proses', value)}
            placeholder="PROSES SELANJUTNYA"
          />

          {/* Kesimpulan */}
          <FormDropdown
            label="KESIMPULAN"
            value={formData.kesimpulan}
            options={KESIMPULAN_OPTIONS}
            onChange={(value) => handleChange('kesimpulan', value)}
            placeholder="TERJAMIN"
          />

          {/* Otorisasi */}
          <FormDropdown
            label="OTORISASI"
            value={formData.otorisasi}
            options={OTORISASI_OPTIONS}
            onChange={(value) => handleChange('otorisasi', value)}
            placeholder="DIBAYAR"
          />

          {/* Jenis Pembayaran */}
          <FormDropdown
            label="JENIS PEMBAYARAN"
            value={formData.jenisPembayaran}
            options={JENIS_PEMBAYARAN_OPTIONS}
            onChange={(value) => handleChange('jenisPembayaran', value)}
            placeholder="NORMAL"
          />

          {/* Tanggal Pengajuan */}
          <div className="flex flex-col gap-[0.375rem]">
            <label className="font-['Inter'] font-medium text-[0.5rem] text-[#8f9395] leading-[1.25rem] tracking-[-0.001rem]">
              TANGGAL PENGAJUAN
            </label>
            <div className="relative">
              <input
                type="date"
                value={formData.tanggal}
                onChange={(e) => handleChange('tanggal', e.target.value)}
                className="w-full bg-white/10 border border-[#a7aaac] rounded-[0.5rem] px-[0.75rem] py-[0.25rem] font-['Inter'] text-[0.625rem] text-[#004c98] leading-[0.75rem] tracking-[-0.00125rem] appearance-none"
              />
              <CalendarIcon className="absolute right-[0.75rem] top-1/2 -translate-y-1/2 w-[1rem] h-[1rem] text-[#004c98] pointer-events-none" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#0a416d] rounded-[0.5rem] px-[0.625rem] py-[0.375rem] min-h-[1.875rem] flex items-center justify-center gap-[0.5rem]"
          >
            <ShieldCheckIcon className="w-[1rem] h-[1rem] text-white" />
            <span className="font-['Inter'] font-bold text-[0.75rem] text-[#f9f9f9] leading-[1.125rem] tracking-[-0.0015rem]">
              SIMPAN
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}
