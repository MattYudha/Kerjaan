import { useLayoutEffect, useContext, useState } from 'react'
import { LayoutContext } from '../contexts/LayoutContext'
import { TbHospital, TbMapPin, TbUser } from 'react-icons/tb';

// import component
import KejadianViewer from '../components/dokumen/detail_data_pengajuan/KejadianViewer';
import KorbanViewer from '../components/dokumen/detail_data_pengajuan/KorbanViewer';
import PerawatanViewer from '../components/dokumen/detail_data_pengajuan/PerawatanViewer';

export default function DataDetailPengajuan() {
  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)

  const [activeTab, setActiveTab] = useState('kejadian');

  // update the global header title when this component mounts
  useLayoutEffect(() => {
    
    // Data tab menu
    const tabMenu = [
        { id: 'kejadian', label: 'KEJADIAN', icon: <TbMapPin className="text-xl shrink-0" /> },
        { id: 'korban', label: 'KORBAN', icon: <TbUser className="text-xl shrink-0" /> },
        { id: 'perawatan', label: 'PERAWATAN', icon: <TbHospital className="text-xl shrink-0" /> },
    ];
    
    updateHeader(
      'DATA DETAIL PENGAJUAN',
      <>
        <div className="w-full flex items-center bg-[#FCFCFC1A] border border-[#528bc4] p-[6px] rounded-lg">
            {tabMenu.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-[6px] py-[4px] rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-white text-[#004c98] shadow-sm border-[1px] border-[#E0E1E1]' 
                      : 'text-[#96bded] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {/* Ikon dan Teks */}
                  {tab.icon}
                  <span className="font-bold text-[12px] sm:text-[14px] tracking-wide mt-[1px]">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
      </> 
    )
  }, [updateHeader, activeTab])
  // -- end of header setup

  return (
    // main content wrapper
    <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
      { activeTab === 'kejadian' && 
        <KejadianViewer/>
      } 

      {
        activeTab === 'korban' && 
        <KorbanViewer/>
      }

      {
        activeTab === 'perawatan' &&
        <PerawatanViewer/>
      }
    </div>
  )
}