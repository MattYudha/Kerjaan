import DetailHeader from '../components/DetailHeader'
import CaseInfoCard from '../components/CaseInfoCard'
import StatusBadge from '../components/StatusBadge'
import InfoCard from '../components/InfoCard'
import FormOtorisasi from '../components/FormOtorisasi'
import { MapPinIcon, UserIcon, HospitalIcon, FileIcon, HeartbeatIcon, ChevronDownIcon } from '../components/Icons'

export default function PanelOtorisasi({ caseData, onBack, onOpenDocument, onAccessJrCare }) {
  // Default case data for display
  const data = caseData || {
    registerId: '0100-2025-001372',
    date: '20/01/25',
    registerType: 'Register Santunan',
    name: 'MUHAMMAD ABDUL HARIS',
    paymentType: 'Reimbursement',
    caseType: 'LL',
    status: 'Sub Pre-Verifikasi Korban',
    kejadian: {
      noLp: 'LP/B/241/1/2025',
      wilayah: 'JAKARTA BARAT',
      tkp: 'JL. LETJEN S. PARMAN, PALMERAH'
    },
    korban: {
      nik: '3174092104950001',
      usia: '29 TAHUN',
      pekerjaan: 'KARYAWAN'
    },
    perawatan: {
      namaFaskes: 'RS SUMBER WARAS JAKARTA'
    }
  }

  const handleFormSubmit = (formData) => {
    console.log('Form submitted:', formData)
    // TODO: Submit form data to API
  }

  return (
    <div className="min-h-screen bg-[#f2f5ff]">
      {/* Header */}
      <DetailHeader title="PANEL OTORISASI" onBack={onBack} />

      {/* Content */}
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* Case Info Card */}
        <CaseInfoCard
          registerId={data.registerId}
          date={data.date}
          registerType={data.registerType}
          name={data.name}
          paymentType={data.paymentType}
          caseType={data.caseType}
        />

        {/* Status Badge */}
        <StatusBadge status={data.status} />

        {/* Section Label: INFORMASI DETAIL */}
        <div className="flex justify-center">
          <span className="font-['Inter'] font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[0.125rem]">
            INFORMASI DETAIL
          </span>
        </div>

        {/* DATA KEJADIAN */}
        <InfoCard
          icon={MapPinIcon}
          iconBgColor="bg-[#fbdada]"
          iconColor="text-[#c91e1d]"
          title="DATA KEJADIAN"
          fields={[
            { label: 'NO. LP', value: data.kejadian.noLp },
            { label: 'WILAYAH', value: data.kejadian.wilayah },
            { label: 'TKP', value: data.kejadian.tkp }
          ]}
        />

        {/* DATA KORBAN */}
        <InfoCard
          icon={UserIcon}
          iconBgColor="bg-[#e5f1eb]"
          iconColor="text-[#2b9d72]"
          title="DATA KORBAN"
          fields={[
            { label: 'NIK', value: data.korban.nik },
            { label: 'USIA', value: data.korban.usia },
            { label: 'PEKERJAAN', value: data.korban.pekerjaan }
          ]}
        />

        {/* DATA PERAWATAN */}
        <InfoCard
          icon={HospitalIcon}
          iconBgColor="bg-[#e1e9ff]"
          iconColor="text-[#006bd7]"
          title="DATA PERAWATAN"
          fields={[
            { label: 'NAMA FASKES', value: data.perawatan.namaFaskes }
          ]}
        />

        {/* Section Label: AKSI DOKUMEN */}
        <div className="flex justify-center">
          <span className="font-['Inter'] font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[0.125rem]">
            AKSI DOKUMEN
          </span>
        </div>

        {/* BUKA DATA DOKUMEN Button */}
        <button
          onClick={onOpenDocument}
          className="w-full bg-white border border-[#e0e1e1] rounded-[1rem] px-[1.25rem] py-[1rem] flex items-center gap-[0.5rem]"
        >
          <div className="bg-[#e1e9ff] rounded-[0.25rem] w-[1.25rem] h-[1.25rem] flex items-center justify-center">
            <FileIcon className="w-[0.875rem] h-[0.875rem] text-[#004c98]" />
          </div>
          <div className="flex-1 flex flex-col items-start">
            <span className="font-['Inter'] font-semibold text-[1rem] text-[#004c98] leading-[1.5rem] tracking-[-0.002rem]">
              BUKA DATA DOKUMEN
            </span>
            <span className="font-['Inter'] font-bold text-[0.5rem] text-[#a7aaac] tracking-[-0.001rem]">
              LIHAT BERKAS PENDUKUNG
            </span>
          </div>
          <ChevronDownIcon className="w-[1.25rem] h-[1.25rem] text-[#72787b]" />
        </button>

        {/* AKSES JR CARE Button */}
        <button
          onClick={onAccessJrCare}
          className="w-full bg-white border border-[#0880e7] rounded-[0.5rem] px-[0.625rem] py-[0.375rem] min-h-[1.875rem] flex items-center justify-center gap-[0.5rem]"
        >
          <HeartbeatIcon className="w-[1rem] h-[1rem] text-[#0a416d]" />
          <span className="font-['Inter'] font-semibold text-[0.75rem] text-[#0a416d] leading-[1.125rem] tracking-[-0.0015rem]">
            AKSES JR CARE
          </span>
        </button>

        {/* Form Otorisasi */}
        <FormOtorisasi onSubmit={handleFormSubmit} />
      </div>
    </div>
  )
}
