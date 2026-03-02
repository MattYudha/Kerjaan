import { TbChevronLeft, TbChevronRight } from 'react-icons/tb'

export default function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) {
  // if there’s only one page or less, don’t show the pagination
  if (totalPages <= 1) return null

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1)
  }

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1)
  }

  return (
    <div className="flex items-center justify-between w-full py-[1.25rem] border-t border-gray-200">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`flex items-center gap-1.5 font-bold text-[0.875rem] transition-colors ${
          currentPage === 1 
            ? 'text-[#cfd0d1] cursor-not-allowed' 
            : 'text-[#8f9395] hover:text-[#004c98]'
        }`}
      >
        <TbChevronLeft className="w-4 h-4 stroke-[2px]" /> Previous
      </button>

      {/* dot indicators */}
      <div className="flex items-center gap-2.5">
        {Array.from({ length: totalPages }).map((_, index) => {
          const pageNum = index + 1
          const isActive = pageNum === currentPage
          
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`transition-all duration-300 ease-out ${
                isActive
                  ? 'w-[1.5rem] h-[0.35rem] rounded-full bg-[#004c98]' // active pill
                  : 'w-[0.45rem] h-[0.45rem] rounded-full bg-[#d1d5db] hover:bg-[#8f9395]' // inactive dot
              }`}
              aria-label={`Go to page ${pageNum}`}
            />
          )
        })}
      </div>

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`flex items-center gap-1.5 font-bold text-[0.875rem] transition-colors ${
          currentPage === totalPages 
            ? 'text-[#cfd0d1] cursor-not-allowed' 
            : 'text-[#8f9395] hover:text-[#004c98]'
        }`}
      >
        Next <TbChevronRight className="w-4 h-4 stroke-[2px]" />
      </button>
    </div>
  )
}