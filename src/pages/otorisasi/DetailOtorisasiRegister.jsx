import { useLayoutEffect, useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// import router path
import { routePath } from '../../router/routePath'

// import layout context
import { LayoutContext } from '../../contexts/LayoutContext'

// import otorisasi - register components
import OtorisasiRegisterSementaraCard from '../../components/otorisasi/register/OtorisasiRegisterSementaraCard'
import OtorisasiCaseInfoCardRegister from '../../components/otorisasi/register/OtorisasiCaseInfoCardRegister'
import OtorisasiStatusBadgeRegister from '../../components/otorisasi/register/OtorisasiStatusBadgeRegister'
import OtorisasiFormProcessRegister from '../../components/otorisasi/register/OtorisasiFormProcessRegister'

// import global components
import ModalConfirmation from '../../components/global/ModalConfirmation'
import AksiDokumenCard from '../../components/global/AksiDokumenCard'
import DisposisiCard from '../../components/global/DisposisiCard'
import Button from '../../components/global/Button'

import { toast } from '../../utils/toast'

export default function DetailOtorisasiRegister({ caseData }) {
  const[showModal, setShowModal] = useState(false)
  
  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)
  useLayoutEffect(() => {
    // update the global header title when this mounts
    updateHeader(
      'Otorisasi Santunan', 
    )
  }, [updateHeader])
  // -- end of header setup

  const navigate = useNavigate();
  const location = useLocation();

  const routerState = location.state.caseData || {}
  const showProses = routerState.showProses 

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

  const dummyFormData = {
    prosesPengajuan: 'selanjutnya',
    kembalikanKe: '',
    kesimpulan: 'terjamin',
    otorisasi: 'dibayar',
    jenisPembayaran: 'normal',
    tanggal: new Date(), // pakai hari ini buat contoh
    disposisi: ''
  }

  return (
      // main content wrapper
      <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
        {/* render the main case info card */}
        <OtorisasiCaseInfoCardRegister
          registerId={data.registerId}
          date={data.date}
          registerType={data.registerType}
          name={data.name}
          paymentType={data.paymentType}
          caseType={data.caseType}
        />

        {/* render the status badge */}
        <OtorisasiStatusBadgeRegister status={data.status} />

        {/* temporary register card with routing to mab */}
        <OtorisasiRegisterSementaraCard 
          onOpenPengantarMAB={() =>  navigate(routePath.DOKUMEN_MAB) }
        />

        {/* display disposition notes/history */}
        <DisposisiCard/>

        {/* document actions like view/download */}
        <AksiDokumenCard
          onDataDetailPengajuanClick={() => navigate(routePath.DATA_DETAIL_PENGAJUAN)}
          onDataDokumenClick={() => navigate(routePath.DATA_DOKUMEN)}
        />

        {/* the actual form for processing the approval */}
        <OtorisasiFormProcessRegister 
          showProses={showProses}
          initialData={showProses ? null : dummyFormData}
          onSubmit={() => setShowModal(true)}
        />

        <ModalConfirmation
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          variant="warning" // coba ganti ke 'info', 'success', atau 'danger'
          title="Konfirmasi Tindakan"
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
              onClick={() => {
                  setShowModal(false) 
                  toast.success('Approval Berhasil di Simpan')
                }
              }
            >
              Ya, lanjutkan
            </Button>
          }
        />
      </div>
  )
}