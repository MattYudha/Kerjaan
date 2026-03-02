import { useLayoutEffect, useContext, useState } from 'react'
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

export default function DetailApprovalGL() {
  const navigate = useNavigate()
  const location = useLocation()

  const caseData = location.state || {}
  const showSimpan = caseData.showProses || false
  console.log(showSimpan)

  const [showFeedbackOverlay, setShowFeedbackOverlay] = useState(false)

  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)
  useLayoutEffect(() => {
    // update the global header title when this mounts
    updateHeader(
      'Approval Santunan', 
    )
  }, [updateHeader])
  // -- end of header setup

  // fallback/default case data just in case nothing is passed in as props
  const data = caseData || {
    registerId: '0100-2025-001372',
    date: '20/01/25',
    registerType: 'Register Santunan',
    name: 'MUHAMMAD ABDUL HARIS',
    paymentType: 'Reimbursement',
    caseType: 'LL',
    status: 'Sub Pre-Verifikasi Korban',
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

  const [statusOtorisasi, setStatusOtorisasi] = useState('')

  return (
      // main content wrapper
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* render the main case info card */}
        <ApprovalCaseInfoCardGL/>

        <ApprovalProsesJaminanCard/>

        <ApprovalHistoryJaminanCard/>

        <ApprovalOtorisasiCard
          value={statusOtorisasi} 
          onOtorisasiChange={setStatusOtorisasi}
        />

        {showSimpan && 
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