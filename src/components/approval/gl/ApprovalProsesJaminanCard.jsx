import { Accordion, AccordionTab } from 'primereact/accordion'
import { TabView, TabPanel } from 'primereact/tabview'
import { TbFileText, TbActivityHeartbeat, TbUsers, TbBuildingHospital, TbCalendarEvent, TbStack2, TbAmbulance, TbFirstAidKit, TbBuildingBank, TbListNumbers, TbUser, TbPill, TbDeviceDesktop, TbUserCog, TbHome, TbBandage, TbUserCircle, TbCalendarPin, TbIdBadge, TbCategory, TbFileTime } from 'react-icons/tb'

// --- sub-components ---

// borderless row for general info details
const InfoRow = ({ icon: Icon, label, value, isBoldValue = false }) => (
  <div className="flex items-start justify-between py-[0.375rem] border-b border-[#f4f6f8] last:border-0">
    <div className="flex items-center gap-[0.5rem] text-[#a7aaac]">
      <Icon className="w-[1.125rem] h-[1.125rem] stroke-[1.5px]" />
      <span className="text-[0.75rem]">{label}</span>
    </div>
    <span className={`text-[0.75rem] text-[#525252] text-right max-w-[60%] ${isBoldValue ? 'font-bold' : 'font-semibold'}`}>
      {value}
    </span>
  </div>
)

// specialized fund card with solid colored icon background matching the new design
const JaminanFundCard = ({ type, amount, icon: Icon, colorClass }) => {
  // mapped styles for specific themes
  const theme = {
    green: { bg: 'bg-[#f0f9f5]', text: 'text-[#2ba189]', border: 'border-[#dcefe5]', iconBg: 'bg-[#67c3a9]' },
    blue: { bg: 'bg-[#f0f6ff]', text: 'text-[#0066cc]', border: 'border-[#cce5ff]', iconBg: 'bg-[#0078f0]' },
    red: { bg: 'bg-[#fff2f2]', text: 'text-[#f06a6a]', border: 'border-[#fee2e2]', iconBg: 'bg-[#f58484]' }
  }

  const currentTheme = theme[colorClass]

  return (
    <div className={`flex items-center justify-between p-[0.75rem] rounded-[0.75rem] border ${currentTheme.bg} ${currentTheme.border} mb-[0.625rem]`}>
      <div className="flex flex-col gap-0.5">
        <span className={`text-[0.75rem] ${currentTheme.text}`}>{type}</span>
        <span className={`font-bold text-[0.875rem] ${currentTheme.text}`}>{amount}</span>
      </div>
      {/* solid color icon block */}
      <div className={`w-[2rem] h-[2rem] rounded-[0.5rem] flex items-center justify-center ${currentTheme.iconBg} shadow-sm`}>
        <Icon className="w-[1.25rem] h-[1.25rem] text-white" />
      </div>
    </div>
  )
}

// borderless row specifically for the cost/accumulation breakdown at the bottom
const CostRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center justify-between py-[0.35rem] border-b border-[#f4f6f8] last:border-0">
    <div className="flex items-center gap-[0.5rem] text-[#b0b4b8]">
      <Icon className="w-[1rem] h-[1rem] stroke-[1.5px]" />
      <span className="text-[0.75rem] font-medium">{label}</span>
    </div>
    <span className="font-semibold text-[0.75rem] text-[#525252]">
      {value}
    </span>
  </div>
)

