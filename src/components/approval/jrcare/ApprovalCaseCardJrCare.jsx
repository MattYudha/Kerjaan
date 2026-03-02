import Badge from "../../global/Badge";
import Button from "../../global/Button";
import CideraDescriptionBadge from "../../global/CideraDescriptionBadge";

export default function ApprovalCaseCardJrCare({
  registerId = '0100-2025-001371',
  startDate = '20/01/25',
  endDate = '21/01/25',
  badgeCode = 'LL',
  name = 'MUHAMMAD ABDUL HARIS',
  lastAction = 'Pengajuan Selain Penerbitan Surat Jaminan',
  status = 'Proses Konfirmasi',
  onConfirm
}) {
  const isLL = badgeCode === 'LL'
  return (
    // main container with thick blue left border accent
    <div className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 border-l-[6px] border-l-[#0d426b] p-3 font-sans relative">
      
      {/* top row: badges and date info */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className='flex gap-2'>
            {/* unique register id badge */}
            <Badge size="sm">
              <strong>{registerId}</strong>
            </Badge>

            {/* date and time group */}
            <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 shrink-0">
              <div className="flex items-center gap-1.5">
                  <i className="pi pi-calendar text-gray-400 text-xs"></i>
                  <span className="text-gray-500 font-bold text-[11px]">{startDate}</span>
              </div>
              
              {/* small vertical divider between date and time */}
              <div className="w-[1px] h-3 bg-gray-300 mx-2"></div>
              
              <div className="flex items-center gap-1.5">
                  <i className="pi pi-clock text-[#28a745] text-xs"></i>
                  <span className="text-[#28a745] font-semibold text-xs tracking-wide">{endDate}</span>
              </div>
            </div>
        </div>

        {/* type code badge with shadow */}
        <CideraDescriptionBadge variant={isLL ? "info" : "danger"}>
          {badgeCode}
        </CideraDescriptionBadge>
      </div>

      {/* middle row: victim name and subtitle action */}
      <div className="mb-3 pl-2">
        <h2 className="text-[#5c5c5c] font-medium text-[17px] leading-tight tracking-wide">
          {name}
        </h2>
        <p className="text-[#a0a0a0] italic text-[13px] mt-0.5">
          <strong>TL Terakhir: </strong> {lastAction}
        </p>
      </div>

      {/* current status badge display */}
      <Badge
        size="md"
        width="full"
        align="left"
      >
        <strong>{status}</strong>
      </Badge>

      {/* visual separator */}
      <hr className="border-gray-200 my-4" />

      {/* primary action button */}
      <Button
       width="full"
       size="md"
       onClick={onConfirm}
      >
        KONFIRMASI
      </Button>
    </div>
  )
}