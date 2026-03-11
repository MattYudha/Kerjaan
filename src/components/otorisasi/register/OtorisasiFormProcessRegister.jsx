import { useEffect, useState } from 'react'
import { TbShieldCheck, TbCalendarEvent } from 'react-icons/tb'

import CustomDropdown from '../../global/CustomDropdown'
import DatePickerModal from '../../global/DatePickerModal'

// helper for indonesian format date
const formatTanggalIndo = (date) => {
    if (!date) return 'Pilih Tanggal'
    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date(date))
}

export default function OtorisasiFormProcessRegister({ onSubmit, showProses = true, initialData = null }) {
    const [formData, setFormData] = useState({
        prosesPengajuan: '', kembalikanKe: '', kesimpulan: '',
        otorisasi: '', jenisPembayaran: '', tanggal: null, disposisi: ''
    })

    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)

    useEffect(() => {
        if (!showProses && initialData) {
            setFormData(initialData)
        } else {
            setFormData({
                prosesPengajuan: '', kembalikanKe: '', kesimpulan: '',
                otorisasi: '', jenisPembayaran: '', tanggal: null, disposisi: ''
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
        { value: 'selanjutnya', label: 'PROSES SELANJUTNYA' },
        { value: 'ditolak', label: 'DITOLAK' }
    ]
    const KESIMPULAN_OPTIONS = [
        { value: 'terjamin', label: 'TERJAMIN' },
        { value: 'tidak-terjamin', label: 'TIDAK TERJAMIN' }
    ]
    const OTORISASI_OPTIONS = [
        { value: 'dibayar', label: 'DIBAYAR' },
        { value: 'ditolak', label: 'DITOLAK' },
        { value: 'dilimpahkan', label: 'DILIMPAHKAN' },
        { value: 'dilakukan-survei', label: 'DILAKUKAN SURVEI' },
        { value: 'deponir-or-unused', label: 'DEPONIR/UNUSED' },
    ]
    const JENIS_PEMBAYARAN_OPTIONS = [
        { value: 'normal', label: 'NORMAL' },
        { value: 'cepat', label: 'CEPAT' }
    ]
    const KEMBALIKAN_KE_OPTIONS = [
        { value: 'normal', label: 'JR-CARE (FORM K3)' },
        { value: 'cepat', label: 'FO/MS REGISTER' }
    ]

    return (
        <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="p-[1.25rem] flex flex-col gap-[1rem]">
                
                <div className="border-l-[4px] border-[#eec572] bg-gradient-to-r from-[#fbf2e4] to-white px-[0.5rem] py-[0.125rem]">
                    <span className="font-bold text-[0.875rem] text-[#525252] tracking-wide">
                        OTORISASI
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

                    {formData.prosesPengajuan === 'selanjutnya' && (
                        <div className="flex flex-col gap-[1rem]">
                            <CustomDropdown 
                                label="Kesimpulan"
                                value={formData.kesimpulan} 
                                options={KESIMPULAN_OPTIONS} 
                                onChange={(value) => handleChange('kesimpulan', value)} 
                                placeholder="TERJAMIN" 
                                disabled={!showProses} 
                            />

                            <CustomDropdown 
                                label="Otorisasi"
                                value={formData.otorisasi} 
                                options={OTORISASI_OPTIONS} 
                                onChange={(value) => handleChange('otorisasi', value)} 
                                placeholder="DIBAYAR" 
                                disabled={!showProses} 
                            />
                            
                            {(formData.otorisasi !== 'ditolak') && (
                                <CustomDropdown 
                                    label="Jenis Pembayaran"
                                    value={formData.jenisPembayaran} 
                                    options={JENIS_PEMBAYARAN_OPTIONS} 
                                    onChange={(value) => handleChange('jenisPembayaran', value)} 
                                    placeholder="NORMAL" 
                                    disabled={!showProses} 
                                />
                            )}

                            <div className="flex flex-col gap-[0.375rem]">
                                <label className="font-medium text-[0.75rem] text-[#8f9395] leading-[1.25rem]">Tanggal</label>
                                <button
                                    type="button"
                                    onClick={() => setIsDatePickerOpen(true)}
                                    disabled={!showProses}
                                    className={`w-full border rounded-[0.5rem] px-[0.75rem] py-[0.625rem] font-semibold text-[0.75rem] outline-none flex items-center justify-between transition-colors ${
                                        !showProses 
                                            ? '!bg-[#F4F4F4] !border-[#e0e1e1] !text-[#8F9395] !cursor-not-allowed !opacity-100' 
                                            : 'bg-white border-[#e0e1e1] text-[#A7AAAC] hover:border-[#b0b4b8] focus:border-[#0880e7]'
                                    }`}
                                >
                                    <span>{formatTanggalIndo(formData.tanggal)}</span>
                                    <TbCalendarEvent className={`w-[1.25rem] h-[1.25rem] ${!showProses ? 'text-[#8F9395]' : 'text-[#A7AAAC]'}`} />
                                </button>
                            </div>
                        </div>
                    )}

                    {formData.prosesPengajuan === 'ditolak' && (
                        <div className="flex flex-col gap-[1rem]">
                            <CustomDropdown 
                                label="Kembalikan ke"
                                value={formData.kembalikanKe} 
                                options={KEMBALIKAN_KE_OPTIONS} 
                                onChange={(value) => handleChange('kembalikanKe', value)} 
                                disabled={!showProses} 
                            />
                        </div>
                    )}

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