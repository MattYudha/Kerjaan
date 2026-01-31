import { useState } from 'react'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import CaseCard from '../components/CaseCard'
import Dropdown from '../components/Dropdown'
import DatePickerModal from '../components/DatePickerModal'
import SideMenu from '../components/SideMenu'
import NotificationPanel from '../components/NotificationPanel'
import { CalendarIcon } from '../components/Icons'

// Status options for filter
const STATUS_OPTIONS = [
  { value: '', label: 'Semua Status' },
  { value: 'sub-pre-verifikasi', label: 'Sub Pre-Verifikasi Korban' },
  { value: 'otorisasi-cabang', label: 'Otorisasi Cabang' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'ditolak', label: 'Ditolak' }
]

// Sample data matching the Figma design
const sampleCases = [
  {
    id: 1,
    registerId: '0100-2025-001372',
    startDate: '20/01/25',
    endDate: '21/01/25',
    type: 'LL',
    name: 'MUHAMMAD ABDUL HARIS',
    status: 'Sub Pre-Verifikasi Korban',
    statusValue: 'sub-pre-verifikasi',
    paymentType: 'Reimbursement',
    showJrCare: true
  },
  {
    id: 2,
    registerId: '0100-2025-001371',
    startDate: '20/01/25',
    endDate: '21/01/25',
    type: 'LL',
    name: 'NURFALAH',
    status: 'Sub Pre-Verifikasi Korban',
    statusValue: 'sub-pre-verifikasi',
    paymentType: 'Direct Payment',
    showJrCare: true
  },
  {
    id: 3,
    registerId: '0100-2025-001370',
    startDate: '20/01/25',
    endDate: '21/01/25',
    type: 'LL',
    name: 'SUKAMTO',
    status: 'Sub Pre-Verifikasi Korban',
    statusValue: 'sub-pre-verifikasi',
    paymentType: 'Direct Payment',
    showJrCare: true
  },
  {
    id: 4,
    registerId: '0100-2025-001369',
    startDate: '20/01/25',
    endDate: '21/01/25',
    type: 'MD',
    name: 'AHMAD RIYADI',
    status: 'Otorisasi Cabang',
    statusValue: 'otorisasi-cabang',
    paymentType: 'Santunan',
    showJrCare: false
  }
]

function formatDate(date) {
  if (!date) return ''
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear().toString().slice(-2)
  return `${day}/${month}/${year}`
}

