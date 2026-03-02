import { useState, useEffect, useLayoutEffect, useContext, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// import router path
import { routePath } from '../../router/routePath'

// import layout context
import { LayoutContext } from '../../contexts/LayoutContext'

// import global components
import SearchBar from '../../components/global/SearchBar'
import StatusDropdown from '../../components/global/StatusDropdown'
import DatePickerModal from '../../components/global/DatePickerModal'
import Pagination from '../../components/global/Pagination'

// import approval components
import ApprovalCaseCardRegister from '../../components/approval/register/ApprovalCaseCardRegister'
import ApprovalCaseCardJrCare from '../../components/approval/jrcare/ApprovalCaseCardJrCare'
import ApprovalCaseCardPengajuan from '../../components/approval/pengajuan/ApprovalCaseCardPengajuan'
import ApprovalCaseCardGL from '../../components/approval/gl/ApprovalCaseCardGL'
import ApprovalConfirmationModalJrCare from '../../components/approval/jrcare/ApprovalConfirmationModalJrCare'

// import state stores
import useApprovalStore from '../../stores/approvalStore'
import useAuthStore from '../../stores/authStore' 

// import icons
import { TbCalendar, TbCalendarSearch } from 'react-icons/tb'

// import dummy data
import { STATIC_STATUS_OPTIONS_APPROVAL, DUMMY_GL, DUMMY_JRCARE, DUMMY_PENGAJUAN } from '../../services/data/dummyData'

function formatDate(date) {
  if (!date) return ''
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear().toString().slice(-2)
  return `${day}/${month}/${year}`
}

function formatForApi(date) {
  if (!date) return ''
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

const ITEMS_PER_PAGE = 8

export default function ListApproval({ onViewCase }) {
  const navigate = useNavigate();
  const { updateHeader } = useContext(LayoutContext)
  
  const { user } = useAuthStore()
  // const { cases, isLoading, fetchCases } = useApprovalStore()
  const { cases, isLoading, fetchCases, savedFilters, setSavedFilters, savedScroll, setSavedScroll } = useApprovalStore()
  const { startDate, endDate, statusFilter, searchValue } = savedFilters;

  // create a ref to mark the top of the component
  const topRef = useRef(null)

  // const [startDate, setStartDate] = useState(null)
  // const [endDate, setEndDate] = useState(null)
  const [activeDatePicker, setActiveDatePicker] = useState(null)
  // const [searchValue, setSearchValue] = useState('')
  // const [statusFilter, setStatusFilter] = useState('') 

  const [showJrModal, setShowJrModal] = useState(false)
  const [selectedJrCase, setSelectedJrCase] = useState(null)

  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    setCurrentPage(1)
  }, [searchValue, statusFilter, startDate, endDate])


  // effect to scroll to top whenever page changes
  useEffect(() => {
    if (topRef.current) {
      // scroll the invisible topRef div into view
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      // fallback just in case
      window.scrollTo({ top: savedScroll, behavior: 'instant' });
      return () => {
        setSavedScroll(window.scrollY);
      };
    }
  }, [currentPage])


  useEffect(() => {
    if (statusFilter.startsWith('REG_') && startDate && endDate && user?.ATTRIBUTE1) {
      const apiTglAwal = formatForApi(startDate)
      const apiTglAkhir = formatForApi(endDate)
      fetchCases(user.ATTRIBUTE1, apiTglAwal, apiTglAkhir)
    }
  }, [startDate, endDate, statusFilter, user?.ATTRIBUTE1, fetchCases]) 

  const handleSearch = (e) => setSavedFilters({ searchValue: e.target.value })
  const handleClearSearch = () => setSavedFilters({ searchValue: '' })
  const handleStatusChange = (value) => setSavedFilters({ statusFilter: value })

  let sourceData = [];
  if (statusFilter.startsWith('REG_')) {
    sourceData = cases;
  } else if (statusFilter.startsWith('JR_')) {
    sourceData = DUMMY_JRCARE;
  } else if (statusFilter.startsWith('AJU_')) {
    sourceData = DUMMY_PENGAJUAN;
  } else if (statusFilter.startsWith('GL_')) {
    sourceData = DUMMY_GL;
  }

  const filteredCases = sourceData.filter((caseItem) => {
    if (searchValue) {
      const searchLower = searchValue.toLowerCase()
      const itemName = (caseItem.name || caseItem.namaKorban || '').toLowerCase()
      const itemId = (caseItem.registerId || '').toLowerCase()
      
      const matchesSearch = itemId.includes(searchLower) || itemName.includes(searchLower)
      if (!matchesSearch) return false
    }

    if (statusFilter === 'REG_PROSES' || statusFilter === 'GL_OTORISASI') {
      if (!caseItem.showProses) return false
    }

    return true
  })

  const totalPages = Math.ceil(filteredCases.length / ITEMS_PER_PAGE)
  const paginatedCases = filteredCases.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  useLayoutEffect(() => {
    updateHeader(
      'Approval Santunan', 
      <>
        <SearchBar value={searchValue} onChange={handleSearch} onClear={handleClearSearch} />
        <div className="flex items-stretch gap-[0.5rem] mt-[0.5rem]">
          <div className="flex-[2] w-full flex bg-white/10 border-[0.0125rem] border-[#e0e1e1] rounded-[0.5rem] overflow-hidden">
            <button 
              onClick={() => setActiveDatePicker('start')} 
              className="flex-1 px-[0.75rem] py-[0.5rem] flex items-center justify-between gap-[0.5rem] hover:bg-white/5 transition-colors"
            >
              <span className="text-[0.625rem] text-[#bed0ff] truncate text-left">
                {startDate ? formatDate(startDate) : 'Tgl Awal'}
              </span>
              <TbCalendar className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0"/>
            </button>
            <div className="w-[0.0625rem] bg-[#e0e1e1] opacity-30 my-[0.375rem]"></div>
            <button 
              onClick={() => setActiveDatePicker('end')} 
              className="flex-1 px-[0.75rem] py-[0.5rem] flex items-center justify-between gap-[0.5rem] hover:bg-white/5 transition-colors"
            >
              <span className="text-[0.625rem] text-[#bed0ff] truncate text-left">
                {endDate ? formatDate(endDate) : 'Tgl Akhir'}
              </span>
              <TbCalendarSearch className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0" />
            </button>
          </div>
          <div className="w-[11.5rem]">
             <StatusDropdown 
               value={statusFilter} 
               options={STATIC_STATUS_OPTIONS_APPROVAL} 
               placeholder="Semua Status" 
               onChange={handleStatusChange} 
               variant="dark" 
             />
          </div>
        </div>
      </>
    )
  }, [searchValue, startDate, endDate, statusFilter, updateHeader])

  return (
    <div className="w-full min-h-full bg-[#f2f5ff] flex flex-col relative">
      {/* invisible element to serve as the scroll-to-top anchor */}
      <div ref={topRef} className="absolute top-0 left-0 w-full h-0 opacity-0 pointer-events-none" />

      {/* added pb-6 so the list doesn't get covered completely by the sticky footer */}
      <div className="flex flex-col gap-[1.25rem] pt-[1.25rem] pb-6 flex-1">
        
        <div className="px-[2.25rem] flex items-center justify-between">
          <span className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395]">
            ANTREAN BERKAS
          </span>
          <div className="bg-white rounded-[0.25rem] px-[0.25rem] py-[0.25rem]">
            <span className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395]">
              {(isLoading && statusFilter.startsWith('REG_')) ? '...' : filteredCases.length} RECORDS
            </span>
          </div>
        </div>

        <div className="px-[1.25rem] flex flex-col gap-[1.25rem]">
          {!statusFilter || !startDate || !endDate ? (
             <div className="bg-white rounded-[0.75rem] shadow-sm p-[2rem] text-center text-[#8f9395]">
               Silahkan pilih Periode Tanggal dan Status untuk menampilkan data.
            </div>
          ) : (isLoading && statusFilter.startsWith('REG_')) ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-[#004c98] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : paginatedCases.length === 0 ? (
            <div className="bg-white rounded-[0.75rem] shadow-sm p-[2rem] text-center text-[#8f9395]">
               Data tidak ditemukan.
            </div>
          ) : (
            paginatedCases.map((caseItem) => {
              if (statusFilter.startsWith('REG_')) {
                return (
                  <ApprovalCaseCardRegister
                    key={caseItem.id}
                    {...caseItem}
                    onViewClick={() => navigate(routePath.APPROVAL_DETAIL_REGISTER, { state: { ...caseItem, caseData: caseItem }})}
                    onProsesClick={() => navigate(routePath.APPROVAL_DETAIL_REGISTER, { state: { ...caseItem, caseData: caseItem }})}
                    onDokumenRegisterClick={() => navigate(routePath.KELENGKAPAN_DOKUMEN_REGISTER, { state: { ...caseItem, caseData: caseItem}})}
                  />
                )
              } 
              else if (statusFilter.startsWith('JR_')) {
                return (
                  <ApprovalCaseCardJrCare
                    key={caseItem.id}
                    {...caseItem}
                    onConfirm={() => {
                        setSelectedJrCase(caseItem); 
                        setShowJrModal(true);        
                    }}
                  />
                )
              } 
              else if (statusFilter.startsWith('AJU_')) {
                return (
                  <ApprovalCaseCardPengajuan
                    key={caseItem.id}
                    {...caseItem}
                    onViewClick={() => navigate(routePath.APPROVAL_DETAIL_PENGAJUAN, { state: { ...caseItem, caseData: caseItem }})}
                    onProsesClick={() => navigate(routePath.APPROVAL_DETAIL_PENGAJUAN, { state: { ...caseItem, caseData: caseItem }})}
                  />
                )
              } 
              else if (statusFilter.startsWith('GL_')) {
                return (
                  <ApprovalCaseCardGL
                    key={caseItem.id}
                    {...caseItem}
                    onViewClick={() => navigate(routePath.APPROVAL_DETAIL_GL)}
                    onProsesClick={() => navigate(routePath.APPROVAL_DETAIL_GL, { state: { ...caseItem } })}
                  />
                )
              }
              return null;
            })
          )}
        </div>
      </div>

      <div className="sticky bottom-0 z-40 mt-auto flex flex-col shadow-[0_-4px_15px_rgba(0,0,0,0.04)]">
        {/* Pagination */}
        <div className="bg-white px-[1.5rem] flex items-center justify-between">
          <Pagination
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={(page) => setCurrentPage(page)} 
          />
        </div>
      </div>

      {/* modals */}
      <DatePickerModal
        isOpen={activeDatePicker !== null}
        onClose={() => setActiveDatePicker(null)}
        onSelect={(date) => {
          // update to zuztand
          if (activeDatePicker === 'start') {
             setSavedFilters({ startDate: date });
          } else if (activeDatePicker === 'end') {
             setSavedFilters({ endDate: date });
          }
          setActiveDatePicker(null);
        }}
        selectedDate={activeDatePicker === 'start' ? startDate : endDate}
        title={activeDatePicker === 'start' ? "Pilih Tanggal Awal" : "Pilih Tanggal Akhir"}
      />

      <ApprovalConfirmationModalJrCare
        show={showJrModal}
        onClose={() => setShowJrModal(false)}
        onDetailClick={() => navigate(routePath.DATA_DETAIL_PENGAJUAN)}
        onDokumenClick={() => navigate(routePath.DATA_DOKUMEN)}
      />
    </div>
  )
}