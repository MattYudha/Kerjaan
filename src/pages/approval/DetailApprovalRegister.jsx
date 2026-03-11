import { useLayoutEffect, useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// import router path
import { routePath } from '../../router/routePath'

// import layout context
import { LayoutContext } from '../../contexts/LayoutContext'

// import approval - register components
import ApprovalCaseInfoCardRegister from '../../components/approval/register/ApprovalCaseInfoCardRegister'
import ApprovalStatusBadgeRegister from '../../components/approval/register/ApprovalStatusBadgeRegister'
import ApprovalFormProcessRegister from '../../components/approval/register/ApprovalFormProcessRegister'
import ApprovalRegisterSementaraCard from '../../components/approval/register/ApprovalRegisterSementaraCard'

// import global components
import DisposisiCard from '../../components/global/DisposisiCard'
import ModalConfirmation from '../../components/global/ModalConfirmation'
import AksiDokumenCard from '../../components/global/AksiDokumenCard'
import Button from '../../components/global/Button'

// import toast
import { toast } from '../../utils/toast'

// import store
import useApprovalStore from '../../stores/approvalStore'
import useAuthStore from '../../stores/authStore'

export default function DetailApprovalRegister({}) {
  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)
  useLayoutEffect(() => {
    // update the global header title when this mounts
    updateHeader(
      'Approval Santunan', 
    )
  }, [updateHeader])
  // -- end of header setup
  
  const[showModal, setShowModal] = useState(false)
  const[isPageLoading, setIsPageLoading] = useState(true)
  const [formDataToSubmit, setFormDataToSubmit] = useState(null)

  const { user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  const caseData = location.state.caseData || {}
  const showProses = caseData.statusProses === 'SA' ? true : false 

  const {
    fetchDataApprove, dataApprove,
    fetchDetailResumeTL, dataResumeTL,
    fetchDetailCurrentPayment, dataCurrentPayment,
    fetchDetailResumeCrBayar, dataResumeCrBayar,
    fetchDetailAkumulasi, dataAkumulasi,
    fetchDetailListDispo, dataListDispo,
    fetchDetailOtorize, dataOtorize,
    submitApprove,
  } = useApprovalStore()

  useEffect(() => {
    if (!caseData) {
      setIsPageLoading(false);
      return;
    }

    const loadData = async () => {
      setIsPageLoading(true);
      const idKorban = caseData?.idKorbanKecelakaan || ''
      const idTlRegister = caseData?.idTlRegister || ''

      try {
        await Promise.all([
          fetchDataApprove(idKorban, idTlRegister),
          fetchDetailResumeTL(idTlRegister),
          fetchDetailCurrentPayment(idTlRegister),
          fetchDetailResumeCrBayar(idTlRegister),
          fetchDetailAkumulasi(idTlRegister),
          fetchDetailListDispo(idTlRegister),
          fetchDetailOtorize(idTlRegister)
        ]);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setIsPageLoading(false);
      }
    };

    loadData();

  }, [caseData]);
  
  const idRegisterItem = dataResumeTL?.find(item => item.columns === 'ID Register');
  const idRegisterValue = idRegisterItem ? idRegisterItem.cols : '-';

  const dataResumeTLClean = (dataResumeTL || [])
    .filter(item => item.columns !== 'ID Register')
    .map(item => ({
      label: item.columns,
      value: item.cols
    }));

  const dataCurrentPaymentClean = (dataCurrentPayment || [])
    .map(item => ({
      label: item.columns,
      value: item.cols
    }))
  
  const dataResumeCrBayarClean = (dataResumeCrBayar || [])
    .map(item => ({
      label: item.columns,
      value: item.cols
    }))
  
  const dataAkumulasiClean = (dataAkumulasi || [])
    .map(item => ({
      label: item.cidera,
      value: item.total,
      subvalue: item.akumulasi
    }))
  
  const dataListDispoClean = (dataListDispo || [])
    .map(item => ({
      role: item.dariDesc,
      msg: item.disposisi,
      date: item.tglDisposisi
    }))

  const hasOtorizeData = dataOtorize && dataOtorize.length > 0 // check are otorize data is available
  const dataOtorizeClean = (dataOtorize || []).reduce((acc, curr) => {
    const key = curr.columns
    const val = curr.cols
    if (key) acc[key] = val
    return acc
  }, {})

  // prepare the initial data for form process
  const initialFormData = hasOtorizeData ? {
    prosesPengajuan:  dataOtorizeClean['prosesPengajuan'],
    disposisi: '', 
  } : null

  // lock the form if the data is available
  const isFormActive = hasOtorizeData ? false : showProses

  const handleProsesApproval = async () => {
    setShowModal(false) 
    const payload = {
      statusApprove: formDataToSubmit?.prosesPengajuan || '',
      disposisi: formDataToSubmit?.disposisi || '',
      noBerkas: dataApprove?.noBerkas || '',
      tlFlag: dataApprove?.tlFlag || '',
      noRegister: dataApprove?.noRegister || '',
      idTlRegister: dataApprove?.idTlRegister || '',
      isMab: dataApprove?.isMab || '',
      isiSurat: dataApprove?.isiSurat || '',
      activeUserId: user?.attribute1 || 'SYSTEM',
      activeUserLvl: user?.levelKantor || '1',
    }
    
    const result = await submitApprove(payload)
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

  if (isPageLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-[#004c98] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (    
    <>      
      {/* main content wrapper */}
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* case info card */}
        <ApprovalCaseInfoCardRegister
          {...dataApprove}
          cideraDesc={caseData.cideraDesc}
        />

        {/* status badge */}
        <ApprovalStatusBadgeRegister 
          {...caseData} 
        />

        {/* register sementara card */}
        <ApprovalRegisterSementaraCard
          idRegister={idRegisterValue}
          dataResumeTL={dataResumeTLClean}
          dataResumeCrBayar={dataResumeCrBayarClean}
          dataCurrentPayment={dataCurrentPaymentClean} 
          dataAkumulasi={dataAkumulasiClean}
          onOpenPengantarMAB={dataApprove.isMab === 'N' ? 
            null : () => navigate(routePath.DOKUMEN_MAB, { state: { caseData: dataApprove }})
          }
        />

        {/* display disposition notes/history */}
        <DisposisiCard
          data={dataListDispoClean}
        />

        {/* document actions */}
        <AksiDokumenCard
          onDataDetailPengajuanClick={() => navigate(routePath.DATA_DETAIL_PENGAJUAN)}
          onDataDokumenClick={() => navigate(routePath.DATA_DOKUMEN)}
        />

        {/* form for processing the approval */}
        <ApprovalFormProcessRegister 
          showProses={isFormActive}
          initialData={initialFormData}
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
    </>
  )
}