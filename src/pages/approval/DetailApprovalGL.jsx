import { useLayoutEffect, useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// import layout context
import { LayoutContext } from '../../contexts/LayoutContext'

// import icons
import { TbEye } from 'react-icons/tb'

// import approval - GL components
import ApprovalCaseInfoCardGL from '../../components/approval/gl/ApprovalCaseInfoCardGL'
import ApprovalProsesJaminanCard from '../../components/approval/gl/ApprovalProsesJaminanCard'
import ApprovalHistoryJaminanCard from '../../components/approval/gl/ApprovalHistoryJaminanCard'
import ApprovalOtorisasiCard from '../../components/approval/gl/ApprovalOtorisasiCard'

// import global components
import Button from '../../components/global/Button'
import ActionFeedbackOverlay from '../../components/global/ActionFeedbackOverlay'

// import stores
import useApprovalStore from '../../stores/approvalStore'
import useAuthStore from '../../stores/authStore'

export default function DetailApprovalGL() {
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
  const [formDataToSubmit, setFormDataToSubmit] = useState(null)

  const [isPageLoading, setIsPageLoading] = useState(true)
  const [statusOtorisasi, setStatusOtorisasi] = useState('')
  const [showFeedbackOverlay, setShowFeedbackOverlay] = useState(false)

  const { user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  const caseData = location.state.caseData || {}
  const showProses = caseData.statusOto?.startsWith('OTORIZE') ? true : false 

  const {
    fetchHistoryGl, dataHistoryGl,
    fetchInfoGl, dataInfoGl,
    fetchInfoKorban, dataInfoKorban,
  } = useApprovalStore()

  useEffect(() => {
    if (!caseData) {
      setIsPageLoading(false);
      return;
    }

    const loadData = async () => {
      setIsPageLoading(true);
      const idKorban = caseData?.idKorbanKecelakaan || ''
      const idJaminan = caseData?.idJaminan || ''
      const idKantor = user?.attribute1 || ''

      try {
        await Promise.all([
          fetchHistoryGl(idKorban),
          fetchInfoGl(idJaminan, idKantor),
          fetchInfoKorban(idJaminan),
        ]);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setIsPageLoading(false);
      }
    };

    loadData();

  }, [caseData]);
  

  // const dataResumeTLClean = (dataResumeTL || [])
  //   .filter(item => item.columns !== 'ID Register')
  //   .map(item => ({
  //     label: item.columns,
  //     value: item.cols
  //   }));

  // const dataCurrentPaymentClean = (dataCurrentPayment || [])
  //   .map(item => ({
  //     label: item.columns,
  //     value: item.cols
  //   }))
  
  // const dataResumeCrBayarClean = (dataResumeCrBayar || [])
  //   .map(item => ({
  //     label: item.columns,
  //     value: item.cols
  //   }))
  
  // const dataAkumulasiClean = (dataAkumulasi || [])
  //   .map(item => ({
  //     label: item.cidera,
  //     value: item.total,
  //     subvalue: item.akumulasi
  //   }))
  
  // const dataListDispoClean = (dataListDispo || [])
  //   .map(item => ({
  //     role: item.dariDesc,
  //     msg: item.disposisi,
  //     date: item.tglDisposisi
  //   }))

  // const hasOtorizeData = dataOtorize && dataOtorize.length > 0 // check are otorize data is available
  // const dataOtorizeClean = (dataOtorize || []).reduce((acc, curr) => {
  //   const key = curr.columns
  //   const val = curr.cols
  //   if (key) acc[key] = val
  //   return acc
  // }, {})

  // // prepare the initial data for form process
  // const initialFormData = hasOtorizeData ? {
  //   prosesPengajuan:  dataOtorizeClean['prosesPengajuan'],
  //   disposisi: '', 
  // } : null

  // // lock the form if the data is available
  // const isFormActive = hasOtorizeData ? false : showProses

  // const handleProsesApproval = async () => {
  //   setShowModal(false) 
  //   const payload = {
  //     statusApprove: formDataToSubmit?.prosesPengajuan || '',
  //     disposisi: formDataToSubmit?.disposisi || '',
  //     noBerkas: dataApprove?.noBerkas || '',
  //     tlFlag: dataApprove?.tlFlag || '',
  //     noRegister: dataApprove?.noRegister || '',
  //     idTlRegister: dataApprove?.idTlRegister || '',
  //     isMab: dataApprove?.isMab || '',
  //     isiSurat: dataApprove?.isiSurat || '',
  //     activeUserId: user?.ATTRIBUTE1 || 'SYSTEM',
  //     activeUserLvl: user?.LEVEL_KANTOR || '1',
  //   }
    
  //   const result = await submitApprove(payload)
  //   if (result.success) {
  //     toast.success(result.message)
  //     navigate(-1) 
  //   } else {
  //     toast.error(
  //       <div className="whitespace-pre-line leading-relaxed text-[0.875rem]">
  //         {result.message}
  //       </div>,
  //       { duration: 5000 }
  //     )
  //   }
  // }

  if (isPageLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-[#004c98] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }


  return (
      // main content wrapper
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* render the main case info card */}
        <ApprovalCaseInfoCardGL
          {...caseData}
        />

        <ApprovalProsesJaminanCard/>

        <ApprovalHistoryJaminanCard/>

        <ApprovalOtorisasiCard
          value={statusOtorisasi} 
          onOtorisasiChange={setStatusOtorisasi}
        />

        {showProses && 
          <Button
            variant='primary'
            className='text-[1rem]'
            icon={TbEye}
            onClick={() => setShowFeedbackOverlay(true)}
          >
            Simpan
          </Button>
        }

        <ActionFeedbackOverlay
          isOpen={showFeedbackOverlay}
          variant='warning'
          title='Hampir Selesai!'
          subtitle='Setujui Penerbitan Surat Jaminan?'
          primaryButtonTitle='YA'
          secondaryButtonTitle='CEK LAGI'
          onPrimaryButtonClick={() => navigate(-1)}
          onSecondaryButtonClick={() => setShowFeedbackOverlay(false)}
        />
        
      </div>
  )
}