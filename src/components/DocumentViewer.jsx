import { useState } from 'react'
import { ZoomInIcon, ZoomOutIcon, MaximizeIcon, RotateIcon, UserIcon } from './Icons'

export default function DocumentViewer({
  documentName = 'LAPORAN POLISI',
  fileSize = '1.2 MB',
  date = '20/01/2025',
  onZoomIn,
  onZoomOut,
  onMaximize,
  onRotate
}) {
  const [zoom, setZoom] = useState(100)

  const handleZoomIn = () => {
    const newZoom = Math.min(zoom + 25, 200)
    setZoom(newZoom)
    onZoomIn?.(newZoom)
  }

  const handleZoomOut = () => {
    const newZoom = Math.max(zoom - 25, 50)
    setZoom(newZoom)
    onZoomOut?.(newZoom)
  }

  return (
    <div className="flex flex-col">
      {/* Document preview container */}
      <div className="bg-[#d3e2ea] rounded-[1.5rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.2)] overflow-hidden">
        {/* Document header */}
        <div className="bg-white rounded-t-[1.5rem] px-[0.625rem] py-[0.75rem]">
          <div className="flex items-center gap-[0.625rem]">
            {/* Document icon */}
            <div className="bg-[#e5f1eb] rounded-[0.25rem] w-[2.25rem] h-[2.25rem] flex items-center justify-center">
              <UserIcon className="w-[1.5rem] h-[1.5rem] text-[#2b9d72]" />
            </div>
            {/* Document info */}
            <div className="flex-1 flex flex-col">
              <span className="font-['Inter'] font-bold text-[0.875rem] text-[#004c98] leading-[1.375rem] tracking-[-0.00175rem]">
                {documentName}
              </span>
              <span className="font-['Inter'] font-bold text-[0.625rem] text-[#a7aaac] leading-[0.75rem] tracking-[-0.00125rem]">
                {fileSize} • {date}
              </span>
            </div>
          </div>
        </div>

        {/* PDF preview area */}
        <div className="p-[0.625rem]">
          <div className="bg-white rounded-[0.75rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.2)] p-[1.25rem] min-h-[25rem]">
            {/* Document skeleton/placeholder */}
            <div className="flex flex-col gap-[1.25rem]">
              {/* Header row */}
              <div className="flex items-start justify-between pb-[0.625rem] border-b border-[#a7aaac]">
                <div className="bg-[#bcbebf] rounded-[0.25rem] w-[2.5rem] h-[2.5rem]" />
                <div className="flex flex-col gap-[0.25rem] items-end w-[5rem]">
                  <div className="bg-[#bcbebf] rounded-[0.25rem] w-full h-[0.6875rem]" />
                  <div className="bg-[#e0e1e1] rounded-[0.25rem] w-[3.4375rem] h-[0.375rem]" />
                </div>
              </div>

              {/* Title bar */}
              <div className="bg-[#f4f4f4] rounded-[0.25rem] w-full h-[0.6875rem]" />

              {/* Content lines */}
              <div className="flex flex-col gap-[0.5rem]">
                <div className="bg-[#f9f9f9] rounded-[0.25rem] w-full h-[0.375rem]" />
                <div className="bg-[#f9f9f9] rounded-[0.25rem] w-full h-[0.375rem]" />
                <div className="bg-[#f9f9f9] rounded-[0.25rem] w-[12.5rem] h-[0.375rem]" />
              </div>

              {/* Image placeholders */}
              <div className="flex gap-[1.25rem] mt-[4rem]">
                <div className="flex-1 h-[6rem] bg-[#f9f9f9] border border-dashed border-[#e0e1e1] rounded-[0.25rem]" />
                <div className="flex-1 h-[6rem] bg-[#f9f9f9] border border-dashed border-[#e0e1e1] rounded-[0.25rem]" />
              </div>
            </div>

            {/* Zoom controls */}
            <div className="mt-[1.25rem] flex justify-center">
              <div className="bg-[#004c98] rounded-[0.75rem] shadow-[0_0.0625rem_0.125rem_rgba(0,0,0,0.2)] px-[0.625rem] py-[0.625rem] flex items-center">
                {/* Zoom out */}
                <button
                  onClick={handleZoomOut}
                  className="w-[1.75rem] h-[1.125rem] flex items-center justify-center"
                >
                  <ZoomOutIcon className="w-[1rem] h-[1rem] text-white" />
                </button>

                {/* Zoom percentage */}
                <div className="border-l border-[#517286] px-[0.25rem] w-[2.75rem] h-[1.125rem] flex items-center justify-center">
                  <span className="font-['Inter'] font-bold text-[0.75rem] text-[#fcfcfc] leading-[1.125rem] tracking-[-0.0015rem]">
                    {zoom}%
                  </span>
                </div>

                {/* Zoom in */}
                <button
                  onClick={handleZoomIn}
                  className="border-l border-[#517286] w-[1.75rem] h-[1.125rem] flex items-center justify-center"
                >
                  <ZoomInIcon className="w-[1rem] h-[1rem] text-white" />
                </button>

                {/* Rotate */}
                <button
                  onClick={onRotate}
                  className="border-l border-[#517286] w-[1.75rem] h-[1.125rem] flex items-center justify-center"
                >
                  <RotateIcon className="w-[1rem] h-[1rem] text-white" />
                </button>

                {/* Maximize */}
                <button
                  onClick={onMaximize}
                  className="border-l border-[#517286] w-[1.75rem] h-[1.125rem] flex items-center justify-center"
                >
                  <MaximizeIcon className="w-[1rem] h-[1rem] text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
