import { useState } from 'react'
import { ChevronLeftIcon, DownloadIcon, FileIcon, ChevronDownIcon, ChevronRightIcon } from '../components/Icons'
import DocumentViewer from '../components/DocumentViewer'

// Sample documents list
const DOCUMENTS = [
  { id: 1, name: 'LAPORAN POLISI', size: '1.2 MB', date: '20/01/2025', checked: false },
  { id: 2, name: 'IDENTITAS KORBAN/AW/PEMOHON', size: '0.8 MB', date: '20/01/2025', checked: false },
  { id: 3, name: 'KUITANSI ASLI DAN RINCIAN', size: '2.1 MB', date: '20/01/2025', checked: false },
  { id: 4, name: 'FORMULIR PENGAJUAN SANTUNAN', size: '0.5 MB', date: '20/01/2025', checked: false },
  { id: 5, name: 'SURAT KETERANGAN KESEHATAN', size: '1.5 MB', date: '20/01/2025', checked: false },
  { id: 6, name: 'BUKU TABUNGAN', size: '0.3 MB', date: '20/01/2025', checked: false }
]

export default function DataDokumen({ onBack, onDownload }) {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false)
  const [currentDocIndex, setCurrentDocIndex] = useState(0)

  const selectedDocument = DOCUMENTS[currentDocIndex]

  const handleDocumentSelect = (doc) => {
    const index = DOCUMENTS.findIndex(d => d.id === doc.id)
    setCurrentDocIndex(index)
    setIsAccordionOpen(false)
  }

  const handlePrevDocument = () => {
    if (currentDocIndex > 0) {
      setCurrentDocIndex(currentDocIndex - 1)
    }
  }

  const handleNextDocument = () => {
    if (currentDocIndex < DOCUMENTS.length - 1) {
      setCurrentDocIndex(currentDocIndex + 1)
    }
  }

  const handleDownload = () => {
    onDownload?.(selectedDocument)
  }

  return (
    <div className="min-h-screen bg-[#f2f5ff] flex flex-col">
      {/* Header */}
      <div className="bg-[#004c98] shadow-[0_0.25rem_0.75rem_rgba(19,25,30,0.2)] sticky top-0 z-10">
        {/* Status bar spacer */}
        <div className="h-[2.75rem]" />

        {/* Header content */}
        <div className="px-[1.25rem] pb-[1.25rem]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[0.5rem]">
              <button
                onClick={onBack}
                className="bg-white/10 rounded-[0.5rem] w-[2.125rem] h-[2.125rem] flex items-center justify-center"
              >
                <ChevronLeftIcon className="w-[1rem] h-[1rem] text-white" />
              </button>
              <h1 className="font-['Inter'] font-extrabold text-[1rem] text-white tracking-[-0.002rem]">
                DATA DOKUMEN
              </h1>
            </div>

            {/* Download button */}
            <button
              onClick={handleDownload}
              className="bg-[#f9f9f9]/10 rounded-[0.5rem] w-[2rem] h-[2rem] flex items-center justify-center"
            >
              <DownloadIcon className="w-[1.25rem] h-[1.25rem] text-[#93b4ff]" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-[1.25rem] py-[1.5rem] flex flex-col gap-[0.625rem]">
        {/* Document list accordion */}
        <div className="relative">
          <button
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className="w-full bg-white border border-[#e0e1e1] rounded-[1rem] px-[1.25rem] py-[1rem] flex items-center gap-[0.5rem]"
          >
            <FileIcon className="w-[1.25rem] h-[1.25rem] text-[#005dba]" />
            <span className="flex-1 font-['Inter'] font-semibold text-[1rem] text-[#004c98] leading-[1.5rem] tracking-[-0.002rem] text-left">
              DOKUMEN SANTUNAN
            </span>
            <ChevronDownIcon className={`w-[1.25rem] h-[1.25rem] text-black transition-transform ${isAccordionOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown list */}
          {isAccordionOpen && (
            <div className="absolute top-full left-0 right-0 mt-[0.25rem] bg-white border border-[#e0e1e1] rounded-[1rem] shadow-lg z-20 overflow-hidden">
              {DOCUMENTS.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => handleDocumentSelect(doc)}
                  className={`w-full px-[1.25rem] py-[0.75rem] flex items-center gap-[0.5rem] text-left hover:bg-[#f2f5ff] transition-colors ${
                    selectedDocument.id === doc.id ? 'bg-[#e1e9ff]' : ''
                  }`}
                >
                  <div className="w-[0.375rem] h-[0.375rem] rounded-full bg-[#005dba]" />
                  <span className="flex-1 font-['Inter'] font-medium text-[0.75rem] text-[#004c98]">
                    {doc.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Document viewer */}
        <DocumentViewer
          documentName={selectedDocument.name}
          fileSize={selectedDocument.size}
          date={selectedDocument.date}
        />

        {/* Document pagination */}
        <div className="flex items-center justify-between mt-[0.625rem]">
          <button
            onClick={handlePrevDocument}
            disabled={currentDocIndex === 0}
            className={`flex items-center gap-[0.25rem] px-[0.75rem] py-[0.5rem] rounded-[0.5rem] ${
              currentDocIndex === 0
                ? 'bg-[#e0e1e1] text-[#a7aaac]'
                : 'bg-[#004c98] text-white'
            }`}
          >
            <ChevronLeftIcon className="w-[1rem] h-[1rem]" />
            <span className="font-['Inter'] font-semibold text-[0.75rem]">PREV</span>
          </button>

          <span className="font-['Inter'] font-medium text-[0.875rem] text-[#004c98]">
            {currentDocIndex + 1} / {DOCUMENTS.length}
          </span>

          <button
            onClick={handleNextDocument}
            disabled={currentDocIndex === DOCUMENTS.length - 1}
            className={`flex items-center gap-[0.25rem] px-[0.75rem] py-[0.5rem] rounded-[0.5rem] ${
              currentDocIndex === DOCUMENTS.length - 1
                ? 'bg-[#e0e1e1] text-[#a7aaac]'
                : 'bg-[#004c98] text-white'
            }`}
          >
            <span className="font-['Inter'] font-semibold text-[0.75rem]">NEXT</span>
            <ChevronRightIcon className="w-[1rem] h-[1rem]" />
          </button>
        </div>
      </div>
    </div>
  )
}
