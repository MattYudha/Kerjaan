import { TbEye, TbBuildingHospital, TbCircleCheck, TbFileDots, TbCalendarMonth } from 'react-icons/tb'

import Button from '../../global/Button'
import Badge from '../../global/Badge'

import { formatRupiah } from '../../../utils/helpers'

export default function ApprovalCaseCardGL({
  idJaminan = "0200-2026-000012-00",
  tglMasukRs = "14/01/2026",
  namaKorban = "MUHAMMAD ABDUL HARIS",
  kodeKantorJr = "0200001", //loket
  noSuratJaminan = "PL/R/0200/010/GL/2026",
  namaRs = "RSUD TANAH ABANG, JKT PUSAT",
  jmlDipakai = 10000000,
  jmlPengajuan = 21500000,
  flagBayar = "Jaminan Terbit",
  statusOto,
  onViewClick,
  onProsesClick,
}) {

  // calculate limit percentage
  const percentageNum = jmlPengajuan > 0 ? Math.round((jmlDipakai / jmlPengajuan) * 100) : 0
  const barWidth = percentageNum + "%"
  const showProses = statusOto?.startsWith('OTORIZE') ? true : false

  return (
    // main card with thick blue left border
    <div className="w-full bg-white rounded-[1rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 border-l-[6px] border-l-[#004c98] p-3 flex flex-col gap-4">
      
      {/* top badges: id & tglMasukRs */}
      <div className="flex items-center justify-between font-bold">
        <Badge> {idJaminan} </Badge>
        <Badge icon={TbCalendarMonth}> {tglMasukRs} </Badge>
      </div>

      {/* patient info */}
      <div className="flex flex-col gap-1.5 mt-1">
        <h3 className="text-[#525252] font-bold text-[18px] leading-tight uppercase tracking-wide">
          {namaKorban}
        </h3>
        
        {/* sub info row */}
        <div className="flex items-center gap-6 mt-1">
          <span className="text-[#a7aaac] text-[13px] font-light">
            <span className="font-bold">loket: </span>{kodeKantorJr}
          </span>
          <span className="text-[#a7aaac] text-[13px] font-light">
            <span className="font-bold">No Surat: </span>{noSuratJaminan}
          </span>
        </div>
      </div>

      {/* hospital highlight box */}
      <Badge
        variant="success"
        icon={TbBuildingHospital}
        size="md"
        width="full"
        align="left"
      >
        <div className="flex flex-wrap gap-x-1">
          <strong>Rumah Sakit:</strong> 
          <span>{namaRs}</span>
        </div>
      </Badge>

      {/* fund usage section */}
      <div className="flex flex-col gap-1.5 mt-2">
        <span className="text-[#004c98] text-[13px] font-medium">Penggunaan Dana</span>
        
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-[#004c98] font-bold text-[18px] tracking-tight">{formatRupiah(jmlDipakai)}/</span>
            <span className="text-[#a7aaac] text-[13px] font-medium">{formatRupiah(jmlPengajuan)}</span>
          </div>
          
          <div className="bg-[#f0f6ff] text-[#004c98] font-bold px-3 py-0.5 rounded-full text-[13px]">
            {percentageNum}%
          </div>
        </div>

        {/* progress bar */}
        <div className="w-full h-[8px] bg-[#f4f6f8] rounded-full overflow-hidden mt-1">
          <div 
            className="h-full bg-[#004c98] rounded-full transition-all duration-500 ease-out" 
            style={{ width: barWidth }}
          />
        </div>
      </div>

      {/* bottom actions - using items-stretch so children match each other's height */}
      <div className="flex items-stretch justify-between mt-3 gap-3">
        {/* status badge */}
        <Badge
          variant="success"
          icon={TbCircleCheck}
          size="md"
          width="full"
          align="left"
          className='!font-bold'
        >
          {flagBayar}
        </Badge>

        {/* button component */}
        <Button
          onClick={showProses ? onProsesClick : onViewClick}
          icon={showProses ? TbFileDots : TbEye}
          variant="primary"
          width="12rem"
        >
          {showProses ? (
            <> PROSES </>
          ) : (
            <> VIEW </>
          )}
        </Button>
      </div>

    </div>
  )
}