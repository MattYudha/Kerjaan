import { useState } from 'react'
import { TbCalendarMonth, TbClock, TbEye, TbFileDots, TbFileDownload, TbPaperclip } from 'react-icons/tb'

import Button from '../../global/Button'
import Badge from '../../global/Badge'
import CideraDescriptionBadge from '../../global/CideraDescriptionBadge'
import CustomCheckbox from '../../global/CustomCheckbox'

export default function OtorisasiCaseCardRegister({
  noRegister,
  namaKorban,
  type = 'LL', 
  tindakLanjut = '-', 
  tglKejadian,
  tglTindakLanjut,
  statusProsesDesc,
  onProsesClick, 
  onViewClick,   
  onDokumenRegisterClick,

  // logic for showing the action button
  showProses = false
}) {
  const [checked, setChecked] = useState(false);
  const isLL = type === 'LL'
  
  // check if status is done to update the styling
  const isSelesai = statusProsesDesc?.toLowerCase() === 'selesai'

  return (
    <div className="bg-white rounded-[1rem] shadow-sm border-l-[6px] border-[#004c98] overflow-hidden p-4 flex flex-col gap-[0.575rem] relative hover:shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] transition-shadow">
      
      {/* top section with id and type badge */}
      <div className="flex justify-between items-center">
        <Badge className='font-medium'>
          {noRegister}
        </Badge>
        
        {/* background color depends on the type */}
        <CustomCheckbox onChange={(val) => setChecked(val)} checked={checked}/>
      </div>

      {/* name and follow-up type info */}
      <div className="flex flex-col gap-[0.25rem]">
        <h3 className="flex flex-row font-medium text-[1rem] text-[#525252] tracking-[-0.002rem] truncate gap-1.5">
          <CideraDescriptionBadge variant={isLL ? "info" : "danger"}>
            {type}
          </CideraDescriptionBadge>
          <div>{namaKorban}</div>
        </h3>
        
        <p className="italic font-medium text-[0.875rem] text-[#a7aaac]">
          Jenis TL: {tindakLanjut}
        </p>
      </div>

      {/* date details */}
      <div className="flex flex-col gap-[0.1rem]">
        {/* date of the occurrence */}
        <div className="flex items-center gap-[0.5rem]">
          <TbCalendarMonth className="w-[1rem] h-[1rem] text-[#a7aaac]" />
          <span className="font-medium text-[0.875rem] text-[#a7aaac] italic">
            Tanggal laka: {tglKejadian}
          </span>
        </div>

        {/* follow-up date */}
        <div className="flex items-center gap-[0.5rem]">
          <TbClock className="w-[1rem] h-[1rem] text-[#30b080]" />
          <span className="font-medium text-[0.875rem] text-[#a7aaac] italic">
            Tanggal TL: {tglTindakLanjut}
          </span>
        </div>
      </div>

      {/* status display at the bottom */}
      <Badge
        width="full"
        align="left"
        variant={isSelesai ? 'success' : 'info'}
      >
        <strong>{statusProsesDesc}</strong>
      </Badge>
      

      {/* visual separator */}
      <hr className="border-gray-200" />

      {/* button group for user interaction */}
      <div className="flex gap-[0.75rem]">
        
        {/* download button */}
        <Button onClick={onDokumenRegisterClick} variant="secondary" icon={showProses ? TbPaperclip : TbFileDownload} width="10rem"></Button>

        {/* main action button, view or process depending on the state */}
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
    </div>
  )
}