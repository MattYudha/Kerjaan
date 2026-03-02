import { Accordion, AccordionTab } from 'primereact/accordion'
import { TbFiles } from 'react-icons/tb'

export default function AksiDokumenCard({ 
  onDataDetailPengajuanClick, 
  onDataDokumenClick 
}) {
  
  // custom header for the accordion, combining icon and titles
  const headerTemplate = (
    <div className="flex items-center gap-[0.875rem]">
      {/* icon wrapper */}
      <div className="bg-[#e1e9ff] rounded-[0.5rem] w-[2.25rem] h-[2.25rem] flex items-center justify-center shrink-0">
        <TbFiles className="w-[1.5rem] h-[1.5rem] text-[#005dba]" />
      </div>

      {/* title and subtitle labels */}
      <div className="flex flex-col items-start">
        <span className="font-bold text-[1rem] text-[#005dba] leading-tight">
          BUKA DATA DOKUMEN
        </span>
        <span className="font-bold text-[0.625rem] text-[#a7aaac] mt-[0.125rem]">
          LIHAT BERKAS PENDUKUNG
        </span>
      </div>
    </div>
  )

  return (
    <div className="flex flex-col gap-[0.75rem]">
      
      {/* small section label at the top */}
      <div className="flex justify-center">
        <span className="font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[0.125rem] uppercase">
          Aksi Dokumen
        </span>
      </div>

      {/* main card container using primereact accordion */}
      <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] overflow-hidden">
        
        <Accordion 
          activeIndex={0} // starts with the first tab open
          pt={{ root: { className: 'border-none' } }}
        >
          <AccordionTab 
            header={headerTemplate}
            pt={{
              root: { className: 'border-none' },
              header: { className: 'border-none' },
              // flex-row-reverse is used here to push the chevron icon to the right side
              headerAction: { 
                className: 'bg-white border-none px-[1.25rem] py-[1rem] flex flex-row-reverse justify-between w-full hover:bg-gray-50 focus:shadow-none transition-colors m-0' 
              },
              headerIcon: { className: 'w-[1.25rem] h-[1.25rem] text-[#525252] ml-0' }, 
              content: { className: 'px-[1.25rem] pb-[1.25rem] pt-0 border-none bg-white' }
            }}
          >
            {/* list of clickable menu items inside the accordion body */}
            <div className="flex flex-col gap-[0.25rem] animate-splash-fade-in">
              
              {/* menu item 1: shows as active with a light gray background */}
              <button
                onClick={onDataDetailPengajuanClick}
                className="w-full text-left px-[1rem] py-[0.5rem] rounded-[0.5rem] bg-white hover:bg-[#f4f6f8] transition-colors"
              >
                <span className="font-bold text-[0.875rem] text-[#72787B]">
                  DATA DETAIL PENGAJUAN
                </span>
              </button>

              {/* menu item 2: shows as normal with a white background */}
              <button
                onClick={onDataDokumenClick}
                className="w-full text-left px-[1rem] py-[0.5rem] rounded-[0.5rem] bg-white hover:bg-[#f4f6f8] transition-colors"
              >
                <span className="font-bold text-[0.875rem] text-[#72787B]">
                  DATA DOKUMEN
                </span>
              </button>
              
            </div>
          </AccordionTab>
        </Accordion>

      </div>
    </div>
  )
}