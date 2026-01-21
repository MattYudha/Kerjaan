import { useState } from 'react'
import LoginFlow from './pages/LoginFlow'
import ListPersetujuan from './pages/ListPersetujuan'
import PanelOtorisasi from './pages/PanelOtorisasi'
import DataDokumen from './pages/DataDokumen'

function App() {
  const [currentScreen, setCurrentScreen] = useState('login')
  const [selectedCase, setSelectedCase] = useState(null)

  const handleLoginComplete = () => {
    setCurrentScreen('list')
  }

  const handleViewCase = (caseItem) => {
    // Transform the case data for the detail view
    const caseData = {
      registerId: caseItem.registerId,
      date: caseItem.startDate,
      registerType: 'Register Santunan',
      name: caseItem.name,
      paymentType: caseItem.paymentType,
      caseType: caseItem.type,
      status: caseItem.status,
      kejadian: {
        noLp: 'LP/B/241/1/2025',
        wilayah: 'JAKARTA BARAT',
        tkp: 'JL. LETJEN S. PARMAN, PALMERAH'
      },
      korban: {
        nik: '3174092104950001',
        usia: '29 TAHUN',
        pekerjaan: 'KARYAWAN'
      },
      perawatan: {
        namaFaskes: 'RS SUMBER WARAS JAKARTA'
      }
    }
    setSelectedCase(caseData)
    setCurrentScreen('detail')
  }

  const handleBackToList = () => {
    setCurrentScreen('list')
    setSelectedCase(null)
  }

  const handleBackToDetail = () => {
    setCurrentScreen('detail')
  }

  const handleLogout = () => {
    setCurrentScreen('login')
    setSelectedCase(null)
  }

  const handleOpenDocument = () => {
    setCurrentScreen('document')
  }

  const handleDownloadDocument = (doc) => {
    console.log('Download document:', doc)
    // TODO: Implement document download
  }

  const handleAccessJrCare = () => {
    console.log('Access JR Care')
    // TODO: Navigate to JR Care
  }

  if (currentScreen === 'login') {
    return <LoginFlow onLoginComplete={handleLoginComplete} />
  }

  if (currentScreen === 'detail') {
    return (
      <PanelOtorisasi
        caseData={selectedCase}
        onBack={handleBackToList}
        onOpenDocument={handleOpenDocument}
        onAccessJrCare={handleAccessJrCare}
      />
    )
  }

  if (currentScreen === 'document') {
    return (
      <DataDokumen
        onBack={handleBackToDetail}
        onDownload={handleDownloadDocument}
      />
    )
  }

  return (
    <ListPersetujuan
      onViewCase={handleViewCase}
      onLogout={handleLogout}
    />
  )
}

export default App
