import { useContext, useEffect, useState } from 'react'
import { LayoutContext } from '../contexts/LayoutContext'
import { GrAnnounce } from 'react-icons/gr';
import { TbMinus, TbPlus } from 'react-icons/tb';

const DUMMY_PENGUMUMAN_DATA = [
  {
    id: 1,
    text: (
      <>
        <div className="font-semibold mb-1">DASI Modul Pelayanan :</div>
        <ol className="list-decimal pl-4 space-y-1">
          <li>Penghutangan di menu GL (unggah dokumen pendukung dan otorisasi penghutangan)</li>
          <li>Penambahan field APD DAN RAPID test di menu pengajuan santunan dan keabsahan</li>
          <li>Hapus Kesimpulan Response Data RS bisa dilakukan oleh Otorisator loket kantor dan akan di-Approve Div. Pelayanan</li>
          <li>Entry Penomoran LP dibuat menyesuaikan entry pada IRSMS</li>
        </ol>
      </>
    )
  },
  {
    id: 2,
    text: (
      <>
        <div className="font-semibold mb-1">Update DASI:</div>
        <ol className="list-decimal pl-4 space-y-1">
          <li>Apabila di DASI kode kantor dan menu belum berubah dikarenakan adanya proses mutasi, silahkan menghubungi Divisi HC Pusat atau Divisi HC di Cabang untuk melakukan penyesuaian di HRIS sesuai SK</li>
          <li>Single Sign-On (SSO)</li>
        </ol>
      </>
    )
  },
  {
    id: 3,
    text: "PENAMBAHAN NOMOR REKENING RUMAH SAKIT BISA DILAKUKAN OLEH USER LEVEL OTORISATOR MASING-MASING LOKET KANTOR"
  },
  {
    id: 4,
    text: (
      <>
        <div className="font-semibold mb-1">Update DASI Modul Teknik:</div>
        <ol className="list-decimal pl-4">
          <li>ANGGARAN ASURANSI</li>
        </ol>
      </>
    )
  }
]

export default function Home({ annoucementData = DUMMY_PENGUMUMAN_DATA }) {
  const { updateHeader } = useContext(LayoutContext)
  
  // local state to handle the accordion toggle
  const [isExpanded, setIsExpanded] = useState(true)

  // set the header text when this component mounts
  useEffect(() => {
    updateHeader('Dasi-JR')
  }, []) 

  return (
    <div>
      {/* top branding area / hero section */}
      <div className="mt-12 flex flex-col items-center px-4">
        <img 
          src="/assets/images/jasa-raharja-logo.png" 
          alt="Jasa Raharja" 
          className="w-24 h-24 object-contain mb-4"
        />
        <h2 className="font-black text-2xl text-[#4a4a4a] tracking-widest mb-1">
          JASARAHARJA
        </h2>
        <p className="italic text-[0.7rem] sm:text-xs text-[#8f9395] text-center mb-8">
          Utama dalam Perlindungan, Prima dalam Pelayanan
        </p>
      </div>

      {/* main announcement wrapper */}
      <div className="w-full max-w-md mx-auto px-4 pb-8">
        <div className="bg-white rounded-t-xl rounded-b-md shadow-[0_4px_12px_rgba(0,0,0,0.05)] overflow-hidden">
          
          {/* clickable header to toggle the accordion */}
          <div 
            className="bg-[#004c98] px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-[#003d7a] transition-colors"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex items-center gap-2">
              <GrAnnounce className='text-white text-xl'/>
              <span className="font-semibold text-white tracking-wide">
                Pengumuman!
              </span>
            </div>
            {/* icon swap based on the current expanded state */}
            <i className='text-white text-xl'>
              {isExpanded ? <TbMinus/> : <TbPlus/>}
            </i>
          </div>

          {/* accordion body using css grid trick for smooth height animation */}
          <div 
            className={`grid transition-all duration-300 ease-in-out ${
              isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <div className="p-4 bg-[#f8f9fa] flex flex-col gap-3">
                {/* render the list of announcements */}
                {annoucementData.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-r-lg border-l-[3px] border-[#c91e1d] p-3 shadow-sm"
                  >
                    <div className="text-[0.7rem] text-[#323638] leading-relaxed">
                      {item.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}