import { useLayoutEffect, useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { LayoutContext } from '../contexts/LayoutContext'

// import approval - register components
import ApprovalCaseInfoCardRegister from '../components/approval/register/ApprovalCaseInfoCardRegister'

// import global components
import UploadDokumenCard from '../components/global/UploadDokumenCard'
import UploadDokumenSlider from '../components/global/UploadDokumenSlider'
import DokumenPreview from '../components/global/DokumenPreview'
import DokumenCounter from '../components/global/DokumenCounter'

const DUMMY_LIST = [
    { title : 'Formulir Pengajuan Santunan', isRequired: true, file: { name: 'formulir_pengajuan_santunan.pdf', size: '1.2 MB' } },
    { title : 'Hasil Kunjungan Ke Rumah Sakit (Mobile Apps)', isRequired: true, file: { name: 'hasil_kunjungan_rumah_sakit.pdf', size: '0.8 MB' } },
    { title : 'Identitas Korban / Aw / Pemohon', isRequired: true, file: null },
    { title : 'Laporan Polisi', isRequired: true, file: null },
    { title : 'Surat Keterangan Kesehatan Korban', isRequired: true, file: null },
    { title : 'Surat Kuasa', isRequired: true, file: null },
    { title : 'Surat Jaminan ke Rumah Sakit', isRequired: false, file: null },
]

const DUMMY_LIST_DONE = [
    { title : 'Formulir Pengajuan Santunan', isRequired: true, file: { name: 'formulir_pengajuan_santunan.pdf', size: '1.2 MB' } },
    { title : 'Hasil Kunjungan Ke Rumah Sakit (Mobile Apps)', isRequired: true, file: { name: 'hasil_kunjungan_rumah_sakit.pdf', size: '0.8 MB' } },
    { title : 'Identitas Korban / Aw / Pemohon', isRequired: true, file: { name: 'identitas_korban.pdf', size: '2 MB' } },
    { title : 'Laporan Polisi', isRequired: true, file: { name: 'laporan_polisi.pdf', size: '4 MB' } },
    { title : 'Surat Keterangan Kesehatan Korban', isRequired: true, file: { name: 'surat_keterangan_sehat.pdf', size: '0.5 MB' } },
    { title : 'Surat Kuasa', isRequired: true, file: { name: 'surat_kuasa.pdf', size: '2.2 MB' } },
    { title : 'Surat Jaminan ke Rumah Sakit', isRequired: false, file: { name: 'jaminan_rumah_sakit.pdf', size: '1 MB' } },
]

export default function DetailKelengkapanDokumenRegister({ caseData }) {
    const [isUploadSliderOpen, setIsUploadSliderOpen] = useState(false)
    const [isPreviewOpen, setIsPreviewOpen] = useState(false)
    const [fileToPreview, setFileToPreview] = useState(null)
    
    const { updateHeader } = useContext(LayoutContext)
    // -- start of header setup
    useLayoutEffect(() => {
        // update the global header title when this mounts
        updateHeader(
        'Kelengkapan Dokumen Register', 
        )
    }, [updateHeader])
    // -- end of header setup

    const location = useLocation();

    const routerState = location.state.caseData || {}
    const showProses = routerState.showProses 

    // fallback/default case data just in case nothing is passed in as props
    const data = caseData || {
        registerId: '0200-2026-000004.P5jOs',
        date: '20/01/25',
        registerType: 'Register Santunan',
        name: 'TESTING LL',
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

    return (
        // main content wrapper
        <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
            {/* render the main case info card */}
            <ApprovalCaseInfoCardRegister
                alertMessage={null}
                registerId={data.registerId}
                date={data.date}
                registerType={data.registerType}
                name={data.name}
                paymentType={data.paymentType}
                caseType={data.caseType}
            />

            <DokumenCounter
                data={showProses ? DUMMY_LIST : DUMMY_LIST_DONE}
            />

            {/* upload card */}
            <UploadDokumenCard
                data={showProses ? DUMMY_LIST : DUMMY_LIST_DONE}
                onUpload={() => setIsUploadSliderOpen(true)}
                onView={() => {
                        setIsPreviewOpen(true)
                        setFileToPreview(null)
                    }
                }
            />

            {/* upload slider modal */}
            <UploadDokumenSlider 
                isOpen={isUploadSliderOpen} 
                onClose={() => setIsUploadSliderOpen(false)} 
                
                onPreview={(file) => {
                    setFileToPreview(file)
                    setIsPreviewOpen(true)
                }}

                onUploadSubmit={(file) => {
                    console.log("Mengirim file ke server:", file)
                    // fetch api 
                    setIsUploadSliderOpen(false) 
                }} 
            />

            {/* document preview */}
            <DokumenPreview 
                isOpen={isPreviewOpen} 
                onClose={() => setIsPreviewOpen(false)} // Saat preview ditutup, user balik lagi ke layar upload!
                file={fileToPreview} 
            />
        </div>
    )
}