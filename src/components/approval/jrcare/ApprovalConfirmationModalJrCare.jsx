import { useState, useEffect } from 'react';

// import icons
import { TbFilePencil } from 'react-icons/tb';

// import stores
import useApprovalStore from '../../../stores/approvalStore';

// import components
import CustomDropdown from '../../global/CustomDropdown';
import Button from '../../global/Button';

// import helpers
import { textToUpper } from '../../../utils/helpers';

export default function ApprovalConfirmationModalJrCare({ 
  caseData,
  show,
  onClose, 
  onDetailClick, 
  onDokumenClick 
}) {
  const [prevShow, setPrevShow] = useState(show);
  const [render, setRender] = useState(show);
  const [isClosing, setIsClosing] = useState(false);
  
  // main form payload
  const [formData, setFormData] = useState({
    kesimpulan: '',
    alasanRevisi: '',
    disposisi: ''
  });
  
  const idConfirm = caseData?.idConfirm

  const { 
    fetchDetailInfoJrCare, dataInfoJrCare,
    fetchDetailPengajuanJrCare, dataPengajuanJrCare,
    fetchDetailHasilVerifikasiJrCare, dataHasilVerifikasiJrCare,
    fetchDdlKesimpulanJrCare, ddlKesimpulanJrCare,
    fetchDdlAlasanPenolakanJrCare, ddlAlasanPenolakanJrCare,
    isLoadingJrCare 
  } = useApprovalStore();

  useEffect(() => {
    if (show && idConfirm) {
      fetchDetailInfoJrCare(idConfirm);
      fetchDetailPengajuanJrCare(idConfirm);
      fetchDetailHasilVerifikasiJrCare(idConfirm);
      fetchDdlKesimpulanJrCare(idConfirm);
      fetchDdlAlasanPenolakanJrCare(idConfirm);
    }
  }, [show, idConfirm]);

  if (show !== prevShow) {
    setPrevShow(show);
    if (show) {
      setRender(true);
      setIsClosing(false);
      // reset everything back to default when the modal pops up
      setFormData({ kesimpulan: '', alasanRevisi: '', disposisi: '' });
    } else {
      setIsClosing(true);
    }
  }

  // wait for the exit animation to finish before actually unmounting the component
  useEffect(() => {
    if (isClosing) {
      const timer = setTimeout(() => {
        setRender(false);
        setIsClosing(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isClosing]);

  // don't render anything if it's not supposed to be visible
  if (!render) return null;

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // basic validation checks
    if (!formData.kesimpulan) {
      alert("Pilih kesimpulan verifikasi terlebih dahulu!");
      return;
    }
    
    if (formData.kesimpulan === 'ditolak' && !formData.alasanRevisi) {
      alert("Pilih alasan revisi terlebih dahulu!");
      return;
    }

    // success state - change this later to actual api call
    console.log("Data Payload Siap Kirim:", formData);
    alert("Berhasil! Data tersimpan.");
    onClose();
  };

  const dataInfoJrCareClean = (dataInfoJrCare || [])
    .map(item => ({
      label: textToUpper(item.columns),
      value: item.cols,
    }))

  const dataPengajuanJrCareClean = (dataPengajuanJrCare || [])
    .map(item => ({
      label: textToUpper(item.columns),
      value: item.cols,
    }))

  const dataHasilVerifikasiJrCareClean = (dataHasilVerifikasiJrCare || [])
    .map(item => ({
      label: textToUpper(item.columns),
      value: item.cols,
    }))

  const ddlKesimpulanJrCareClean = (ddlKesimpulanJrCare || [])
    .map(item => ({
      label: textToUpper(item.deskripsi),
      value: item.kode
    })) || []

  const ddlAlasanPenolakanJrCareClean = (ddlAlasanPenolakanJrCare || [])
    .map(item => ({
      label: textToUpper(item.deskripsi),
      value: item.kode
    })) || []

  return (
    <>
      {/* putting styles here temporarily, probably should move to a global css file later */}
      <style>{`
        @keyframes slideUpSheet { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes slideDownSheet { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes fadeInBg { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOutBg { from { opacity: 1; } to { opacity: 0; } }
        
        .animate-slide-up-sheet { animation: slideUpSheet 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-down-sheet { animation: slideDownSheet 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-bg { animation: fadeInBg 0.3s ease-out forwards; }
        .animate-fade-out-bg { animation: fadeOutBg 0.3s ease-in forwards; }
      `}</style>

      {/* modal overlay wrapper - added sm:items-center to center it on desktop */}
      <div className="fixed inset-0 z-50 flex justify-center items-end sm:items-center">
        {/* dark background backdrop */}
        <div className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] ${isClosing ? 'animate-fade-out-bg' : 'animate-fade-in-bg'}`} onClick={onClose}></div>
        
        {/* actual modal container - added sm:rounded-3xl for full rounded corners on desktop */}
        <div className={`relative bg-white w-full max-w-[480px] min-h-[90vh] max-h-[90vh] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl ${isClosing ? 'animate-slide-down-sheet' : 'animate-slide-up-sheet'}`}>
          {/* drag handle indicator - hidden on desktop (sm:hidden) */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-gray-200 rounded-full sm:hidden"></div>

          {/* modal header - adjusted padding for desktop */}
          <div className="pt-7 sm:pt-6 pb-3 px-6 bg-white shrink-0 relative z-10 rounded-t-3xl sm:rounded-t-3xl">
            <div className="flex justify-between items-center">
              <h2 className="text-[#333333] font-bold text-lg">KONFIRMASI HASIL VERIFIKASI</h2>
              <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                <i className="pi pi-times"></i>
              </button>
            </div>
          </div>

          {isLoadingJrCare ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-[#0d426b] border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-[#0d426b] font-medium text-sm">Memuat Data...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
              <div className="flex-1 overflow-y-auto px-6 pb-6 relative custom-scrollbar">
                
                {/* card 1: submission details */}
                <div className="border border-gray-100 rounded-2xl p-4 mb-4 shadow-sm bg-white">
                  <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">DETAIL PENGAJUAN</h3>
                  <div className="flex flex-col gap-2.5 mb-4">
                    {dataInfoJrCareClean.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                        <span className="text-gray-400 text-[11px] font-medium">{item.label}</span>
                        <span className="text-gray-700 font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[#0066cc] font-semibold text-xs px-2">
                    <button type="button" className="hover:underline cursor-pointer" onClick={onDetailClick}>Detail</button>
                    <button type="button" className="hover:underline cursor-pointer" onClick={onDokumenClick}>Dokumen</button>
                  </div>
                </div>

                {/* card 2: submission summary */}
                <div className="border border-gray-100 rounded-2xl p-4 mb-4 shadow-sm bg-white">
                  <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">RINGKASAN PENGAJUAN</h3>
                  <div className="flex flex-col gap-2.5">
                    {dataPengajuanJrCareClean.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                        <span className="text-gray-400 text-[11px] font-medium">{item.label}</span>
                        <span className="text-gray-700 font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* card 3: verification results */}
                <div className="border border-gray-100 rounded-2xl p-4 mb-4 shadow-sm bg-white">
                  <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">HASIL VERIFIKASI</h3>
                  <div className="flex flex-col gap-2.5">
                    {dataHasilVerifikasiJrCareClean.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                        <span className="text-gray-400 text-[11px] font-medium">{item.label}</span>
                        <span className="text-gray-700 font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* conclusion dropdown wrapper */}
                <div className="relative mb-4">
                  <CustomDropdown
                    value={formData.kesimpulan}
                    options={ddlKesimpulanJrCareClean}
                    onChange={(val) => setFormData(prev => ({ ...prev, kesimpulan: val, alasanRevisi: '' }))}
                    placeholder="KESIMPULAN VERIFIKASI"
                    dropdownClassName="!border !rounded-2xl !p-2 [&>span]:!text-[#0d426b] [&>span]:!font-bold [&>span]:!text-[13px] [&_svg]:!text-[#0d426b]"
                  />
                </div>

                {/* revision reason dropdown (conditional: only shows if they actually rejected it) */}
                {formData.kesimpulan === 'N' && (
                  <div className="relative mb-4 animate-fade-in-bg">
                    <CustomDropdown
                      value={formData.alasanRevisi}
                      options={ddlAlasanPenolakanJrCareClean}
                      onChange={(val) => setFormData(prev => ({ ...prev, alasanRevisi: val }))}
                      placeholder="ALASAN"
                      dropdownClassName="!border !rounded-2xl !p-2 [&>span]:!text-[#0d426b] [&>span]:!font-bold [&>span]:!text-[13px] [&_svg]:!text-[#0d426b]"
                    />
                  </div>
                )}

                {/* extra notes / disposition text area */}
                <div className="mb-2 mt-2">
                  <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">DISPOSISI</h3>
                  <textarea 
                    value={formData.disposisi}
                    onChange={(e) => setFormData(prev => ({ ...prev, disposisi: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl p-4 text-[13px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#0d426b] focus:ring-1 focus:ring-[#0d426b] resize-none h-28 bg-gray-50/50 transition-all"
                    placeholder="Masukkan catatan...."
                  ></textarea>
                </div>
              </div>

              {/* sticky footer for the submit button */}
              <div className="p-4 bg-white border-t border-gray-100 shrink-0 z-10 pb-6 sm:pb-4 sm:rounded-b-3xl">
                <Button 
                  type="submit"
                  width="full"
                  icon={TbFilePencil}
                  variant={formData.kesimpulan ? 'primary' : 'disabled'}
                  disabled={!formData.kesimpulan}
                  className="!py-3.5 shadow-md !rounded-xl !text-sm !font-bold"
                >
                  SIMPAN
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}