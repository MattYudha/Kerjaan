import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'

// import toast for loginFlow
import { toast } from '../utils/toast'

// import route path
import { routePath } from './routePath'

// import store
import useAuthStore from '../stores/authStore'

// import layout
import MainLayout from '../layouts/MainLayout'
import DetailApprovalRegisterLayout from '../layouts/approval/DetailApprovalRegisterLayout'
import DataDokumenLayout from '../layouts/DataDokumenLayout'
import DetailMABLayout from '../layouts/DetailMABLayout'
import DetailKelengkapanDokumenRegisterLayout from '../layouts/DetailKelengkapanDokumenRegisterLayout'
import DetailApprovalPengajuanLayout from '../layouts/approval/DetailApprovalPengajuanLayout'
import DataDetailPengajuanLayout from '../layouts/DataDetailPengajuanLayout'
import DetailApprovalGLLayout from '../layouts/approval/DetailApprovalGLLayout'

// import pages
import LoginFlow from '../pages/LoginFlow'
import Home from '../pages/Home'
import ListApproval from '../pages/approval/ListApproval'
import DetailApprovalRegister from '../pages/approval/DetailApprovalRegister'
import DataDokumen from '../pages/DataDokumen'
import DetailMAB from '../pages/DetailMAB'
import DetailKelengkapanDokumenRegister from '../pages/DetailKelengkapanDokumenRegister'
import DetailApprovalPengajuan from '../pages/approval/DetailApprovalPengajuan'
import DataDetailPengajuan from '../pages/DataDetailPengajuan'
import DetailApprovalGL from '../pages/approval/DetailApprovalGL'
import ListOtorisasi from '../pages/otorisasi/ListOtorisasi'
import DetailOtorisasiRegisterLayout from '../layouts/otorisasi/DetailOtorisasiRegisterLayout'
import DetailOtorisasiRegister from '../pages/otorisasi/DetailOtorisasiRegister'
import DetailOtorisasiPengajuanLayout from '../layouts/otorisasi/DetailOtorisasiPengajuanLayout'
import DetailOtorisasiPengajuan from '../pages/otorisasi/DetailOtorisasiPengajuan'

export const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export const PublicRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  return isAuthenticated ? <Navigate to="/" replace /> : children
}

export default function AppRouter() {
  const navigate = useNavigate()

  return (
    <Routes>
      {/* === Public Route === */}
      
        {/* Login Page */}
        <Route path={routePath.LOGIN} element={
          <PublicRoute>
            <LoginFlow onLoginComplete={(user) => {
              toast.success(`Selamat datang, ${user?.USER_NAME || 'User'}!`)
              navigate('/', { replace: true })
            }} />
          </PublicRoute>
        } />

        {/* Home Page / Landing Page (based on figma design) */}
        <Route path={routePath.HOME} element={
          <ProtectedRoute>
            <MainLayout>
              <Home />
            </MainLayout>
          </ProtectedRoute>
        } />

      {/* === End of Public Route === */}

      
      {/* === Protected Route === */}

        {/* == Approval Route == */}

          {/* Page List Approval */}
          <Route path={routePath.APPROVAL_LIST} element={
            <ProtectedRoute>
              <MainLayout> 
                <ListApproval />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Page Detail Approval - GL */}
          <Route path={routePath.APPROVAL_DETAIL_GL} element={
            <ProtectedRoute>
              <DetailApprovalGLLayout>
                <DetailApprovalGL />
              </DetailApprovalGLLayout>
            </ProtectedRoute>
          } />

          {/* Page Detail Approval - Register */}
          <Route path={routePath.APPROVAL_DETAIL_REGISTER} element={
            <ProtectedRoute>
              <DetailApprovalRegisterLayout>
                <DetailApprovalRegister />
              </DetailApprovalRegisterLayout>
            </ProtectedRoute>
          } />

          {/* Page Detail Approval - Pengajuan */}
          <Route path={routePath.APPROVAL_DETAIL_PENGAJUAN} element={
            <ProtectedRoute>
              <DetailApprovalPengajuanLayout>
                <DetailApprovalPengajuan />
              </DetailApprovalPengajuanLayout>
            </ProtectedRoute>
          } />
          
        {/* == End Of Approval Route == */}


        {/* == Otorisasi Route == */}

          {/* Page List Otorisasi */}
          <Route path={routePath.OTORISASI_LIST} element={
            <ProtectedRoute>
              <MainLayout>
                <ListOtorisasi />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* Page Detail Otorisasi - Register */}
          <Route path={routePath.OTORISASI_DETAIL_REGISTER} element={
            <ProtectedRoute>
              <DetailOtorisasiRegisterLayout>
                <DetailOtorisasiRegister />
              </DetailOtorisasiRegisterLayout>
            </ProtectedRoute>
          } />

          {/* Page Detail Otorisasi - Register */}
          <Route path={routePath.OTORISASI_DETAIL_PENGAJUAN} element={
            <ProtectedRoute>
              <DetailOtorisasiPengajuanLayout>
                <DetailOtorisasiPengajuan />
              </DetailOtorisasiPengajuanLayout>
            </ProtectedRoute>
          } />

        {/* == End of Otorisasi Route */}


        {/* == Dokumen Route == */}

          {/* Page Data Detail Pengajuan */}
          <Route path={routePath.DATA_DETAIL_PENGAJUAN} element={
            <ProtectedRoute>
              <DataDetailPengajuanLayout>
                <DataDetailPengajuan />
              </DataDetailPengajuanLayout>
            </ProtectedRoute>
          } />

          {/* Page Data Dokumen */}
          <Route path={routePath.DATA_DOKUMEN} element={
            <ProtectedRoute>
              <DataDokumenLayout>
                <DataDokumen />
              </DataDokumenLayout>
            </ProtectedRoute>
          } />

          {/* Page Kelengkapan Dokumen Regsiter */}
          <Route path={routePath.KELENGKAPAN_DOKUMEN_REGISTER} element={
            <ProtectedRoute>
              <DetailKelengkapanDokumenRegisterLayout>
                <DetailKelengkapanDokumenRegister />
              </DetailKelengkapanDokumenRegisterLayout>
            </ProtectedRoute>
          } />

          {/* Page edit MAB */}
          <Route path={routePath.DOKUMEN_MAB} element={
            <ProtectedRoute>
              <DetailMABLayout>
                <DetailMAB />
              </DetailMABLayout>
            </ProtectedRoute>
          } />

        {/* == End Of Dokumen Route == */}

      {/* === End of Protected Route === */}


      {/* Default Route */}
      <Route path="*" element={<Navigate to="/page-not-found" replace />} />
    </Routes>
  )
}