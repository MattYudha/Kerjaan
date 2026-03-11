import { Accordion, AccordionTab } from 'primereact/accordion'
import { TabView, TabPanel } from 'primereact/tabview'
import { TbFileText, TbWallet } from 'react-icons/tb'

// import helpers
import { getIconForLabel, getColorClassForLabel, stripHtml, formatRupiah } from '../../../utils/helpers';

// --- sub-components ---

// reusable row for details list
const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start justify-between py-[0.5rem] border-b border-[#F4F4F4] last:border-0">
    <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
      {/* Fallback ke div kosong kalau icon ngga ada biar ngga crash */}
      {Icon ? <Icon className="w-[1.125rem] h-[1.125rem] stroke-[1.5px]" /> : <div className="w-[1.125rem] h-[1.125rem]" />}
      <span className="text-[0.75rem] font-medium">{label}</span>
    </div>
    <span className="font-semibold text-[0.75rem] text-[#525252] text-right max-w-[60%]">
      {stripHtml(value)}
    </span>
  </div>
)

// specific styled green fund card for santunan
// const FundCardSantunan = ({ type, amount, icon: Icon }) => (
//   <div className="flex items-center justify-between p-[0.75rem] rounded-[0.75rem] border bg-[#f0f9f5] border-[#dcefe5] mb-[1rem] shadow-sm">
//     <div className="flex flex-col gap-0.5">
//       <span className="text-[0.75rem] text-[#2ba189]">{type}</span>
//       <span className="font-bold text-[0.875rem] text-[#2ba189]">{formatRupiah(amount)}</span>
//     </div>
//     <div className="w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center bg-[#67c3a9] shadow-sm">
//       {Icon ? <Icon className="w-[1.25rem] h-[1.25rem] text-white stroke-[2px]" /> : <TbWallet className="w-[1.25rem] h-[1.25rem] text-white stroke-[2px]" />}
//     </div>
//   </div>
// )

const FundCardSantunan = ({ type, amount, icon: Icon, colorClass }) => {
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
const AccumulationCard = ({ title, akumulasi, amount, icon: Icon, active }) => {
  return (
    <div className="flex items-center justify-between p-[0.75rem] bg-white rounded-[0.75rem] border border-[#f4f6f8] shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-[0.625rem]">
      <div className="flex items-center gap-[0.75rem]">
        <div className={`w-[2.25rem] h-[2.25rem] rounded-[0.5rem] flex items-center justify-center ${active ? 'bg-[#f0f7ff]' : 'bg-[#f4f6f8]'}`}>
          {Icon && <Icon className={`w-[1.25rem] h-[1.25rem] ${active ? 'text-[#0880e7]' : 'text-[#a7aaac]'}`} />}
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
export default function ApprovalSantunanCard({
  dataCurrentPayment = [], 
  dataResumeCrBayar = [], 
  dataAkumulasi = [] 
}) {

  // custom header for the accordion
  const accordionHeader = (
    <div className="flex items-center gap-[0.75rem]">
      <div className="bg-[#eef5fe] rounded-[0.5rem] w-[2rem] h-[2rem] flex items-center justify-center">
        <TbFileText className="w-[1.25rem] h-[1.25rem] text-[#004c98] stroke-[2px]" />
      </div>
      <span className="font-bold text-[0.875rem] text-[#525252]">
        Santunan
      </span>
    </div>
  )

  return (
    <div className="bg-white rounded-[1.25rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">
      
      <Accordion activeIndex={0} pt={{ root: { className: 'border-none' } }}>
        <AccordionTab 
          header={accordionHeader}
          pt={{
            root: { className: 'border-none' },
            header: { className: 'border-none' },
            headerAction: { className: 'bg-white border-none px-[1.25rem] py-[1.25rem] flex flex-row-reverse justify-between w-full hover:bg-gray-50 focus:shadow-none transition-colors' },
            headerIcon: { className: 'w-[1.25rem] h-[1.25rem] text-[#323638] ml-0 stroke-[2px]' }, 
            content: { className: 'px-[1.25rem] pb-[1.25rem] pt-0 border-none bg-white' }
          }}
        >
          
          <TabView 
            pt={{
              root: { className: 'w-full' },
              navContainer: { className: 'bg-[#f8f9fa] p-[0.35rem] rounded-[0.75rem] mb-[1.25rem] border-none' },
              nav: { className: 'flex border-none bg-transparent m-0 p-0 list-none gap-1' },
              panelContainer: { className: 'p-0 border-none bg-transparent' }
            }}
          >
            
            {/* tab 1: pengajuan */}
            <TabPanel 
              header="Pengajuan"
              pt={{
                header: { className: 'flex-1' },
                headerAction: ({ context }) => ({
                  className: `w-full flex justify-center py-[0.625rem] rounded-[0.5rem] font-semibold text-[0.75rem] transition-all border-none focus:shadow-none m-0 ${
                    context.active 
                      ? 'bg-white text-[#004c98] shadow-[0_1px_4px_rgba(0,0,0,0.05)]' 
                      : 'bg-transparent text-[#8f9395] hover:text-[#525252] hover:bg-black/5'
                  }`
                }),
                headerTitle: { className: 'leading-none' }
              }}
            >
              <div className="flex flex-col animate-splash-fade-in">
                
                {/* current payment section rendered as green fund card */}
                {dataCurrentPayment.length > 0 ? (
                  dataCurrentPayment.map((item, index) => (
                    <FundCardSantunan 
                      key={index} 
                      type={item.label} 
                      amount={item.value} 
                      icon={getIconForLabel(item.label)} 
                      colorClass={getColorClassForLabel(item.label)}
                    />
                  ))
                ) : (
                  <span className="text-xs text-gray-400 italic py-2">Tidak ada data pembayaran</span>
                )}

                {/* resume cara bayar list */}
                <div className="flex flex-col mt-[0.25rem]">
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
                    <span className="text-xs text-gray-400 italic py-2">Tidak ada data detail cara bayar</span>
                  )}
                </div>

              </div>
            </TabPanel>

            {/* tab 2: akumulasi */}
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
                      akumulasi={item.subvalue || 0} // Sesuaikan nama key subvalue dari parent
                      amount={item.value}
                      icon={getIconForLabel(item.label)}
                      active={item.value !== 0 ? true : false}
                    />    
                  ))
                ) : (
                  <span className="text-xs text-gray-400 italic py-2 text-center">Tidak ada data akumulasi</span>
                )}
              </div>
            </TabPanel>

          </TabView>
        </AccordionTab>
      </Accordion>

    </div>
  )
}