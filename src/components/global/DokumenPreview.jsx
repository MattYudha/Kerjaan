import { useState, useEffect, useRef } from 'react'
import { TbX, TbZoomOut, TbZoomIn, TbRefresh, TbMaximize } from 'react-icons/tb'
import { Document, Page, pdfjs } from 'react-pdf'

// setup react-pdf worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

export default function DokumenPreview({
  isOpen = false,
  onClose,
  file = null
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  const [numPages, setNumPages] = useState(null)
  const [zoomScale, setZoomScale] = useState(1)
  const [rotation, setRotation] = useState(0)
  
  const viewerContainerRef = useRef(null)

  // handle mount/unmount animations
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      setIsClosing(false)
      setZoomScale(1)
      setRotation(0)
      setNumPages(null)
    } else if (isVisible) {
      setIsClosing(true)
      setTimeout(() => {
        setIsVisible(false)
        setIsClosing(false)
      }, 300)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  if (!isVisible) return null

  // extract basic file info
  const fileSize = file instanceof File ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : (file?.size || 'Unknown Size')
  const fileDate = file?.date || new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })

  const handleClose = () => {
    if (onClose) onClose()
  }

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages)
  }

  // control actions
  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.25, 3))
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.25, 0.5))
  const handleRotate = () => setRotation(prev => prev + 90)
  
  const handleFullscreen = () => {
    if (!viewerContainerRef.current) return
    if (!document.fullscreenElement) {
      viewerContainerRef.current.requestFullscreen().catch(err => console.error(err))
    } else {
      document.exitFullscreen()
    }
  }

  const displayZoomPercent = Math.round(zoomScale * 100)
  const pdfSource = file instanceof File ? file : file?.url

  return (
    <>
      <style>{`
        @keyframes slideUpPreview { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownPreview { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes fadeInBg { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOutBg { from { opacity: 1; } to { opacity: 0; } }

        .animate-slide-up-prev { animation: slideUpPreview 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-down-prev { animation: slideDownPreview 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-bg { animation: fadeInBg 0.3s ease-out forwards; }
        .animate-fade-out-bg { animation: fadeOutBg 0.3s ease-in forwards; }

        /* hide native text layers to improve rendering speed */
        .react-pdf__Page__canvas { border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .react-pdf__Page__textContent, .react-pdf__Page__annotations { display: none; }
      `}</style>

      {/* backdrop */}
      <div 
        className={`fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] ${
          isClosing ? 'animate-fade-out-bg' : 'animate-fade-in-bg'
        }`}
        onClick={handleClose}
      >
        
        {/* modal container */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className={`bg-white w-full max-w-[500px] h-[70vh] rounded-t-[1.5rem] sm:rounded-[1.5rem] flex flex-col shadow-2xl overflow-hidden ${
            isClosing ? 'animate-slide-down-prev' : 'animate-slide-up-prev'
          }`}
        >
          
          {/* header */}
          <div className="flex items-center justify-between p-4 bg-white shrink-0 z-10 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="bg-[#ef4444] text-white font-black text-[11px] tracking-wide px-2 py-2 rounded-[0.4rem] leading-none">
                PDF
              </div>
              <div className="flex flex-col">
                <h2 className="text-[#004c98] font-bold text-[15px] leading-tight">
                  Preview Dokumen
                </h2>
                <span className="text-[#a7aaac] text-[11px] font-medium mt-[2px]">
                  {fileSize} • {fileDate}
                </span>
              </div>
            </div>

            <button 
              onClick={handleClose}
              className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-500"
            >
              <TbX className="w-6 h-6" />
            </button>
          </div>

          {/* viewer body */}
          <div 
            ref={viewerContainerRef} 
            className="flex-1 bg-[#e5ebf1] relative flex flex-col overflow-hidden"
          >
            
            {/* scrollable area with inline-block trick to prevent cutoff on zoom */}
            <div className="flex-1 overflow-auto p-4 custom-scrollbar text-center">
              {pdfSource ? (
                <div className="inline-block text-left min-w-min">
                  <Document
                    file={pdfSource}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                      <div className="text-[#004c98] font-medium text-sm animate-pulse flex items-center h-full justify-center w-[200px]">
                        Memuat dokumen...
                      </div>
                    }
                    error={
                      <div className="text-red-500 font-medium text-sm flex items-center h-full justify-center w-[200px]">
                        Gagal memuat dokumen PDF.
                      </div>
                    }
                  >
                    {Array.from(new Array(numPages), (el, index) => (
                      <div key={`page_${index + 1}`} className="mb-4 last:mb-24 flex justify-center">
                        <Page 
                          pageNumber={index + 1} 
                          scale={zoomScale} 
                          rotate={rotation}
                          renderTextLayer={false} 
                          renderAnnotationLayer={false}
                        />
                      </div>
                    ))}
                  </Document>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm bg-white rounded-xl">
                  Tidak ada dokumen untuk ditampilkan
                </div>
              )}
            </div>

            {/* floating controls */}
            {pdfSource && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#004c98] text-white flex items-center gap-3.5 px-5 py-3 rounded-full shadow-lg z-20 opacity-95 hover:opacity-100 transition-opacity">
                
                <button 
                  onClick={handleZoomOut}
                  disabled={zoomScale <= 0.5}
                  className="hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer p-1"
                >
                  <TbZoomOut className="w-[1.25rem] h-[1.25rem] stroke-[2px]" />
                </button>
                
                <div className="w-[1px] h-4 bg-white/30 mx-0.5"></div>
                
                <span className="text-[12px] font-bold tracking-wide w-[2.5rem] text-center select-none">
                  {displayZoomPercent}%
                </span>
                
                <div className="w-[1px] h-4 bg-white/30 mx-0.5"></div>
                
                <button 
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 3}
                  className="hover:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer p-1"
                >
                  <TbZoomIn className="w-[1.25rem] h-[1.25rem] stroke-[2px]" />
                </button>
                
                <button 
                  onClick={handleRotate}
                  className="hover:text-gray-300 transition-colors cursor-pointer p-1 ml-1"
                  title="Putar Dokumen"
                >
                  <TbRefresh className="w-[1.25rem] h-[1.25rem] stroke-[2px]" />
                </button>
                
                <button 
                  onClick={handleFullscreen}
                  className="hover:text-gray-300 transition-colors cursor-pointer p-1 ml-1 hidden sm:block"
                  title="Layar Penuh"
                >
                  <TbMaximize className="w-[1.25rem] h-[1.25rem] stroke-[2px]" />
                </button>

              </div>
            )}

          </div>
        </div>
      </div>
    </>
  )
}