// --- main component ---
export default function ApprovalProsesJaminanCard({
  // default props matching the provided figma/design
  statusGl = 'Sudah ditagihkan',
  otorisasiGl = 'TERBIT GL - OTORISASI',
  dijaminkanKe = 'RS HUSADA',
  tglMasukRs = '14/01/2026',
  tglKeluarRs = '16/01/2026',
  sepBpjs = '-',
  verifikator = 'JRCare',
  
  // funds
  danaLukaLuka = 'Rp 650.000,-',
  danaAmbulance = 'Rp 500.000,-',
  danaP3k = 'Rp 1.000.000,-',
  
  // cost breakdown
  rincianBiaya = {
    hasilVerifikasi: 0,
    pengajuan: 0,
    biayaDokter: 0,
    biayaObat: 0,
    biayaAlkes: 0,
    biayaAdmin: 0,
    biayaKamar: 0,
    p3k: 0,
    ambulance: 0
  },

  // tab - 2 data
  // victim information tab props
  jaminanKorban = '34/64 K.B. SIPIL',
  namaKorban = 'KORBAN LL',
  cederaKorban = 'Luka-luka',
  statusKorban = 'Penumpang',
  alamatKorban = 'alamat',
  jnsIdKorban = 'DLL',
  identitasKorban = '128739127391287',
  
  // incident details tab props
  noTelpKorban = '091283091280391',
  tglKejadianKorban = '14/01/2026 01:00',
  kasusLaka = 'Tabrakan depandepan',
  lokasiKejadian = 'Kec. Johar Baru',
  noLaporan = 'laporan140126',
  deskripsiKejadian = 'uraian'
}) {
  
  // custom header for the accordion component
  const accordionHeader = (
    <div className="flex items-center gap-[0.75rem]">
      <div className="bg-[#eef5fe] rounded-[0.5rem] w-[2rem] h-[2rem] flex items-center justify-center">
        <TbFileText className="w-[1.25rem] h-[1.25rem] text-[#004c98]" />
      </div>
      <span className="font-bold text-[0.875rem] text-[#525252]">
        Proses Jaminan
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
          
          {/* primereact tabview for nested tabs (Informasi GL & Informasi Korban) */}
          <TabView 
            pt={{
              root: { className: 'w-full' },
              navContainer: { className: 'bg-[#f8f9fa] p-[0.35rem] rounded-[0.75rem] mb-[1.25rem] border-none' },
              nav: { className: 'flex border-none bg-transparent m-0 p-0 list-none gap-1' },
              panelContainer: { className: 'p-0 border-none bg-transparent' }
            }}
          >
            
            {/* tab 1: informasi gl */}
            <TabPanel 
              header="Informasi GL"
              pt={{
                header: { className: 'flex-1' },
                // dynamic pill style based on active state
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
                
                {/* section 1: top details list */}
                <div className="flex flex-col gap-1">
                  <InfoRow icon={TbFileText} label="Status GL" value={statusGl} />
                  <InfoRow icon={TbActivityHeartbeat} label="Otorisasi GL" value={otorisasiGl} isBoldValue={true} />
                  <InfoRow icon={TbUsers} label="Dijaminkan ke" value={dijaminkanKe} />
                  <InfoRow icon={TbBuildingHospital} label="Tgl Masuk RS" value={tglMasukRs} />
                  <InfoRow icon={TbCalendarEvent} label="Tgl Keluar RS" value={tglKeluarRs} />
                  <InfoRow icon={TbStack2} label="SEP BPJS" value={sepBpjs} />
                  <InfoRow icon={TbStack2} label="Verifikator" value={verifikator} />
                </div>

                {/* dashed separator line */}
                <div className="w-full border-t-[1.5px] border-dashed border-[#e0e1e1] my-[1rem]"></div>

                {/* section 2: fund cards (green, blue, red) */}
                <div className="flex flex-col">
                  <JaminanFundCard type="Luka-luka" amount={danaLukaLuka} icon={TbBandage} colorClass="green" />
                  <JaminanFundCard type="Ambulance" amount={danaAmbulance} icon={TbAmbulance} colorClass="blue" />
                  <JaminanFundCard type="P3K" amount={danaP3k} icon={TbFirstAidKit} colorClass="red" />
                </div>

                {/* section 3: cost breakdown list */}
                <div className="flex flex-col mt-[0.5rem] gap-0.5">
                  <CostRow icon={TbBuildingBank} label="Hasil Verifikasi" value={rincianBiaya.hasilVerifikasi} />
                  <CostRow icon={TbListNumbers} label="Pengajuan" value={rincianBiaya.pengajuan} />
                  <CostRow icon={TbUser} label="Biaya Dokter" value={rincianBiaya.biayaDokter} />
                  <CostRow icon={TbPill} label="Biaya Obat" value={rincianBiaya.biayaObat} />
                  <CostRow icon={TbDeviceDesktop} label="Biaya Alkes" value={rincianBiaya.biayaAlkes} />
                  <CostRow icon={TbUserCog} label="Biaya Admin" value={rincianBiaya.biayaAdmin} />
                  <CostRow icon={TbHome} label="Biaya Kamar" value={rincianBiaya.biayaKamar} />
                  <CostRow icon={TbFirstAidKit} label="P3K" value={rincianBiaya.p3k} />
                  <CostRow icon={TbAmbulance} label="Ambulance" value={rincianBiaya.ambulance} />
                </div>

              </div>
            </TabPanel>

            {/* tab 2: informasi korban */}
            <TabPanel 
              header="Informasi Korban"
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
                
                {/* section 1: victim personal details */}
                <div className="flex flex-col gap-1">
                  <InfoRow icon={TbFileText} label="Jaminan" value={jaminanKorban} isBoldValue={true} />
                  <InfoRow icon={TbUser} label="Nama" value={namaKorban} isBoldValue={true} />
                  <InfoRow icon={TbActivityHeartbeat} label="Cedera" value={cederaKorban} isBoldValue={true} />
                  <InfoRow icon={TbUserCircle} label="Status" value={statusKorban} isBoldValue={true} />
                  <InfoRow icon={TbCalendarPin} label="Alamat" value={alamatKorban} isBoldValue={true} />
                  <InfoRow icon={TbIdBadge} label="JNS ID" value={jnsIdKorban} isBoldValue={true} />
                  <InfoRow icon={TbIdBadge} label="Identitas" value={identitasKorban} isBoldValue={true} />
                </div>

                {/* dashed separator line */}
                <div className="w-full border-t-[1.5px] border-dashed border-[#e0e1e1] my-[1rem]"></div>

                {/* section 2: incident report details */}
                <div className="flex flex-col gap-1">
                  <InfoRow icon={TbListNumbers} label="No Telp" value={noTelpKorban} isBoldValue={true} />
                  <InfoRow icon={TbCalendarEvent} label="Tgl Kejadian" value={tglKejadianKorban} isBoldValue={true} />
                  <InfoRow icon={TbCategory} label="Kasus Laka" value={kasusLaka} isBoldValue={true} />
                  <InfoRow icon={TbUser} label="Lokasi" value={lokasiKejadian} isBoldValue={true} />
                  <InfoRow icon={TbFileTime} label="No Laporan" value={noLaporan} isBoldValue={true} />
                  <InfoRow icon={TbFileText} label="Deskripsi" value={deskripsiKejadian} isBoldValue={true} />
                </div>

              </div>
            </TabPanel>

          </TabView>
        </AccordionTab>
      </Accordion>

    </div>
  )
}