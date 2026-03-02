import { useState, useEffect } from 'react'
import { TbFileDescription, TbBuildingHospital, TbClipboardList, TbShieldCheck, TbX } from 'react-icons/tb'

export default function OtorisasiPersetujuanOverlay({
  isOpen,
  onClose,
  selectedData = [],
  onSubmit
}) {
  const [disposisi, setDisposisi] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  // handle smooth mount and unmount animations
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
    } else if (isVisible) {
      setIsClosing(true)
      // wait for the slide down animation to finish before removing from dom
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
        setDisposisi('') // reset the textarea when closed
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  // completely hide the component if it's not visible
  if (!isVisible) return null

  // quick dummy calculation for the recap based on how many items are checked
  const jmlPenerbitan = selectedData.length
  const jmlNonSurat = 0
  const jmlMab = 0
  const totalRegister = jmlPenerbitan + jmlNonSurat + jmlMab

  const handleSimpan = () => {
    onSubmit?.({ selectedData, disposisi })
  }

  return (
    <>
      <style>{`
        @keyframes slideUpOverlay { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownOverlay { from { transform: translateY(0); } to { transform: translateY(100%); } }
        
        .animate-slide-up-overlay { animation: slideUpOverlay 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-down-overlay { animation: slideDownOverlay 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* full screen container with dynamic animation classes */}
      <div className={`fixed inset-0 z-[100] bg-[#f2f5ff] flex flex-col ${isClosing ? 'animate-slide-down-overlay' : 'animate-slide-up-overlay'}`}>
        
        {/* header navigation - no text, just close button aligned to the right */}
        <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-end shrink-0 z-10">
          <button 
            onClick={onClose} 
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <TbX className="text-xl text-[#525252]" />
          </button>
        </div>

        {/* scrollable content area */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-[6rem] custom-scrollbar">
          
          {/* card 1: rekap jml register */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-row">
            <div className="w-[4px] bg-[#2ba189] shrink-0"></div>
            <div className="flex flex-col w-full">
              <div className="bg-[#f4fbf7] px-3 py-2.5 flex items-center gap-2 border-b border-gray-100">
                <TbFileDescription className="text-[#323638] text-lg" />
                <span className="font-semibold text-[#323638] text-[0.875rem]">Rekap Jml Register</span>
              </div>
              <div className="p-3 flex flex-col text-[0.875rem] text-[#525252]">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Penerbitan Surat Jaminan</span>
                  <span className="font-semibold">{jmlPenerbitan}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Penggujian Non-Surat Jaminan</span>
                  <span className="font-semibold">{jmlNonSurat}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>Penggujian via MAB</span>
                  <span className="font-semibold">{jmlMab}</span>
                </div>
                <div className="flex justify-between pt-3 pb-1">
                  <span>Total</span>
                  <span className="font-bold text-[1rem]">{totalRegister}</span>
                </div>
              </div>
            </div>
          </div>

          {/* card 2: rekap penerbitan surat jaminan */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-row">
            <div className="w-[4px] bg-[#2ba189] shrink-0"></div>
            <div className="flex flex-col w-full">
              <div className="bg-[#f4fbf7] px-3 py-2.5 flex items-center gap-2 border-b border-gray-100">
                <TbBuildingHospital className="text-[#323638] text-lg" />
                <span className="font-semibold text-[#323638] text-[0.875rem]">Rekap Penerbitan Surat Jaminan</span>
              </div>
              <div className="p-3 flex flex-col text-[0.875rem] text-[#525252]">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span>RS M.H. THAMRIN, JKT PUSAT</span>
                  <span className="font-semibold">{jmlPenerbitan}</span>
                </div>
                <div className="flex justify-between pt-3 pb-1">
                  <span>Total</span>
                  <span className="font-bold text-[1rem]">{jmlPenerbitan}</span>
                </div>
              </div>
            </div>
          </div>

          {/* card 3: persetujuan register */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-row">
            <div className="w-[4px] bg-[#004c98] shrink-0"></div>
            <div className="flex flex-col w-full">
              <div className="bg-[#eef5fe] px-3 py-2.5 flex items-center gap-2 border-b border-gray-100">
                <TbClipboardList className="text-[#323638] text-lg" />
                <span className="font-semibold text-[#323638] text-[0.875rem]">Persetujuan Register</span>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <label className="font-medium text-[0.75rem] text-[#8f9395]">Disposisi</label>
                <textarea
                  value={disposisi}
                  onChange={(e) => setDisposisi(e.target.value)}
                  placeholder="Masukkan catatan...."
                  className="w-full border border-[#e0e1e1] rounded-[0.5rem] px-3 py-2.5 min-h-[5rem] font-medium text-[0.875rem] text-[#44484a] placeholder:text-[#a7aaac] placeholder:italic outline-none hover:border-[#b0b4b8] focus:border-[#0880e7] transition-colors resize-y"
                />
              </div>
            </div>
          </div>

        </div>

        {/* fixed dark bottom footer */}
        <div className="fixed bottom-0 left-0 right-0 bg-[#262626] p-4 flex items-center justify-center z-20 rounded-t-[1.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.15)]">
          <button
            onClick={handleSimpan}
            className="w-full max-w-[400px] bg-[#0a416d] hover:bg-[#083558] rounded-[0.5rem] py-[0.875rem] flex items-center justify-center gap-2 transition-colors"
          >
            <TbShieldCheck className="text-white text-xl" />
            <span className="font-bold text-[0.875rem] text-white tracking-wide">SIMPAN</span>
          </button>
        </div>

      </div>
    </>
  )
}