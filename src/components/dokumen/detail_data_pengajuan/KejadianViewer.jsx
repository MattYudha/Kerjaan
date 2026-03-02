import { TbFileDescription, TbShieldCheck } from 'react-icons/tb';

export default function KejadianViewer({
  noLp = 'LP/B/24/1/2025/LL',
  tglKejadian = '20 JANUARI 2025',
  wilayahHukum = 'SATLANTAS RES JAKARTA BARAT',
  tkp = 'JL. LETJEN S. PARMAN KAV 12, DEPAN GD. CITRA JAYA, GROGOL PETAMBURAN',
  statusKeterjaminan = '"Kejadian Laka Lantas telah diverifikasi dan dinyatakan TERJAMIN sesuai UU No. 34 Tahun 1964."'
}) {
  return (
    // main wrapper for the whole section
    <div className="flex flex-col gap-4 w-full animate-splash-fade-in">

      {/* top card: report info */}
      <div className="bg-white rounded-[1.25rem] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-50">
        
        {/* card header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-[#eff5ff] text-[#084D8B] p-[0.6rem] rounded-xl flex items-center justify-center">
            <TbFileDescription className="w-6 h-6 stroke-[2px]" />
          </div>
          <h2 className="text-[#084D8B] font-extrabold text-[15px] tracking-wide mt-0.5">
            INFORMASI LAPORAN
          </h2>
        </div>

        {/* details grid container */}
        <div className="flex flex-col gap-4">
          
          {/* top row: lp number and date (split left & right) */}
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">NO. LP</span>
              <span className="text-[#084D8B] text-[13px] font-bold">{noLp}</span>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">TGL KEJADIAN</span>
              <span className="text-[#084D8B] text-[13px] font-bold">{tglKejadian}</span>
            </div>
          </div>

          {/* middle row: jurisdiction area */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">WILAYAH HUKUM</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{wilayahHukum}</span>
          </div>

          {/* bottom row: location / tkp */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">TEMPAT KEJADIAN (TKP)</span>
            <span className="text-[#084D8B] text-[13px] font-bold leading-relaxed">
              {tkp}
            </span>
          </div>

        </div>
      </div>

      {/* bottom card: guarantee status */}
      <div className="bg-[#eef8f2] rounded-[1.25rem] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex gap-3.5 items-start">
        <TbShieldCheck className="w-6 h-6 text-[#297f48] shrink-0 mt-[2px] stroke-[2px]" />
        
        <div className="flex flex-col gap-1.5">
          <h3 className="text-[#297f48] font-extrabold text-[11px] tracking-[0.15em]">
            STATUS KETERJAMINAN
          </h3>
          <p className="text-[#297f48] font-bold italic text-[13px] leading-snug">
            {statusKeterjaminan}
          </p>
        </div>
      </div>

    </div>
  );
}