import { useLayoutEffect, useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// import router path
import { routePath } from '../../router/routePath'

// import layout context
import { LayoutContext } from '../../contexts/LayoutContext'

// import approval - pengajuan components
import ApprovalCaseInfoCardPengajuan from '../../components/approval/pengajuan/ApprovalCaseInfoCardPengajuan'
import ApprovalStatusBadgePengajuan from '../../components/approval/pengajuan/ApprovalStatusBadgePengajuan'
import ApprovalFormProcessPengajuan from '../../components/approval/pengajuan/ApprovalFormProcessPengajuan'
import ApprovalSantunanCard from '../../components/approval/pengajuan/ApprovalSantunanCard'

// import global components
import DisposisiCard from '../../components/global/DisposisiCard'
import AksiDokumenCard from '../../components/global/AksiDokumenCard'
import ModalConfirmation from '../../components/global/ModalConfirmation'
import Button from '../../components/global/Button'

// import toast
import { toast } from '../../utils/toast'

// import store
import useApprovalStore from '../../stores/approvalStore'
import useAuthStore from '../../stores/authStore'

export default function DetailApprovalPengajuan() {
  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)
  useLayoutEffect(() => {
    // update the global header title when this mounts
    updateHeader(
      'Approval Santunan', 
    )
  }, [updateHeader])
  // -- end of header setup

  const [showModal, setShowModal] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [formDataToSubmit, setFormDataToSubmit] = useState(null)

  const { user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  const caseData = location.state?.caseData || {}
  const showProses = caseData.statusProses === 'SA' ? true : false 

  const {
    fetchDataApproveSantunan, dataApproveSantunan,
    fetchDetailCurrentPaymentSantunan, dataCurrentPaymentSantunan,
    fetchDetailResumeCrBayarSantunan, dataResumeCrBayarSantunan,
    fetchDetailAkumulasiSantunan, dataAkumulasiSantunan,
    fetchDetailListDispoSantunan, dataListDispoSantunan,
    submitApproveSantunan,
  } = useApprovalStore()

  useEffect(() => {
    if (!caseData || Object.keys(caseData).length === 0) {
      setIsPageLoading(false);
      return;
    }

    const loadData = async () => {
      setIsPageLoading(true);
      const idKorban = caseData?.idKorbanKecelakaan || ''
      const noBerkas = caseData?.noBerkas || ''

      try {
        await Promise.all([
          fetchDataApproveSantunan(idKorban, noBerkas),
          fetchDetailCurrentPaymentSantunan(noBerkas),
          fetchDetailResumeCrBayarSantunan(noBerkas),
          fetchDetailAkumulasiSantunan(noBerkas),
          fetchDetailListDispoSantunan(noBerkas)
        ]);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setIsPageLoading(false);
      }
    };

    loadData();

  }, [caseData]);

  const handleProsesApproval = async () => {
    setShowModal(false) 
    
    // Susun payload sesuai dengan parameter fungsi submitApproveSantunan
    const payload = {
      noBerkas: dataApproveSantunan?.noBerkas || caseData?.noBerkas || '',
      statusApprove: formDataToSubmit?.prosesPengajuan || '',
      disposisi: formDataToSubmit?.disposisi || '',
      timer: '', // Kosongkan atau isi sesuai kebutuhan backend
      activeUserId: user?.attribute1 || 'SYSTEM',
      activeUserLvl: user?.level_kantor || '1',
    }
    
    const result = await submitApproveSantunan(payload)

    if (result.success) {
      toast.success(result.message)
      navigate(-1) 
    } else {
      toast.error(
        <div className="whitespace-pre-line leading-relaxed text-[0.875rem]">
          {result.message}
        </div>,
        { duration: 5000 }
      )
    }
  }

  // mapping data
  const dataCurrentPaymentClean = (dataCurrentPaymentSantunan || [])
    .map(item => ({
      label: item.columns,
      value: item.cols
    }))
  
  const dataResumeCrBayarClean = (dataResumeCrBayarSantunan || [])
    .map(item => ({
      label: item.columns,
      value: item.cols
    }))
  
  const dataAkumulasiClean = (dataAkumulasiSantunan || [])
    .map(item => ({
      label: item.cidera,
      value: item.total,
      subvalue: item.akumulasi
    }))
  
  const dataListDispoClean = (dataListDispoSantunan || [])
    .map(item => ({
      role: item.dariDesc,
      msg: item.disposisi,
      date: item.tglDisposisi
    }))

  if (isPageLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-[#004c98] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div>
      {/* main content wrapper */}
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* render the main case info card */}
        <ApprovalCaseInfoCardPengajuan
          {...dataApproveSantunan}
          cideraDesc={caseData.cideraDesc}
        />

        {/* render the status badge */}
        <ApprovalStatusBadgePengajuan 
          {...caseData} 
        />

        {/* santunan card (Bisa disesuaikan props-nya jika komponen ini butuh data) */}
        <ApprovalSantunanCard
          dataResumeCrBayar={dataResumeCrBayarClean}
          dataCurrentPayment={dataCurrentPaymentClean} 
          dataAkumulasi={dataAkumulasiClean}
        />

        {/* display disposition notes/history */}
        <DisposisiCard
          data={dataListDispoClean}
        />

        {/* document actions like view/download */}
        <AksiDokumenCard
          onDataDetailPengajuanClick={() => navigate(routePath.DATA_DETAIL_PENGAJUAN)}
          onDataDokumenClick={() => navigate(routePath.DATA_DOKUMEN)}
        />

        {/* the actual form for processing the approval */}
        <ApprovalFormProcessPengajuan 
          showProses={showProses}
          initialData={null}
          onSubmit={(data) => {
            setFormDataToSubmit(data)
            setShowModal(true)
          }}
        />

        {/* modal confirmation */}
        <ModalConfirmation
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          variant="warning" 
          subtitle="Anda yakin melanjutkan proses persetujuan?"
          secondaryButton={
            <Button variant="secondary" width="full" onClick={() => setShowModal(false)}>
              Batal
            </Button>
          }
          primaryButton={
            <Button 
              variant="primary" 
              width="full" 
              onClick={handleProsesApproval}
            >
              Ya, lanjutkan
            </Button>
          }
        />
      </div>
    </div>
  )
}