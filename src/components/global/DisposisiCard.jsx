import { Accordion, AccordionTab } from 'primereact/accordion'
import { FaCheck, FaRegPaperPlane } from 'react-icons/fa'

import { DUMMY_ITEMS_DISPOSISI } from '../../services/data/dummyData'

export default function DisposisiCard({ items = DUMMY_ITEMS_DISPOSISI }) {

  // custom header for the accordion
  const headerTemplate = (
    <div className="flex items-center gap-[0.75rem]">
      <div className="bg-[#fef9eb] rounded-[0.5rem] w-[2rem] h-[2rem] flex items-center justify-center">
        <FaRegPaperPlane className="w-[1.125rem] h-[1.125rem] text-[#eec572]" />
      </div>
      <span className="font-bold text-[0.875rem] text-[#525252]">
        Disposisi
      </span>
    </div>
  )

  // render icon based on specific status
  const renderStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return (
          <div className="w-[1rem] h-[1rem] rounded-full bg-[#084D8B] flex items-center justify-center z-10 relative outline-[3px] outline-[#f0f5fa]">
            <FaCheck className="w-[0.625rem] h-[0.625rem] text-white" />
          </div>
        )
      case 'current':
        return (
          <div className="w-[1rem] h-[1rem] rounded-full bg-white border-[2px] border-[#084D8B] flex items-center justify-center z-10 relative outline-[3px] outline-[#f0f5fa]">
            <div className="w-[0.375rem] h-[0.375rem] rounded-full bg-[#084D8B]" />
          </div>
        )
      default:
        return (
          <div className="w-[1rem] h-[1rem] rounded-full bg-white border-[2px] border-[#a7aaac] flex items-center justify-center z-10 relative outline-[3px] outline-[#f0f5fa]">
            <div className="w-[0.375rem] h-[0.375rem] rounded-full bg-[#a7aaac]" />
          </div>
        )
    }
  }

  return (
    <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] overflow-hidden">
      
      <Accordion activeIndex={0} pt={{ root: { className: 'border-none' } }}>
        <AccordionTab 
          header={headerTemplate}
          pt={{
            root: { className: 'border-none' },
            header: { className: 'border-none' },
            headerAction: { 
              className: 'bg-white border-none px-[1.25rem] py-[1rem] flex flex-row-reverse justify-between w-full hover:bg-gray-50 focus:shadow-none transition-colors m-0' 
            },
            headerIcon: { className: 'w-[1.25rem] h-[1.25rem] text-[#323638] ml-0' }, 
            content: { className: 'px-[1.25rem] pb-[1.25rem] pt-0 border-none bg-white' }
          }}
        >
          {/* disposition list container */}
          <div className="bg-[#f0f5fa] rounded-[0.5rem] p-[0.6rem] shadow-inner">
            
            {items.map((item, index) => {
              const isLast = index === items.length - 1
              const isCompleted = item.status === 'completed'

              return (
                <div key={item.id} className="relative pl-[2rem] pb-[1.25rem] last:pb-0">
                  
                  {/* vertical connecting line */}
                  {!isLast && (
                    <div 
                      className={`absolute left-[0.4375rem] top-[1.25rem] bottom-[-0.25rem] w-[2px] z-0 ${
                        isCompleted ? 'bg-[#084D8B]' : 'border-l-[2px] border-dashed border-[#a7aaac]'
                      }`} 
                    />
                  )}

                  {/* status icon display */}
                  <div className="absolute left-0 top-[0.125rem]">
                    {renderStatusIcon(item.status)}
                  </div>

                  {/* text content section */}
                  <div className="flex flex-col gap-[0.125rem] -mt-[0.125rem]">
                    <div className="text-[0.875rem] leading-tight">
                      <span className={`font-bold ${item.status === 'pending' ? 'text-[#a7aaac]' : 'text-[#005dba]'}`}>
                        {item.role}{' '}
                      </span>
                      <span className={`font-bold ${item.status === 'pending' ? 'text-[#a7aaac]' : 'text-[#323638]'}`}>
                        {item.action}
                      </span>
                    </div>
                    <span className="font-medium text-[0.75rem] text-[#8f9395]">
                      {item.date}
                    </span>
                  </div>

                </div>
              )
            })}

          </div>
        </AccordionTab>
      </Accordion>
      
    </div>
  )
}