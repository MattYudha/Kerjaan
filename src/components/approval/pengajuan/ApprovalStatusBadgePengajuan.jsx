import { TbStack2 } from 'react-icons/tb'

export default function ApprovalStatusBadgePengajuan({ 
  statusProsesDesc = 'Proses Verifikasi JRCare',
  tindakLanjut = 'Pengajuan Selain Penerbitan Surat Jaminan',
}) {
  return (
    <div className="bg-[#004c98] rounded-[1rem] p-[1rem] flex items-center gap-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.1)]">
      
      {/* icon wrapper with a bit of transparency on the bg */}
      <div className="bg-white/10 rounded-[0.625rem] w-[3.5rem] h-[3.5rem] flex items-center justify-center shrink-0">
        <TbStack2 className="w-[2.5rem] h-[2.5rem] text-[#eec572]" />
      </div>

      {/* text area for the status and sub-status labels */}
      <div className="flex-1 flex flex-col justify-center">
        {/* small uppercase label for the section header */}
        <span className="font-bold text-[0.625rem] text-[#93b4ff] leading-[0.875rem] tracking-[0.125rem] mb-[0.25rem]">
          STATUS SAAT INI
        </span>
        
        {/* the actual status title */}
        <span className="font-bold text-[1rem] text-white leading-tight">
          {statusProsesDesc}
        </span>
        {tindakLanjut && (
          <span className="font-medium text-[0.775rem] text-white/90 mt-[0.25rem] leading-tight">
            {tindakLanjut}
          </span>
        )}
      </div>

    </div>
  )
}