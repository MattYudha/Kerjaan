import { TbFingerprint, TbHome } from 'react-icons/tb';

export default function KorbanViewer({
  nik = '3174092104950001',
  namaLengkap = 'MUHAMMAD ABDUL HARIS',
  jenisKelamin = 'LAKI-LAKI',
  umur = '29 TAHUN',
  alamat = 'JL. KEDOYA SELATAN NO. 45 RT. 002 RW. 004, KEBON JERUK, JAKARTA BARAT',
  ahliWaris = 'DIRI SENDIRI'
}) {
  return (
    // main wrapper for the victim section
    <div className="flex flex-col gap-4 w-full animate-splash-fade-in">

      {/* top card: victim identity */}
      <div className="bg-white rounded-[1.25rem] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-50">
        
        {/* card header with fingerprint icon */}
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-[#eef7f5] text-[#2ba189] p-[0.6rem] rounded-xl flex items-center justify-center">
            <TbFingerprint className="w-6 h-6 stroke-[2px]" />
          </div>
          <h2 className="text-[#084D8B] font-extrabold text-[15px] tracking-wide mt-0.5">
            IDENTITAS KORBAN
          </h2>
        </div>

        {/* details grid container */}
        <div className="flex flex-col gap-4">
          
          {/* nik row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">NIK SESUAI KTP</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{nik}</span>
          </div>

          {/* full name row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">NAMA LENGKAP</span>
            <span className="text-[#084D8B] text-[13px] font-bold">{namaLengkap}</span>
          </div>

          {/* gender and age row (split left & right) */}
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">JENIS KELAMIN</span>
              <span className="text-[#084D8B] text-[13px] font-bold">{jenisKelamin}</span>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">UMUR</span>
              <span className="text-[#084D8B] text-[13px] font-bold">{umur}</span>
            </div>
          </div>

          {/* address row */}
          <div className="flex flex-col gap-1">
            <span className="text-[#8f9395] text-[10px] font-bold tracking-wider">ALAMAT SESUAI DOMISILI</span>
            <span className="text-[#084D8B] text-[13px] font-bold leading-relaxed">
              {alamat}
            </span>
          </div>

        </div>
      </div>

      {/* bottom card: heir / ahli waris info */}
      <div className="bg-white rounded-[1.25rem] p-4 flex justify-between items-center shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-50">
        
        {/* left side: icon and label */}
        <div className="flex items-center gap-3">
          <div className="bg-[#f0f2f5] text-[#8f9395] p-[0.5rem] rounded-xl flex items-center justify-center">
            <TbHome className="w-5 h-5 stroke-[2px]" />
          </div>
          <span className="text-[#8f9395] font-extrabold text-[12px] tracking-[0.1em] mt-0.5">
            AHLI WARIS
          </span>
        </div>

        {/* right side: value */}
        <span className="text-[#084D8B] font-bold text-[13px]">
          {ahliWaris}
        </span>
        
      </div>

    </div>
  );
}