export default function ListPersetujuan({ onViewCase, onLogout, user }) {
  // Search state
  const [searchValue, setSearchValue] = useState('')

  // Filter states
  const [dateFilter, setDateFilter] = useState(null)
  const [statusFilter, setStatusFilter] = useState('')

  // Modal/Panel states
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)

  const handleSearch = (e) => {
    setSearchValue(e.target.value)
  }

  const handleClearSearch = () => {
    setSearchValue('')
  }

  const handleDateSelect = (date) => {
    setDateFilter(date)
  }

  const handleStatusChange = (value) => {
    setStatusFilter(value)
  }

  const handleViewClick = (caseItem) => {
    console.log('View clicked:', caseItem.registerId)
    onViewCase?.(caseItem)
  }

  const handleJrCareClick = (caseItem) => {
    console.log('JR Care clicked:', caseItem.registerId)
    // TODO: Navigate to JR Care
  }

  const handleMenuItemClick = (itemId) => {
    console.log('Menu item clicked:', itemId)
    if (itemId === 'logout') {
      onLogout?.()
    }
  }

  const handleNotificationClick = (notification) => {
    console.log('Notification clicked:', notification.id)
    setIsNotificationOpen(false)
  }

  // Filter cases based on search and filters
  const filteredCases = sampleCases.filter((caseItem) => {
    // Search filter
    if (searchValue) {
      const searchLower = searchValue.toLowerCase()
      const matchesSearch =
        caseItem.registerId.toLowerCase().includes(searchLower) ||
        caseItem.name.toLowerCase().includes(searchLower)
      if (!matchesSearch) return false
    }

    // Status filter
    if (statusFilter && caseItem.statusValue !== statusFilter) {
      return false
    }

    // Date filter (match start date)
    if (dateFilter) {
      const filterDateStr = formatDate(dateFilter)
      if (caseItem.startDate !== filterDateStr) {
        return false
      }
    }

    return true
  })

  const displayUserName = user?.USER_NAME || user?.LOGIN || 'User'

  return (
    <div className="min-h-screen bg-[#f2f5ff]">
      {/* Header with search and filters */}
      <Header
        title="OTORISASI"
        onNotificationClick={() => setIsNotificationOpen(true)}
        onMenuClick={() => setIsMenuOpen(true)}
      >
        <SearchBar
          value={searchValue}
          onChange={handleSearch}
          onClear={handleClearSearch}
        />

        {/* Filter row */}
        <div className="flex gap-[0.5rem]">
          {/* Date filter button */}
          <button
            onClick={() => setIsDatePickerOpen(true)}
            className="flex-1 bg-white/10 border-[0.0125rem] border-[#e0e1e1] rounded-[0.5rem] px-[0.75rem] py-[0.25rem] flex items-center gap-[0.5rem]"
          >
            <span className="flex-1 font-['Inter'] text-[0.625rem] text-[#bed0ff] leading-[0.75rem] tracking-[-0.00125rem] text-left truncate">
              {dateFilter ? formatDate(dateFilter) : 'Date'}
            </span>
            <CalendarIcon className="w-[1rem] h-[1rem] text-[#bed0ff] shrink-0" />
          </button>

          {/* Status dropdown */}
          <Dropdown
            value={statusFilter}
            options={STATUS_OPTIONS}
            placeholder="Semua Status"
            onChange={handleStatusChange}
            variant="dark"
          />
        </div>
      </Header>

      {/* Content */}
      <div className="flex flex-col gap-[1.25rem] pt-[1.25rem]">
        {/* Queue header */}
        <div className="px-[2.25rem] flex items-center justify-between">
          <span className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395] leading-[0.75rem] tracking-[-0.00125rem]">
            ANTREAN BERKAS
          </span>
          <div className="bg-white rounded-[0.25rem] px-[0.25rem] py-[0.25rem]">
            <span className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395] leading-[0.75rem] tracking-[-0.00125rem]">
              {filteredCases.length} RECORDS
            </span>
          </div>
        </div>

        {/* Case cards list */}
        <div className="px-[1.25rem] pb-[1.25rem] flex flex-col gap-[1.25rem]">
          {filteredCases.length === 0 ? (
            <div className="bg-white rounded-[0.75rem] shadow-sm p-[2rem] text-center">
              <span className="text-[2rem] block mb-[0.5rem]">📭</span>
              <p className="font-['Inter'] text-[0.875rem] text-[#8f9395]">
                Tidak ada berkas ditemukan
              </p>
              <p className="font-['Inter'] text-[0.75rem] text-[#a7aaac] mt-[0.25rem]">
                Coba ubah filter pencarian
              </p>
            </div>
          ) : (
            filteredCases.map((caseItem) => (
              <CaseCard
                key={caseItem.id}
                registerId={caseItem.registerId}
                startDate={caseItem.startDate}
                endDate={caseItem.endDate}
                type={caseItem.type}
                name={caseItem.name}
                status={caseItem.status}
                paymentType={caseItem.paymentType}
                showJrCare={caseItem.showJrCare}
                onViewClick={() => handleViewClick(caseItem)}
                onJrCareClick={() => handleJrCareClick(caseItem)}
              />
            ))
          )}
        </div>
      </div>

      {/* Date Picker Modal */}
      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        onSelect={handleDateSelect}
        selectedDate={dateFilter}
        title="Pilih Tanggal"
      />

      {/* Side Menu */}
      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onMenuItemClick={handleMenuItemClick}
        userName={displayUserName}
        userRole={user?.LEVEL_KANTOR}
      />

      {/* Notification Panel */}
      <NotificationPanel
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        onNotificationClick={handleNotificationClick}
      />
    </div>
  )
}
