import { create } from 'zustand';
import otorisasiApi from '../services/api/otorisasiApi';

// date formatter
const formatDateIndo = (dateStr) => {
  if (!dateStr) return '-';
  const rawDate = dateStr.split(' ')[0]; 
  const parts = rawDate.split('/');
  
  if (parts.length === 3) {
    const [day, month, year] = parts;
    const date = new Date(`${year}-${month}-${day}`);
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }
  }
  return dateStr;
};

// helper for removing html tag return
const stripHtml = (htmlString) => {
  if (!htmlString) return '-';
  return htmlString.replace(/<[^>]+>/g, '').trim();
};

const useOtorisasiStore = create((set) => ({
  cases: [],
  isLoading: false,
  error: null,

  savedFilters: {
    startDate: null,
    endDate: null,
    statusFilter: '',
    searchValue: ''
  },
  setSavedFilters: (newFilters) => set((state) => ({ 
    savedFilters: { ...state.savedFilters, ...newFilters } 
  })),

  savedScroll: 0,
  setSavedScroll: (y) => set({ savedScroll: y }),

  fetchRegister: async (kodeKantor, tglAwal, tglAkhir) => {
    set({ isLoading: true, error: null });
    try {
      const response = await otorisasiApi.getRegisterSemua(kodeKantor, tglAwal, tglAkhir);
      const data = response?.data?.PL_OPS_REG_SEM || [];
      
      const formattedCases = data.map((item, index) => ({
        id: `reg-${index}`,
        noRegister: item.NO_REGISTER,
        idTlRegister: item.ID_TL_REGISTER,
        namaKorban: item.NAMA_KORBAN,
        deskripsiCidera: item.CIDERA_DESC,
        tglKejadian: formatDateIndo(item.TGL_KEJADIAN),
        tglTindakLanjut: formatDateIndo(item.TGL_TINDAK_LANJUT), 
        jenisTL: stripHtml(item.TINDAK_LANJUT) || '-', 
        statusDesc: stripHtml(item.STATUS_PROSES_DESC), 
        statusValue: item.STATUS_PROSES, 
        showProses: item.DISP_PROSES === 'inline', 
        showView: item.DISP_VIEW === 'inline',    
        showJrCare: item.DISP_JRCARE === 'inline',
        raw: item, 
      }));
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'Gagal mengambil data register', isLoading: false });
    }
  },

  fetchPengajuan: async (kodeKantor, tglAwal, tglAkhir, username) => {
    set({ isLoading: true, error: null });
    try {
      const response = await otorisasiApi.getPengajuanSemua(kodeKantor, tglAwal, tglAkhir, username);
      const data = response?.data?.PL_OPR_SANTUNAN || [];
      
      const formattedCases = data.map((item, index) => ({
        id: `aju-${index}`,
        registerId: item.NO_BERKAS || item.NO_REGISTER, 
        noRegister: item.NO_REGISTER,
        namaKorban: item.NAMA_KORBAN,
        type: item.CIDERA_KORBAN,
        tglPengajuan: formatDateIndo(item.TGL_PENGAJUAN),
        pemohon: item.NAMA_PEMOHON || '-',
        jumlahPengajuan: item.JML_PENGAJUAN || 0,
        jumlahBayar: item.JML_BAYAR || 0,
        namaBank: item.NAMA_BANK ? item.NAMA_BANK.trim() : '-',
        noRekening: item.NO_REKENING || '-',
        namaRekening: item.NAMA_REKENING || '-',
        noLp: item.NO_LP || '-',
        statusDesc: stripHtml(item.STATUS_PROSES_DESC) || '', 
        otorisasi: stripHtml(item.OTORISASI_DESC),
        statusValue: item.STATUS_PROSES,
        showProses: item.DISP_VIEWONLY === 'none',
        raw: item,
      }));
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'Gagal mengambil data pengajuan', isLoading: false });
    }
  },

  fetchJrcareVerifikasi: async (kodeKantor, tglAwal, tglAkhir) => {
    set({ isLoading: true, error: null });
    try {
      const response = await otorisasiApi.getJrcareVerifikasi(kodeKantor, tglAwal, tglAkhir);
      const data = response?.data?.PL_JRCARE_CONFIRM || response?.data?.PL_OPS_REG_SEM || []; 
      
      const formattedCases = data.map((item, index) => ({
        id: `jr-${index}`,
        registerId: item.NO_REGISTER || item.NO_BERKAS, 
        name: item.NAMA_KORBAN,
        type: item.CIDERA_DESC || item.CIDERA_KORBAN,
        statusDesc: item.STATUS_PROSES_DESC,
        raw: item,
      }));
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'Gagal mengambil data jrcare', isLoading: false });
    }
  },
}));

export default useOtorisasiStore;