import { Accordion, AccordionTab } from 'primereact/accordion'
import { TabView, TabPanel } from 'primereact/tabview'
import { TbExternalLink, TbFileText } from 'react-icons/tb'

// import helpers
import { getIconForLabel, getColorClassForLabel, formatRupiah, stripHtml } from '../../../utils/helpers';

// --- sub-components ---

// simple wrapper for displaying data rows
// eslint-disable-next-line no-unused-vars
const InfoRow = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex items-start justify-between py-[0.5rem] border-b border-[#F4F4F4] last:border-0">
      <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
        <Icon className="w-[1rem] h-[1rem]" />
        <span className="text-[0.75rem]">{label}</span>
      </div>
      <span className="font-semibold text-[0.75rem] text-[#525252] text-right max-w-[60%]">
        {stripHtml(value)}
      </span>
    </div>
  )
}

// generic card for different fund types
// eslint-disable-next-line no-unused-vars
const FundCard = ({ type, amount, icon: Icon, colorClass }) => {
  const colors = {
    purple: {
      card: 'bg-[#f4ebfe] text-[#7a41ce] border-transparent',
      iconBox: 'bg-[#7a41ce]'
    },
    blue: {
      card: 'bg-[#f0f7ff] text-[#0880e7] border-transparent',
      iconBox: 'bg-[#0880e7]'
    },
    red: {
      card: 'bg-[#fef2f2] text-[#ef4444] border-transparent',
      iconBox: 'bg-[#ef4444]'
    },
    green: {
      card: 'bg-[#f2fbf5] text-[#81c2a0] border-transparent',
      iconBox: 'bg-[#81c2a0]'
    },
    yellow: {
      card: 'bg-[#fffbeb] text-[#d97706] border-transparent',
      iconBox: 'bg-[#d97706]'
    },
    mocca: {
      card: 'bg-[#fbf7f3] text-[#854d0e] border-transparent',
      iconBox: 'bg-[#854d0e]'
    }
  }

  const selectedColor = colors[colorClass] || colors.blue; // default blue

  return (
    <div className={`flex items-center justify-between p-[0.75rem] rounded-[0.4rem] border ${selectedColor.card} mb-[0.625rem] shadow-md`}>
      <div className="flex flex-col">
        <span className="text-[0.75rem] mb-[0.125rem]">{type}</span>
        <span className="font-bold text-[0.875rem]">{formatRupiah(amount)}</span>
      </div>
      
      <div className={`w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center shadow-sm ${selectedColor.iconBox}`}>
        <Icon className="w-[1.25rem] h-[1.25rem] text-white" />
      </div>
    </div>
  )
}

// card specifically for the accumulation tab
// eslint-disable-next-line no-unused-vars
const AccumulationCard = ({ title, akumulasi, amount, icon: Icon, active }) => {
  return (
    <div className="flex items-center justify-between p-[0.75rem] bg-white rounded-[0.75rem] border border-[#f4f6f8] shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-[0.625rem]">
      <div className="flex items-center gap-[0.75rem]">
        <div className={`w-[2.25rem] h-[2.25rem] rounded-[0.5rem] flex items-center justify-center ${active ? 'bg-[#f0f7ff]' : 'bg-[#f4f6f8]'}`}>
          <Icon className={`w-[1.25rem] h-[1.25rem] ${active ? 'text-[#0880e7]' : 'text-[#a7aaac]'}`} />
        </div>
        <div className="flex flex-col">
          <span className={`font-bold text-[0.75rem] ${active ? 'text-[#323638]' : 'text-[#525252]'}`}>{title}</span>
          <span className="text-[0.625rem] text-[#a7aaac]">Akumulasi: {akumulasi}</span>
        </div>
      </div>
      <span className={`font-bold text-[0.875rem] ${active ? 'text-[#004c98]' : 'text-[#525252]'}`}>
        {formatRupiah(amount)}
      </span>
    </div>
  )
}

