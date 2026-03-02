import { TbBuildingHospital, TbCalendarEvent, TbClockHour4, TbInfoCircle } from 'react-icons/tb';

export default function PerawatanViewer({
  namaRumahSakit = 'RS SUMBER WARAS - JAKARTA',
  tanggalMasuk = '20/01/2025',
  durasiRawat = '2 HARI',
  sifatCedera = 'LUKA-LUKA (CEDERA RINGAN)',
  kamarPerawatan = 'RUANG MAWAR - KELAS III',
  estimasiBiaya = 'Rp 12.450.000,-'
}) {
  return (
    // main wrapper for the treatment section
    <div className="flex flex-col gap-4 w-full animate-splash-fade-in">

      {/* top card: healthcare facility info */}
      <div className="bg-white rounded-[1.25rem] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-50">
        
        {/* card header with hospital icon */}
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-[#eff5ff] text-[#084D8B] p-[0.6rem] rounded-xl flex items-center justify-center">
            <TbBuildingHospital className="w-6 h-6 stroke-[2px]" />
          </div>
          <h2 className="text-[#084D8B] font-extrabold text-[15px] tracking-wide mt-0.5">
            INFORMASI FASKES
          </h2>
        </div>

        {/* details grid container */}
        <div className="flex flex-col gap-4">
          
          {/* hospital name row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">NAMA RUMAH SAKIT</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{namaRumahSakit}</span>
          </div>

          {/* admission date & duration row (split left & right) */}
          <div className="flex justify-between items-start gap-4">
            
            {/* left: date in */}
            <div className="flex flex-col gap-1">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">TANGGAL MASUK</span>
              <div className="flex items-center gap-1 mt-[2px]">
                <TbCalendarEvent className="w-[15px] h-[15px] text-[#2ba189]" />
                <span className="text-[#084D8B] text-[13px] font-bold">{tanggalMasuk}</span>
              </div>
            </div>

            {/* right: treatment duration */}
            <div className="flex flex-col gap-1 text-right items-end">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">DURASI RAWAT</span>
              <div className="flex items-center gap-1 justify-end mt-[2px]">
                <TbClockHour4 className="w-[15px] h-[15px] text-[#2ba189]" />
                <span className="text-[#084D8B] text-[13px] font-bold">{durasiRawat}</span>
              </div>
            </div>

          </div>

          {/* injury severity row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">SIFAT CEDERA</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{sifatCedera}</span>
          </div>

          {/* treatment room row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">KAMAR PERAWATAN</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{kamarPerawatan}</span>
          </div>

        </div>
      </div>

      {/* bottom card: estimated cost (blue theme) */}
      <div className="bg-[#004c98] rounded-[1.25rem] p-5 flex justify-between items-center shadow-[0_4px_12px_rgba(0,76,152,0.15)]">
        
        {/* left side: label and amount */}
        <div className="flex flex-col gap-1">
          <span className="text-[#8ab3db] font-extrabold text-[10px] tracking-[0.15em]">
            ESTIMASI BIAYA
          </span>
          <span className="text-white font-bold text-[22px] tracking-tight">
            {estimasiBiaya}
          </span>
        </div>

        {/* right side: info button */}
        <button 
          type="button" 
          className="bg-white/10 p-[0.4rem] rounded-[0.6rem] flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
          title="Detail Biaya"
        >
          <TbInfoCircle className="w-6 h-6 text-[#96bded] stroke-[2px]" />
        </button>

      </div>

    </div>
  );
}