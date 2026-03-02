import { Accordion, AccordionTab } from 'primereact/accordion'
import { TbSend, TbCalendarEvent, TbFileCertificate, TbUser, TbShield, TbFileDollar, TbWallet, TbMoneybag, TbFileDescription } from 'react-icons/tb'

// --- sub-components ---

// borderless row for general history details
const HistoryRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start justify-between py-[0.5rem]">
    <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
      <Icon className="w-[1.125rem] h-[1.125rem] stroke-[1.5px]" />
      <span className="text-[0.75rem] font-medium">{label}</span>
    </div>
    <span className="text-[0.75rem] font-semibold text-[#525252] text-right max-w-[60%]">
      {value}
    </span>
  </div>
)

// specialized green card for the saldo indicator
const SaldoCard = ({ label, amount, icon: Icon }) => (
  <div className="flex items-center justify-between p-[0.75rem] rounded-[0.75rem] border bg-[#f0f9f5] border-[#dcefe5] my-[0.25rem]">
    <div className="flex flex-col gap-0.5">
      <span className="text-[0.75rem] text-[#2ba189] font-medium">{label}</span>
      <span className="font-bold text-[0.875rem] text-[#2ba189]">{amount}</span>
    </div>
    {/* solid color icon block */}
    <div className="w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center bg-[#67c3a9] shadow-sm">
      <Icon className="w-[1.25rem] h-[1.25rem] text-white stroke-[2px]" />
    </div>
  </div>
)

// --- main component ---
export default function ApprovalHistoryJaminanCard({
  // default props matching the figma / design provided
  tglJaminan = '-',
  noSuratJaminan = '-',
  dijaminkanKe = '-',
  nominalJaminan = '-',
  jumlahDigunakan = '-',
  saldoAmount = 'Rp 650.000,-',
  saldoAwal = '-',
  statusJaminan = '-'
}) {
  
  // custom header for the accordion component with yellow theme
  const accordionHeader = (
    <div className="flex items-center gap-[0.75rem]">
      <div className="bg-[#fff8eb] rounded-[0.5rem] w-[2rem] h-[2rem] flex items-center justify-center border border-[#ffedd0]">
        <TbSend className="w-[1.125rem] h-[1.125rem] text-[#e5a022] stroke-[2px]" />
      </div>
      <span className="font-bold text-[0.875rem] text-[#525252]">
        History Jaminan
      </span>
    </div>
  )

  return (
    // main card wrapper
    <div className="bg-white rounded-[1.25rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">
      
      {/* primereact accordion implementation */}
      <Accordion activeIndex={0} pt={{ root: { className: 'border-none' } }}>
        <AccordionTab 
          header={accordionHeader}
          pt={{
            root: { className: 'border-none' },
            header: { className: 'border-none' },
            // flex-row-reverse moves the chevron to the right side
            headerAction: { className: 'bg-white border-none px-[1.25rem] py-[1.25rem] flex flex-row-reverse justify-between w-full hover:bg-gray-50 focus:shadow-none transition-colors' },
            headerIcon: { className: 'w-[1.25rem] h-[1.25rem] text-[#323638] ml-0 stroke-[2px]' }, 
            content: { className: 'px-[1.25rem] pb-[1.25rem] pt-0 border-none bg-white' }
          }}
        >
          
          <div className="flex flex-col animate-splash-fade-in gap-1">
            
            {/* upper info rows */}
            <HistoryRow icon={TbCalendarEvent} label="Tgl Jaminan" value={tglJaminan} />
            <HistoryRow icon={TbFileCertificate} label="No Surat Jaminan" value={noSuratJaminan} />
            <HistoryRow icon={TbUser} label="Dijaminkan ke" value={dijaminkanKe} />
            <HistoryRow icon={TbShield} label="Nominal Jaminan" value={nominalJaminan} />
            <HistoryRow icon={TbFileDollar} label="Jumlah digunakan" value={jumlahDigunakan} />
            
            {/* prominent green saldo card */}
            <SaldoCard label="Saldo" amount={saldoAmount} icon={TbWallet} />

            {/* lower info rows */}
            <HistoryRow icon={TbMoneybag} label="Saldo" value={saldoAwal} />
            <HistoryRow icon={TbFileDescription} label="Status Jaminan" value={statusJaminan} />
            
          </div>

        </AccordionTab>
      </Accordion>

    </div>
  )
}