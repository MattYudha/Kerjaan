import { TbClock, TbEye, TbFileDots } from "react-icons/tb"

import Badge from "../../global/Badge"
import Button from "../../global/Button"
import CideraDescriptionBadge from "../../global/CideraDescriptionBadge"
import BadgeStatus from "../../global/BadgeStatus"

export default function ApprovalCaseCardPengajuan({
  noBerkas = "2-010-00-02-00-11-2025",
  tglPengajuan = "20/01/25", 
  type = "LL",               
  namaKorban = "MUHAMMAD ABDUL HARIS", 
  namaPemohon = "ADIT",
  statusProsesDesc = "Proses Verifikasi JRCare (Proses Ulang)", 
  otorisasiDesc,               
  onProsesClick, 
  onViewClick,   
  statusProses = false
}) {
  const isLL = type === 'LL'
  const showProses = statusProses === 'BA' ? true : false

  return (
    // main container with blue left border accent
    <div className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 border-l-[6px] border-l-[#0d426b] p-3 font-sans relative">
      
      {/* top row for badges and date info */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          {/* unique register id badge */}
          <Badge variant="info" className="font-bold !text-[0.7rem]">
            {noBerkas}
          </Badge>

          {/* submission date display */}
          <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 shrink-0 gap-1.5">
            <i className="pi pi-calendar text-gray-400 text-xs"></i>
            <span className="text-gray-500 font-bold text-[12px]">{tglPengajuan}</span>
          </div>
        </div>

        {/* type code badge (e.g., ll or md) */}
        <CideraDescriptionBadge variant={isLL ? "info" : "danger"}>
          {type}
        </CideraDescriptionBadge>
      </div>

      {/* box for victim and applicant details */}
      <div className="bg-[#F2F5FF] border border-gray-100 rounded-xl p-2 mb-4">
        {/* victim's full name */}
        <div className="mb-2.5">
          <p className="text-gray-500 text-xs mb-0.5 font-medium">Nama Korban</p>
          <h3 className="text-[#525252] font-medium text-[17px] leading-tight text-wrap break-words">
            {namaKorban}
          </h3>
        </div>
        
        {/* inner divider */}
        <hr className="border-gray-200 my-1.5" />
        
        {/* applicant name */}
        <div>
          <p className="text-gray-500 text-xs mb-0.5 font-medium">Pemohon</p>
          <h3 className="text-[#4a4a4a] font-medium text-[17px] leading-tight">
            {namaPemohon}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {/* only show if there is a payment amount */}
        {otorisasiDesc &&
          <BadgeStatus
            variant="success"
            isGradient={false}
            icon={TbClock}
            label="Penyelesaian"
            value={otorisasiDesc}
          />
        }
        
        <BadgeStatus
          variant="info"
          isGradient={true}
          icon={TbClock}
          label="Status Proses"
          value={statusProsesDesc}
        />
      </div>

      {/* separator line */}
      <hr className="border-gray-200 my-4" />

      {/* action button to view full details */}
      <Button
        onClick={showProses ? onProsesClick : onViewClick}
        icon={showProses ? TbFileDots : TbEye}
        variant="primary"
        width="full"
      >
        {showProses ? (
          <> PROSES </>
        ) : (
          <> VIEW </>
        )}
      </Button>
    </div>
  )
}