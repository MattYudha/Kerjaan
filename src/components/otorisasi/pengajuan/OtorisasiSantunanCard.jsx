import { Accordion, AccordionTab } from 'primereact/accordion'
import { TabView, TabPanel } from 'primereact/tabview'
import { TbFileText, TbWallet, TbBuildingBank, TbListNumbers, TbUser, TbThumbUp, TbStack2, TbFileInvoice, TbBandage, TbDisabled, TbGrave, TbAmbulance, TbSquareRoundedPlus } from 'react-icons/tb'

// --- sub-components ---

// reusable row for details list
const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start justify-between py-[0.5rem]">
    <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
      <Icon className="w-[1.125rem] h-[1.125rem] stroke-[1.5px]" />
      <span className="text-[0.75rem] font-medium">{label}</span>
    </div>
    <span className="font-semibold text-[0.75rem] text-[#525252] text-right max-w-[60%]">
      {value}
    </span>
  </div>
)

// specific styled green fund card for santunan
const FundCardSantunan = ({ type, amount, icon: Icon }) => (
  <div className="flex items-center justify-between p-[0.75rem] rounded-[0.75rem] border bg-[#f0f9f5] border-[#dcefe5] mb-[1rem]">
    <div className="flex flex-col gap-0.5">
      <span className="text-[0.75rem] text-[#2ba189]">{type}</span>
      <span className="font-bold text-[0.875rem] text-[#2ba189]">{amount}</span>
    </div>
    {/* solid color icon block */}
    <div className="w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center bg-[#67c3a9] shadow-sm">
      <Icon className="w-[1.25rem] h-[1.25rem] text-white stroke-[2px]" />
    </div>
  </div>
)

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
        {amount}
      </span>
    </div>
  )
}

// --- main component ---
export default function OtorisasiSantunanCard({
  // default props matching the provided design
  fundType = 'Luka-luka',
  fundAmount = 'Rp 1.100.000,-',
  namaBank = 'BDP JAWA TIMUR',
  noRekening = '12345678',
  namaPemilik = 'Muhammad Abdul',
  rekomendasi = 'DIBAYAR',
  otorisasi = 'DIBAYAR'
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
    // main card wrapper
    <div className="bg-white rounded-[1.25rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">
      
      <Accordion activeIndex={0} pt={{ root: { className: 'border-none' } }}>
        <AccordionTab 
          header={accordionHeader}
          pt={{
            root: { className: 'border-none' },
            header: { className: 'border-none' },
            // move chevron to the right side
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
                
                {/* highlight fund card */}
                <FundCardSantunan 
                  type={fundType} 
                  amount={fundAmount} 
                  icon={TbWallet} 
                />

                {/* general details list */}
                <div className="flex flex-col gap-1">
                  <InfoRow icon={TbBuildingBank} label="Nama Bank" value={namaBank} />
                  <InfoRow icon={TbListNumbers} label="No. Rekening" value={noRekening} />
                  <InfoRow icon={TbUser} label="Nama Pemilik" value={namaPemilik} />
                  <InfoRow icon={TbThumbUp} label="Rekomendasi" value={rekomendasi} />
                  <InfoRow icon={TbStack2} label="Otorisasi" value={otorisasi} />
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
                <AccumulationCard title="Meninggal" akumulasi={0} amount="Rp 0" icon={TbFileInvoice} active={false} />
                <AccumulationCard title="Luka-luka" akumulasi={1} amount="Rp 650.000" icon={TbBandage} active={true} />
                <AccumulationCard title="Cacat tetap" akumulasi={0} amount="Rp 0" icon={TbDisabled} active={false} />
                <AccumulationCard title="Penguburan" akumulasi={0} amount="Rp 0" icon={TbGrave} active={false} />
                <AccumulationCard title="Ambulance" akumulasi={0} amount="Rp 0" icon={TbAmbulance} active={false} />
                <AccumulationCard title="P3K" akumulasi={0} amount="Rp 0" icon={TbSquareRoundedPlus} active={false} />
              </div>
            </TabPanel>

          </TabView>
        </AccordionTab>
      </Accordion>

    </div>
  )
}