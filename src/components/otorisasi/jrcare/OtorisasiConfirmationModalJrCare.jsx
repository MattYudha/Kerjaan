import { useState, useEffect } from 'react';

export default function OtorisasiConfirmationModalJrCare({ show, onClose, onDetailClick, onDokumenClick }) {
  const [prevShow, setPrevShow] = useState(show);
  const [render, setRender] = useState(show);
  const [isClosing, setIsClosing] = useState(false);

  // ui state just to handle opening and closing the dropdowns
  const [showKesimpulanDropdown, setShowKesimpulanDropdown] = useState(false);
  const [showAlasanDropdown, setShowAlasanDropdown] = useState(false);

  // main form payload
  const [formData, setFormData] = useState({
    kesimpulan: '',
    alasanRevisi: '',
    disposisi: ''
  });

  // handle mount/unmount animations based on the 'show' prop
  if (show !== prevShow) {
    setPrevShow(show);
    if (show) {
      setRender(true);
      setIsClosing(false);
      // reset everything back to default when the modal pops up
      setFormData({ kesimpulan: '', alasanRevisi: '', disposisi: '' });
      setShowKesimpulanDropdown(false);
      setShowAlasanDropdown(false);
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

  // don't render anything if it's not supposed to be visible
  if (!render) return null;

  // dummy data for the top section - gotta replace this with real props from the api later
  const detailPengajuan = [
    { label: 'NAMA KORBAN', value: 'KORBAN LL11' },
    { label: 'JENIS TL', value: 'PENGAJUAN REIMBURSE' },
    { label: 'NAMA PEMOHON', value: 'KORBAN LL11' },
    { label: 'TGL PENGAJUAN', value: '21/11/2025' },
  ];

  const ringkasanPengajuan = [
    { label: 'JUMLAH LL', value: '800.000' },
    { label: 'AMBULANCE', value: '0' },
    { label: 'P3K', value: '0' },
  ];

  const hasilVerifikasi = [
    { label: 'JUMLAH LL', value: '1.100.000' },
    { label: 'AMBULANCE', value: '30.000' },
    { label: 'P3K', value: '20.000' },
    { label: 'TGL VERIFIKASI', value: '14/11/2025' },
  ];

  // hardcoded dropdown options
  const kesimpulanVerifikasi = [
    { value: 'konfirmasi', label: 'KONFIRMASI TERIMA VERIFIKASI' },
    { value: 'ditolak', label: 'TOLAK HASIL VERIFIKASI' }
  ];

  const alasanRevisi = [
    { value: 'nominal', label: 'REVISI NOMINAL' },
    { value: 'dokumen', label: 'REVISI DOKUMEN' },
    { value: 'nominal-dokumen', label: 'REVISI NOMINAL DAN DOKUMEN' },
  ];

  // grab the display labels for the selected values so we can show them in the custom select ui
  const kesimpulanLabel = kesimpulanVerifikasi.find(item => item.value === formData.kesimpulan)?.label || 'KESIMPULAN VERIFIKASI';
  const alasanLabel = alasanRevisi.find(item => item.value === formData.alasanRevisi)?.label || 'ALASAN';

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
        <div className={`relative bg-white w-full max-w-[480px] max-h-[90vh] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl ${isClosing ? 'animate-slide-down-sheet' : 'animate-slide-up-sheet'}`}>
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

          <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 pb-6 relative custom-scrollbar">
              
              {/* render the dummy data cards here */}
              
              {/* card 1: submission details */}
              <div className="border border-gray-100 rounded-2xl p-4 mb-4 shadow-sm bg-white">
                <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">DETAIL PENGAJUAN</h3>
                <div className="flex flex-col gap-2.5 mb-4">
                  {detailPengajuan.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                      <span className="text-gray-400 font-medium">{item.label}</span>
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
                  {ringkasanPengajuan.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                      <span className="text-gray-400 font-medium">{item.label}</span>
                      <span className="text-gray-700 font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* card 3: verification results */}
              <div className="border border-gray-100 rounded-2xl p-4 mb-4 shadow-sm bg-white">
                <h3 className="text-[#0d426b] font-bold text-[13px] mb-3">HASIL VERIFIKASI</h3>
                <div className="flex flex-col gap-2.5">
                  {hasilVerifikasi.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-[11px] sm:text-xs">
                      <span className="text-gray-400 font-medium">{item.label}</span>
                      <span className="text-gray-700 font-bold">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* conclusion dropdown wrapper */}
              <div className="relative mb-4">
                <button 
                  type="button"
                  className={`w-full border ${formData.kesimpulan ? 'border-[#0d426b]' : 'border-gray-200'} rounded-xl p-3.5 flex justify-between items-center bg-white shadow-sm transition-colors cursor-pointer`}
                  onClick={() => { setShowKesimpulanDropdown(!showKesimpulanDropdown); setShowAlasanDropdown(false); }}
                >
                  <span className={`${formData.kesimpulan ? 'text-[#0d426b]' : 'text-gray-400'} font-bold text-[13px]`}>{kesimpulanLabel}</span>
                  <i className={`pi pi-chevron-down ${formData.kesimpulan ? 'text-[#0d426b]' : 'text-gray-400'} text-sm transition-transform ${showKesimpulanDropdown ? 'rotate-180' : ''}`}></i>
                </button>

                {/* conclusion dropdown options list */}
                {showKesimpulanDropdown && (
                  <div className="absolute top-[110%] right-0 bg-white border border-gray-100 rounded-lg shadow-xl z-30 w-full sm:w-[280px] overflow-hidden animate-fade-in-bg">
                    {kesimpulanVerifikasi.map((item, index) => (
                      <button 
                        key={index}
                        type="button"
                        className="w-full text-left px-4 py-3 text-[12px] font-bold text-gray-700 hover:bg-blue-50 hover:text-[#0d426b] border-b last:border-0 border-gray-50 transition-colors cursor-pointer"
                        onClick={() => {
                          // update form data and reset reason if they change their mind from 'rejected'
                          setFormData(prev => ({
                            ...prev,
                            kesimpulan: item.value,
                            alasanRevisi: item.value !== 'ditolak' ? '' : prev.alasanRevisi
                          }));
                          setShowKesimpulanDropdown(false);
                        }}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* revision reason dropdown (conditional: only shows if they actually rejected it) */}
              {formData.kesimpulan === 'ditolak' && (
                <div className="relative mb-4 animate-fade-in-bg">
                  <button 
                    type="button"
                    className={`w-full border ${formData.alasanRevisi ? 'border-red-500' : 'border-gray-200'} rounded-xl p-3.5 flex justify-between items-center bg-white shadow-sm transition-colors cursor-pointer`}
                    onClick={() => { setShowAlasanDropdown(!showAlasanDropdown); setShowKesimpulanDropdown(false); }}
                  >
                    <span className={`${formData.alasanRevisi ? 'text-red-500' : 'text-gray-400'} font-bold text-[13px]`}>{alasanLabel}</span>
                    <i className={`pi pi-chevron-down ${formData.alasanRevisi ? 'text-red-500' : 'text-gray-400'} text-sm transition-transform ${showAlasanDropdown ? 'rotate-180' : ''}`}></i>
                  </button>

                  {/* revision reason options list */}
                  {showAlasanDropdown && (
                    <div className="absolute top-[110%] right-0 bg-white border border-gray-100 rounded-lg shadow-xl z-20 w-full sm:w-[280px] overflow-hidden animate-fade-in-bg">
                      {alasanRevisi.map((item, index) => (
                        <button 
                          key={index}
                          type="button"
                          className="w-full text-left px-4 py-3 text-[12px] font-bold text-gray-700 hover:bg-red-50 hover:text-red-600 border-b last:border-0 border-gray-50 transition-colors cursor-pointer"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, alasanRevisi: item.value }));
                            setShowAlasanDropdown(false);
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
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

            {/* sticky footer for the submit button - added rounded-b-3xl for desktop */}
            <div className="p-4 bg-white border-t border-gray-100 shrink-0 z-10 pb-6 sm:pb-4 sm:rounded-b-3xl">
              <button 
                type="submit"
                // disable button styling if conclusion isn't selected yet
                className={`w-full text-white font-bold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer ${
                  formData.kesimpulan ? 'bg-[#0d426b] hover:bg-[#0a3150]' : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                <i className="pi pi-file text-sm"></i>
                <span>SIMPAN</span>
              </button>
            </div>
          </form>

        </div>
      </div>
    </>
  );
}