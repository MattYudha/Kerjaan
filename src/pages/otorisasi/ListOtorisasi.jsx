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
import Button from '../../components/global/Button'
import Pagination from '../../components/global/Pagination'

// import otorisasi components
import OtorisasiCaseCardRegister from '../../components/otorisasi/register/OtorisasiCaseCardRegister'
import OtorisasiCaseCardJrCare from '../../components/otorisasi/jrcare/OtorisasiCaseCardJrCare'
import OtorisasiConfirmationModalJrCare from '../../components/otorisasi/jrcare/OtorisasiConfirmationModalJrCare'
import OtorisasiCaseCardPengajuan from '../../components/otorisasi/pengajuan/OtorisasiCaseCardPengajuan'
import OtorisasiPersetujuanOverlay from '../../components/otorisasi/pengajuan/OtorisasiPersetujuanOverlay'
import OtorisasiCaseCardPengajuanProses from '../../components/otorisasi/pengajuan/OtorisasiCaseCardPengajuanProses'
import StickyBottomBar from '../../components/global/StickyBottomBar'

// import state stores
import useApprovalStore from '../../stores/approvalStore'
import useAuthStore from '../../stores/authStore' 

// import icons
import { TbCalendar, TbCalendarSearch, TbCheckbox } from 'react-icons/tb'

// import helpers
import { formatDateShort, formatDateApi } from '../../utils/helpers'

// import dummy data
import { STATIC_STATUS_OPTIONS_OTORISASI, DUMMY_GL, DUMMY_JRCARE, DUMMY_PENGAJUAN } from '../../services/data/dummyData'

const ITEMS_PER_PAGE = 8