// --- main component ---
export default function ApprovalRegisterSementaraCard({ 
  onOpenPengantarMAB, 
  idRegister, 
  dataResumeTL = [], 
  dataCurrentPayment = [], 
  dataResumeCrBayar = [], 
  dataAkumulasi = [] 
}) {  
  // custom header for the accordion component
  const accordionHeader = (
    <div className="flex items-center gap-[0.75rem]">
      <div className="bg-[#e1e9ff] rounded-[0.375rem] w-[1.75rem] h-[1.75rem] flex items-center justify-center">
        <TbFileText className="w-[1.5rem] h-[1.5rem] text-[#005dba]" />
      </div>
      <span className="font-bold text-[0.875rem] text-[#525252]">
        Register Sementara
      </span>
    </div>
  )

  return (
    <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] overflow-hidden">
      
      {/* using primereact accordion here */}
      <Accordion activeIndex={0} pt={{ root: { className: 'border-none' } }}>
        <AccordionTab 
          header={accordionHeader}
          pt={{
            root: { className: 'border-none' },
            header: { className: 'border-none' },
            // flex-row-reverse moves the chevron to the right side
            headerAction: { className: 'bg-white border-none px-[1.25rem] py-[1rem] flex flex-row-reverse justify-between w-full hover:bg-gray-50 focus:shadow-none transition-colors' },
            headerIcon: { className: 'w-[1.25rem] h-[1.25rem] text-[#525252] ml-0' }, 
            content: { className: 'px-[1.25rem] pb-[1.25rem] pt-0 border-none bg-white' }
          }}
        >
          
          {/* primereact tabview for the nested content */}
          <TabView 
            pt={{
              root: { className: 'w-full' },
              navContainer: { className: 'bg-[#f4f6f8] p-[0.25rem] rounded-[0.75rem] mb-[1.25rem] border-none' },
              nav: { className: 'flex border-none bg-transparent m-0 p-0 list-none' },
              panelContainer: { className: 'p-0 border-none bg-transparent' }
            }}
          >
            
            {/* tab 1: pengajuan details */}
            <TabPanel 
              header="Pengajuan"
              pt={{
                header: { className: 'flex-1' },
                // dynamic styles based on primereact state context
                headerAction: ({ context }) => ({
                  className: `w-full flex justify-center py-[0.5rem] rounded-[0.5rem] font-semibold text-[0.75rem] transition-all border-none focus:shadow-none m-0 ${
                    context.active ? 'bg-white text-[#004c98] shadow-sm' : 'bg-transparent text-[#8f9395] hover:text-[#525252]'
                  }`
                }),
                headerTitle: { className: 'leading-none' }
              }}
            >
              <div className="flex flex-col gap-[1rem] animate-splash-fade-in">
                {/* id register banner */}
                <div className="bg-[#004c98] p-[0.75rem] rounded-[0.5rem] flex flex-col gap-[0.125rem]">
                  <span className="text-[0.625rem] text-[#93b4ff]">ID Register</span>
                  <span className="font-bold text-[0.875rem] text-white">{idRegister}</span>
                </div>

                {/* resume tindak lanjut section */}
                <div className="flex flex-col">
                  {dataResumeTL.length > 0 ? (
                    dataResumeTL.map((item, index) => (
                      <InfoRow 
                        key={index} 
                        icon={getIconForLabel(item.label)} 
                        label={item.label} 
                        value={item.value}
                      />
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 italic py-2">Tidak ada data resume tindak lanjut</span>
                  )}
                </div>

                {/* button for the mab pengantar */}
                {onOpenPengantarMAB && 
                  <button 
                    onClick={onOpenPengantarMAB}
                    className="w-full bg-[#0a416d] text-white rounded-[0.5rem] py-[0.625rem] flex items-center justify-center gap-[0.5rem] font-bold text-[0.75rem] hover:bg-[#083558] transition-colors"
                  >
                    Pengantar MAB
                    <TbExternalLink className="w-[1rem] h-[1rem]" />
                  </button>
                }

                {/* current payment section */}
                <div className="flex flex-col mt-[0.25rem]">
                  {dataCurrentPayment.length > 0 ? (
                    dataCurrentPayment.map((item, index) => (
                      <FundCard 
                        key={index} 
                        icon={getIconForLabel(item.label)} 
                        type={item.label} 
                        amount={item.value}
                        colorClass={getColorClassForLabel(item.label)}
                      />
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 italic py-2">Tidak ada data current payment</span>
                  )}
                </div>

                {/* resume cara bayar section */}
                <div className="flex flex-col border-t border-[#f4f6f8] pt-[0.5rem]">
                  {dataResumeCrBayar.length > 0 ? (
                    dataResumeCrBayar.map((item, index) => (
                      <InfoRow 
                        key={index}
                        icon={getIconForLabel(item.label)}
                        label={item.label}
                        value={item.value}
                      />    
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 italic py-2">Tidak ada data resume cara bayar</span>
                  )}
                </div>
              </div>
            </TabPanel>

            {/* tab 2: accumulation data */}
            <TabPanel 
              header="Akumulasi"
              pt={{
                header: { className: 'flex-1' },
                headerAction: ({ context }) => ({
                  className: `w-full flex justify-center py-[0.5rem] rounded-[0.5rem] font-semibold text-[0.75rem] transition-all border-none focus:shadow-none m-0 ${
                    context.active ? 'bg-white text-[#004c98] shadow-sm' : 'bg-transparent text-[#8f9395] hover:text-[#525252]'
                  }`
                }),
                headerTitle: { className: 'leading-none' }
              }}
            >
              <div className="flex flex-col animate-splash-fade-in bg-[#f9fafb] p-[0.5rem] rounded-[0.75rem] -mx-[0.5rem]">
                {dataAkumulasi.length > 0 ? (
                  dataAkumulasi.map((item, index) => (
                      <AccumulationCard 
                        key={index}
                        title={item.label}
                        akumulasi={item.subValue}
                        amount={item.value}
                        icon={getIconForLabel(item.label)}
                        active={item.value !== 0 ? true : false}
                      />    
                    ))
                ):(
                  <span className="text-xs text-gray-400 italic py-2">Tidak ada data akumulasi</span>
                )}
              </div>
            </TabPanel>

          </TabView>
        </AccordionTab>
      </Accordion>

    </div>
  )
}