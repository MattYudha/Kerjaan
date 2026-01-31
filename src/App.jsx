import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '@/stores/authStore'
import { toast } from '@/utils/toast'

import LoginFlow from './pages/LoginFlow'
import ListPersetujuan from './pages/ListPersetujuan'
import PanelOtorisasi from './pages/PanelOtorisasi'
import DataDokumen from './pages/DataDokumen'
import Toast from './components/Toast'

// wrapper component for protected routes
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

// wrapper component to block login page if user is already active
const PublicRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? <Navigate to="/" replace /> : children
}

function AppContent() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  // navigation handlers
  const handleLoginComplete = (userData) => {
    const namaUser = userData?.USER_NAME || 'User'
    toast.success(`Selamat datang kembali, ${namaUser}!`)
    navigate('/', { replace: true })
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const handleViewCase = (caseItem) => {
    // transform data before navigation (keep original logic)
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
    
    // send data via location state to keep url clean
    navigate('/detail', { state: { caseData } })
  }

  const handleOpenDocument = () => {
    navigate('/document')
  }

  const handleDownloadDocument = (doc) => {
    console.log('Download document:', doc)
    // TODO: implement document download
  }

  const handleAccessJrCare = () => {
    console.log('Access JR Care')
    // TODO: navigate to jr care
  }

  return (
    <Routes>
      <Route path="/login" element={
        <PublicRoute>
          <LoginFlow onLoginComplete={handleLoginComplete} />
        </PublicRoute>
      } />

      <Route path="/" element={
        <ProtectedRoute>
          <ListPersetujuan 
            onViewCase={handleViewCase} 
            onLogout={handleLogout} 
            user={user} 
          />
        </ProtectedRoute>
      } />

      <Route path="/detail" element={
        <ProtectedRoute>
          <PanelWrapper 
            onBack={() => navigate(-1)}
            onOpenDocument={handleOpenDocument}
            onAccessJrCare={handleAccessJrCare}
          />
        </ProtectedRoute>
      } />

      <Route path="/document" element={
        <ProtectedRoute>
          <DataDokumen
            onBack={() => navigate(-1)}
            onDownload={handleDownloadDocument}
          />
        </ProtectedRoute>
      } />

      {/* fallback to dashboard if route is unknown */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

// wrapper for panelotorisasi to get data from navigation state
const PanelWrapper = (props) => {
  const location = useLocation()
  const caseData = location.state?.caseData

  if (!caseData) return <Navigate to="/" replace />

  return <PanelOtorisasi caseData={caseData} {...props} />
}

export default function App() {
  return (
    <BrowserRouter>
      <Toast />
      <AppContent />
    </BrowserRouter>
  )
}