export default function ListOtorisasi({ onViewCase }) {
  const navigate = useNavigate();
  const { updateHeader } = useContext(LayoutContext)

  const { user } = useAuthStore()
  const { cases, isLoading, fetchRegister, fetchPengajuan, fetchJrcareVerifikasi, savedFilters, setSavedFilters, savedScroll, setSavedScroll } = useApprovalStore()
  
  const { startDate, endDate, statusFilter, searchValue } = savedFilters;

  // create a ref to mark the top of the component
  const topRef = useRef(null)
  
  const [activeDatePicker, setActiveDatePicker] = useState(null)
  const [showJrModal, setShowJrModal] = useState(false)
  const [selectedJrCase, setSelectedJrCase] = useState(null)

  const [selectedCases, setSelectedCases] = useState([])
  const [showPersetujuanOverlay, setShowPersetujuanOverlay] = useState(false)

  const [currentPage, setCurrentPage] = useState(1)
  
  useEffect(() => {
    setCurrentPage(1)
    setSelectedCases([]) // reset the checkboxes every time the filter or page changes so they don’t get mixed up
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

  // start to call available api
  useEffect(() => {
      if (startDate && endDate && user?.ATTRIBUTE1) {
        const apiTglAwal = formatDateApi(startDate);
        const apiTglAkhir = formatDateApi(endDate);
        const apiUsername = user?.USER_NAME || user?.LOGIN || '';
        const kodeKantor = user?.ATTRIBUTE1;
  
        if (statusFilter.startsWith('REG_')) {
          fetchRegister(kodeKantor, apiTglAwal, apiTglAkhir);
        } 
        else if (statusFilter.startsWith('AJU_')) {
          fetchPengajuan(kodeKantor, apiTglAwal, apiTglAkhir, apiUsername);
        } 
        else if (statusFilter === 'JR_VERIF') {
          fetchJrcareVerifikasi(kodeKantor, apiTglAwal, apiTglAkhir);
        }
      }
  }, [startDate, endDate, statusFilter, user, fetchRegister, fetchPengajuan, fetchJrcareVerifikasi])
    
  const handleSearch = (e) => setSavedFilters({ searchValue: e.target.value })
  const handleClearSearch = () => setSavedFilters({ searchValue: '' })
  const handleStatusChange = (value) => setSavedFilters({ statusFilter: value })

  const handleToggleCheck = (caseItem, isChecked) => {
    if (isChecked) {
      setSelectedCases(prev => [...prev, caseItem])
    } else {
      setSelectedCases(prev => prev.filter(item => item.id !== caseItem.id))
    }
  }

  const handleSimpanPersetujuan = (data) => {
    console.log("Data disetujui:", data)
    // call api here & close the overlay
    setShowPersetujuanOverlay(false)
    setSelectedCases([]) // clear the checkbox when success
  }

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

    if (statusFilter === 'REG_PROSES' || statusFilter === 'GL_OTORISASI' || statusFilter === 'AJU_PROSES') {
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
      'Otorisasi Santunan', 
      <>
        <SearchBar value={searchValue} onChange={handleSearch} onClear={handleClearSearch} />
        <div className="flex items-stretch gap-[0.5rem] mt-[0.5rem]">
          <div className="flex-[2] w-full flex bg-white/10 border-[0.0125rem] border-[#e0e1e1] rounded-[0.5rem] overflow-hidden">
            <button 
              onClick={() => setActiveDatePicker('start')} 
              className="flex-1 px-[0.75rem] py-[0.5rem] flex items-center justify-between gap-[0.5rem] hover:bg-white/5 transition-colors"
            >
              <span className="text-[0.625rem] text-[#bed0ff] truncate text-left">
                {startDate ? formatDateShort(startDate) : 'Tgl Awal'}
              </span>
              <TbCalendar className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0"/>
            </button>
            <div className="w-[0.0625rem] bg-[#e0e1e1] opacity-30 my-[0.375rem]"></div>
            <button 
              onClick={() => setActiveDatePicker('end')} 
              className="flex-1 px-[0.75rem] py-[0.5rem] flex items-center justify-between gap-[0.5rem] hover:bg-white/5 transition-colors"
            >
              <span className="text-[0.625rem] text-[#bed0ff] truncate text-left">
                {endDate ? formatDateShort(endDate) : 'Tgl Akhir'}
              </span>
              <TbCalendarSearch className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0" />
            </button>
          </div>
          <div className="w-[11.5rem]">
             <StatusDropdown 
               value={statusFilter} 
               options={STATIC_STATUS_OPTIONS_OTORISASI} 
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
              const isChecked = selectedCases.some(item => item.id === caseItem.id)
              if (statusFilter.startsWith('REG_')) {
                return (
                  <OtorisasiCaseCardRegister
                    key={caseItem.id}
                    {...caseItem}
                    onViewClick={() => navigate(routePath.OTORISASI_DETAIL_REGISTER, { state: { ...caseItem, caseData: caseItem }})}
                    onProsesClick={() => navigate(routePath.OTORISASI_DETAIL_REGISTER, { state: { ...caseItem, caseData: caseItem }})}
                    onDokumenRegisterClick={() => navigate(routePath.KELENGKAPAN_DOKUMEN_REGISTER, { state: { ...caseItem, caseData: caseItem}})}
                  />
                )
              } 
              else if (statusFilter.startsWith('JR_')) {
                return (
                  <OtorisasiCaseCardJrCare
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
                if (caseItem.status === 'proses') {
                    return (
                        <OtorisasiCaseCardPengajuanProses
                            key={caseItem.id}
                            {...caseItem}
                            checked={isChecked}
                            onCheckChange={(val) => handleToggleCheck(caseItem, val)}
                            // onViewClick={() => navigate(routePath.OTORISASI_DETAIL_PENGAJUAN, { state: { ...caseItem, caseData: caseItem }})}
                            onProsesClick={() => {
                              setSelectedCases([caseItem])
                              setShowPersetujuanOverlay(true)
                            }}
                        />
                    )
                } else {
                    return (
                        <OtorisasiCaseCardPengajuan
                            key={caseItem.id}
                            {...caseItem}
                            onViewClick={() => navigate(routePath.OTORISASI_DETAIL_PENGAJUAN, { state: { ...caseItem, caseData: caseItem }})}
                            // onProsesClick={() => navigate(routePath.OTORISASI_DETAIL_PENGAJUAN, { state: { ...caseItem, caseData: caseItem }})}
                        />
                    )
                }
              }
              return null;
            })
          )}
        </div>
      </div>

      {/* sticky bottom bar (action button & pagination) */}
      <StickyBottomBar>
        {/* Button */}
        {selectedCases.length > 0 && (
          <div className="bg-white px-[1.5rem] py-[1rem] border-t border-gray-200">
            <Button 
              width="full" 
              icon={TbCheckbox}
              onClick={() => setShowPersetujuanOverlay(true)}
            >
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm tracking-wide">PROSES PERSETUJUAN</span>
                <span className="font-medium text-[0.65rem] text-white/80">{selectedCases.length} Berkas Terpilih</span>
              </div>
            </Button>
          </div>
        )}

        {/* Pagination */}
        <div className="bg-white px-[1.5rem] flex items-center justify-between">
          <Pagination
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={(page) => setCurrentPage(page)} 
          />
        </div>
      </StickyBottomBar>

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

      <OtorisasiConfirmationModalJrCare
        show={showJrModal}
        onClose={() => setShowJrModal(false)}
        onDetailClick={() => navigate(routePath.DATA_DETAIL_PENGAJUAN)}
        onDokumenClick={() => navigate(routePath.DATA_DOKUMEN)}
      />

      <OtorisasiPersetujuanOverlay
        isOpen={showPersetujuanOverlay}
        onClose={() => setShowPersetujuanOverlay(false)}
        selectedData={selectedCases}
        onSubmit={handleSimpanPersetujuan}
      />
    </div>
  )
}