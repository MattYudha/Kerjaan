import { Accordion, AccordionTab } from 'primereact/accordion'
import { TabView, TabPanel } from 'primereact/tabview'
import { TbActivityHeartbeat, TbAmbulance, TbBandage, TbBuildingBank, TbBuildingHospital, TbCalendarPin, TbDisabled, TbExternalLink, TbFileInvoice, TbFileText, TbFirstAidKit, TbGrave, TbListNumbers, TbSquareRoundedPlus, TbUser, TbUsers } from 'react-icons/tb'

// --- sub-components ---

// simple wrapper for displaying data rows
// eslint-disable-next-line no-unused-vars
const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start justify-between py-[0.5rem] border-b border-[#f4f6f8] last:border-0">
    <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
      <Icon className="w-[1rem] h-[1rem]" />
      <span className="text-[0.75rem]">{label}</span>
    </div>
    <span className="font-semibold text-[0.75rem] text-[#525252] text-right max-w-[60%]">
      {value}
    </span>
  </div>
)

// generic card for different fund types
// eslint-disable-next-line no-unused-vars
const FundCard = ({ type, amount, icon: Icon, colorClass }) => {
  const colors = {
    purple: 'bg-[#f4ebfe] text-[#7a41ce] border-[#ead1fc]',
    blue: 'bg-[#f0f7ff] text-[#0880e7] border-[#cce5ff]',
    red: 'bg-[#fef2f2] text-[#ef4444] border-[#fee2e2]',
    green: 'bg-[#f2fbf5] text-[#81c2a0] border-[#dcefe5]'
  }
  return (
    <div className={`flex items-center justify-between p-[0.75rem] rounded-[0.75rem] border ${colors[colorClass]} mb-[0.625rem]`}>
      <div className="flex flex-col">
        <span className="text-[0.75rem] mb-[0.125rem]">{type}</span>
        <span className="font-bold text-[0.875rem]">{amount}</span>
      </div>
      <div className={`w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center bg-white shadow-sm`}>
        <Icon className="w-[1.25rem] h-[1.25rem]" />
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
        {amount}
      </span>
    </div>
  )
}

// --- main component ---
export default function ApprovalRegisterSementaraCard({ onOpenPengantarMAB }) {
  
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
                {/* primary id register banner */}
                <div className="bg-[#004c98] p-[0.75rem] rounded-[0.5rem] flex flex-col gap-[0.125rem]">
                  <span className="text-[0.625rem] text-[#93b4ff]">ID Register</span>
                  <span className="font-bold text-[0.875rem] text-white">0200-2025-000048.R6WBN</span>
                </div>

                {/* generic data list */}
                <div className="flex flex-col">
                  <InfoRow icon={TbFileInvoice} label="Jenis TL" value="Pengajuan selain penerbitan surat jaminan" />
                  <InfoRow icon={TbActivityHeartbeat} label="Cedera" value="LL" />
                  <InfoRow icon={TbUsers} label="Pemohon" value="Korban sendiri" />
                  <InfoRow icon={TbBuildingHospital} label="Ditangani RS" value="RS AL DR. Mintohardjo" />
                  <InfoRow icon={TbCalendarPin} label="Tgl Masuk RS" value="24/11/2025" />
                </div>

                 {/* button for the mab pengantar */}
                 <button 
                  onClick={onOpenPengantarMAB}
                  className="w-full bg-[#0a416d] text-white rounded-[0.5rem] py-[0.625rem] flex items-center justify-center gap-[0.5rem] font-bold text-[0.75rem] hover:bg-[#083558] transition-colors"
                  >
                  Pengantar MAB
                  <TbExternalLink className="w-[1rem] h-[1rem]" />
                </button>

                {/* specific fund type cards */}
                <div className="flex flex-col mt-[0.25rem]">
                  <FundCard type="Luka Luka" amount="Rp 50.000.000,-" icon={TbBandage} colorClass="green" />
                  <FundCard type="Meninggal" amount="Rp 50.000.000,-" icon={TbGrave} colorClass="purple" />
                  <FundCard type="Ambulance" amount="Rp 500.000,-" icon={TbAmbulance} colorClass="blue" />
                  <FundCard type="P3K" amount="Rp 1.000.000,-" icon={TbFirstAidKit} colorClass="red" />
                </div>

                {/* bank account details section */}
                <div className="flex flex-col border-t border-[#f4f6f8] pt-[0.5rem]">
                  <InfoRow icon={TbBuildingBank} label="Nama Bank" value="Absa Bank Limited" />
                  <InfoRow icon={TbListNumbers} label="No. Rekening" value="92103921321" />
                  <InfoRow icon={TbUser} label="Nama Pemilik" value="Muhammad Haris" />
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