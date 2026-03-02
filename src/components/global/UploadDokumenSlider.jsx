import { useRef, useState, useEffect } from 'react'
import { TbX, TbUpload, TbFileText, TbEye } from 'react-icons/tb'

export default function UploadDokumenSlider({
  isOpen = false,
  onClose,
  onUploadSubmit,
  onPreview
}) {
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
    } else if (isVisible) {
      setIsClosing(true)
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
        setSelectedFile(null)
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
    } else if (file) {
      alert('Hanya file PDF yang diperbolehkan.')
    }
  }

  const handleUploadClick = () => {
    if (selectedFile && onUploadSubmit) {
      onUploadSubmit(selectedFile)
      if (onClose) onClose()
    }
  }

  const handleClose = () => {
    if (onClose) onClose()
  }

  return (
    <>
      <style>{`
        @keyframes slideUpModal { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownModal { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes fadeInBackdrop { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOutBackdrop { from { opacity: 1; } to { opacity: 0; } }

        .animate-slide-up-modal { animation: slideUpModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-down-modal { animation: slideDownModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-backdrop { animation: fadeInBackdrop 0.3s ease-out forwards; }
        .animate-fade-out-backdrop { animation: fadeOutBackdrop 0.3s ease-in forwards; }
      `}</style>

      <div 
        className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] ${
          isClosing ? 'animate-fade-out-backdrop' : 'animate-fade-in-backdrop'
        }`}
        onClick={handleClose}
      >
        <div 
          onClick={(e) => e.stopPropagation()} 
          className={`bg-white w-full max-w-[500px] rounded-t-[1.5rem] sm:rounded-[1.5rem] p-10 pb-12 flex flex-col gap-4 shadow-2xl ${
            isClosing ? 'animate-slide-down-modal' : 'animate-slide-up-modal'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-[#004c98] font-bold text-[18px]">
              Upload Dokumen
            </h2>
            <button 
              onClick={handleClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            >
              <TbX className="w-6 h-6 text-black" />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[#525252] font-bold text-[13px]">
              Pilih File <span className="text-[#ef4444]">*</span>
            </span>

            <div 
              onClick={() => fileInputRef.current.click()}
              className="border-2 border-dashed border-[#d9d9d9] bg-[#f8f9fa] hover:bg-[#f0f2f5] transition-colors rounded-[0.75rem] py-6 flex flex-col items-center justify-center cursor-pointer gap-2"
            >
              {selectedFile ? (
                <div className="flex flex-col items-center w-full">
                  <TbFileText className="w-8 h-8 text-[#0066cc] stroke-[1.5px] mb-2" />
                  <span className="text-[#525252] font-bold text-[13px] text-center px-4 truncate w-full mb-3">
                    {selectedFile.name}
                  </span>
                  
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation() // prevent trigger open file manager
                      if (onPreview) onPreview(selectedFile)
                    }}
                    className="flex items-center gap-1.5 bg-white border border-[#0066cc] text-[#0066cc] px-4 py-1.5 rounded-full text-[11px] font-bold hover:bg-[#f0f6ff] transition-colors cursor-pointer shadow-sm"
                  >
                    <TbEye className="w-4 h-4 stroke-[2px]" />
                    Lihat Dokumen
                  </button>

                  <span className="text-[#a7aaac] text-[10px] mt-3">
                    *Klik area putus-putus untuk mengganti file
                  </span>
                </div>
              ) : (
                <>
                  <TbUpload className="w-8 h-8 text-[#a7aaac] stroke-[1.5px]" />
                  <div className="flex flex-col items-center">
                    <span className="text-[#525252] font-bold text-[13px]">
                      Tap untuk pilih file
                    </span>
                    <span className="text-[#a7aaac] text-[12px]">
                      Format .pdf (Max 4 MB)
                    </span>
                  </div>
                </>
              )}
              
              <input 
                type="file" 
                accept="application/pdf" 
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          <div className="bg-[#f0f6ff] border border-[#d6e8fa] rounded-[0.75rem] p-3 mt-1">
            <p className="text-[12px] text-[#0066cc] leading-relaxed">
              <span className="font-bold">Catatan:</span> Pastikan dokumen yang di-upload dalam format <span className="font-bold">.pdf</span> dan tidak lebih dari <span className="font-bold">4MB</span>
            </p>
          </div>

          <div className="flex gap-3 w-full mt-2">
            <button 
              onClick={handleClose}
              className="flex-1 py-2.5 rounded-[0.5rem] border border-[#0066cc] text-[#0066cc] font-bold text-[13px] hover:bg-[#f0f6ff] transition-colors cursor-pointer"
            >
              BATAL
            </button>
            
            <button 
              onClick={handleUploadClick}
              disabled={!selectedFile}
              className={`flex-1 py-2.5 rounded-[0.5rem] font-bold text-[13px] transition-colors ${
                selectedFile 
                  ? 'bg-[#0d426b] text-white hover:bg-[#0a3150] cursor-pointer' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              UPLOAD
            </button>
          </div>

        </div>
      </div>
    </>
  )
}