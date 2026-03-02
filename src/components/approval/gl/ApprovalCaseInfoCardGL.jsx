import { TbCalendarEvent } from 'react-icons/tb';

export default function ApprovalCaseInfoCardGL({
  loketKantor = 'LOKET CABANG DKI JAKARTA',
  asalBerkas = 'Diajukan Klaimen',
  noRegister = '0200-2026-000007',
  tglRegister = '14/01/2026',
  idJaminan = '0200-2026-000007-00',
  tglJaminan = '2026-01-14T20:28:02'
}) {
  return (
    // main card wrapper. added overflow-hidden and a thick blue bottom border to match the design.
    <div className="bg-white rounded-[1.25rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 border-b-[6px] border-b-[#004c98] overflow-hidden w-full flex flex-col">
      
      {/* internal padding wrapper */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* top section: office and origin info */}
        <div className="flex flex-col">
          <span className="text-[#a7aaac] text-[13px] mb-0.5">
            Loket Kantor
          </span>
          <h2 className="text-[#525252] font-bold text-[20px] tracking-wide uppercase">
            {loketKantor}
          </h2>
          <span className="text-[#a7aaac] text-[13px] mt-0.5">
            Asal Berkas: {asalBerkas}
          </span>
        </div>

        {/* bottom section: register and guarantee id */}
        <div className="flex flex-col gap-3.5 mt-2">
          
          {/* register number row */}
          <div className="flex justify-between items-center flex-wrap gap-2">
            <span className="text-[#323638] text-[14px] font-bold">
              No Register: {noRegister}
            </span>
            {/* date pill */}
            <div className="flex items-center gap-1.5 bg-[#f0f6ff] text-[#0066cc] px-2.5 py-1 rounded-lg border border-[#d6e8fa]">
              <TbCalendarEvent className="w-[15px] h-[15px] stroke-[2px]" />
              <span className="text-[13px] font-medium tracking-wide">
                {tglRegister}
              </span>
            </div>
          </div>

          {/* guarantee id row */}
          <div className="flex justify-between items-center flex-wrap gap-2">
            <span className="text-[#323638] text-[14px] font-bold">
              ID Jaminan: {idJaminan}
            </span>
            {/* datetime pill */}
            <div className="flex items-center gap-1.5 bg-[#f0f6ff] text-[#0066cc] px-2.5 py-1 rounded-lg border border-[#d6e8fa]">
              <TbCalendarEvent className="w-[15px] h-[15px] stroke-[2px]" />
              <span className="text-[13px] font-medium tracking-wide">
                {tglJaminan}
              </span>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}