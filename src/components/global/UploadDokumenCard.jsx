import { TbShieldCheck, TbFileSearch, TbEye, TbTrash, TbUpload } from 'react-icons/tb'

export default function UploadDokumenCard({
  data = [
    { 
      title: 'Formulir Pengajuan Santunan', 
      isRequired: true, 
      file: { name: 'formulir_pengajuan.pdf', size: '1.2 MB' }, // set to null to see the upload state
    }
  ],
  onUpload,
  onView,
  onDelete
}) {
  return (
    <div className='flex flex-col gap-3 w-full'>
      {data.map((item, index) => {

        // helper to check if document is uploaded
        const isUploaded = !!item.file
   
        return (
          // card wrapper
          <div key={index} className="bg-white rounded-[1rem] p-[1.125rem] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col gap-4 w-full">
            
            {/* top section: icon, title, and required asterisk */}
            <div className="flex items-start justify-between">
              
              {/* left side: icon and text */}
              <div className="flex items-center gap-3.5">
                
                {/* dynamic icon box based on upload status */}
                {isUploaded ? (
                  <div className="bg-[#f0f9f5] text-[#2ba189] w-[3.25rem] h-[3.25rem] rounded-[0.75rem] flex items-center justify-center shrink-0">
                    <TbShieldCheck className="w-[1.6rem] h-[1.6rem] stroke-[1.5px]" />
                  </div>
                ) : (
                  <div className="bg-[#f8f9fa] text-[#a7aaac] w-[3.25rem] h-[3.25rem] rounded-[0.75rem] flex items-center justify-center shrink-0">
                    <TbFileSearch className="w-[1.6rem] h-[1.6rem] stroke-[1.5px]" />
                  </div>
                )}
      
                {/* text info */}
                <div className="flex flex-col justify-center">
                  <span className="font-bold text-[13px] text-[#525252] mb-1">
                    {item.title}
                  </span>
                  
                  {/* dynamic subtitle: file info or upload instruction */}
                  {isUploaded ? (
                    <div className="flex items-center gap-1.5">
                      {/* tiny pdf badge */}
                      <div className="bg-[#ef4444] text-white text-[8px] font-bold px-[4px] py-[2px] rounded-[3px] leading-none">
                        PDF
                      </div>
                      <span className="text-[#a7aaac] text-[12px] font-medium">
                        {item.file.name} • {item.file.size}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[#a7aaac] font-bold text-[10px] tracking-wider">
                      {item.isRequired ? 'MOHON UNGGAH BERKAS' : 'OPSIONAL'}
                    </span>
                  )}
                </div>
              </div>
      
              {/* red asterisk indicator for required documents */}
              {item.isRequired && (
                <span className="text-[#ef4444] font-bold text-lg leading-none mt-1">
                  *
                </span>
              )}
            </div>
      
            {/* bottom section: action buttons */}
            {isUploaded ? (
              // state 1: view and delete buttons
              <div className="flex gap-2.5 w-full mt-1">
                <button 
                  onClick={onView} 
                  className="flex-1 flex items-center justify-center gap-2 border border-[#0066cc] text-[#0066cc] py-2 rounded-[0.5rem] font-bold text-[13px] hover:bg-[#f0f6ff] transition-colors"
                >
                  <TbEye className="w-4 h-4 stroke-[2px]" /> 
                  VIEW
                </button>
                
                <button 
                  onClick={onDelete} 
                  className="px-[1.25rem] py-2 bg-[#fee2e2] text-[#ef4444] rounded-[0.5rem] hover:bg-[#fecaca] transition-colors"
                  title="Hapus Dokumen"
                >
                  <TbTrash className="w-[1.125rem] h-[1.125rem] stroke-[2px]" />
                </button>
              </div>
            ) : (
              // state 2 & 3: upload button (solid blue if required, white outline if optional)
              <button
                onClick={onUpload}
                className={`w-full flex items-center justify-center gap-2 py-2.5 mt-1 rounded-[0.5rem] font-bold text-[12px] transition-colors ${
                  item.isRequired
                    ? 'bg-[#0d426b] text-white hover:bg-[#0a3150]'
                    : 'bg-white border border-[#d9d9d9] text-[#525252] hover:bg-gray-50'
                }`}
              >
                <TbUpload className="w-[1.125rem] h-[1.125rem] stroke-[2px]" />
                UNGGAH DOKUMEN
              </button>
            )}
      
          </div>
        )
      })}
    </div>
  )
}