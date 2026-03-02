import { useNavigate } from 'react-router-dom'

// grab layout context and provider
import { LayoutContext } from '../contexts/LayoutContext'
import { LayoutProvider } from '../contexts/LayoutProvider'

// ui components
import DetailHeader from '../components/global/DetailHeader'

// import utils
import useScrollRestoration from '../utils/useScrollRestoration'

export default function DataDetailPengajuanLayout({ children }) {
  const navigate = useNavigate()
  const scrollRef = useScrollRestoration()

  // native back button handler
  const handleBack = () => {
    navigate(-1)
  }

  return (
    <LayoutProvider>
      <div className="flex flex-col h-screen w-full bg-[#f2f5ff] overflow-hidden">
        
        {/* specific header for details panel */}
        <LayoutContext.Consumer>
          {({ headerConfig }) => (
            <div className="flex-none w-full relative z-30"> 
              {/* permanently render detail header in the layout */}
              <DetailHeader 
                title={headerConfig.title || "DASI-JR"} 
                onBack={handleBack} 
              > 
                {headerConfig.content}
              </DetailHeader>
            </div>
          )}
        </LayoutContext.Consumer>

        {/* main page content */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar relative w-full"
        >
           {children}
        </div>
      </div>
    </LayoutProvider>
  )
}