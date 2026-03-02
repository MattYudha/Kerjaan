import { create } from 'zustand';
import approvalApi from '../services/api/approvalApi';

// date formatter
const formatDateIndo = (dateStr) => {
  if (!dateStr) return '-';

  // strip time if present (e.g., "31/08/2025 14:42" -> "31/08/2025")
  const rawDate = dateStr.split(' ')[0]; 

  // split by slash
  const parts = rawDate.split('/');
  
  // ensure got the day, month, and year
  if (parts.length === 3) {
    const [day, month, year] = parts;
    
    // convert to yyyy-mm-dd so Date() can parse it
    const date = new Date(`${year}-${month}-${day}`);
    
    // valid date check
    if (!isNaN(date.getTime())) {
      return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }
  }

  // fallback to raw string if parsing fails
  return dateStr;
};

const useApprovalStore = create((set) => ({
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


  fetchCases: async (kodeKantor, tglAwal, tglAkhir) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDaftarPersetujuan(kodeKantor, tglAwal, tglAkhir);
      const data = response?.data?.PL_OPS_REG_SEM
      
      // bail out if data is empty or invalid
      if (!data || !Array.isArray(data)) {
         set({ cases: [], isLoading: false });
         console.log('gagal parse data')
         return;
      }

      // map api response to app state
      const formattedCases = data.map((item, index) => ({
        id: index,
        registerId: item.NO_REGISTER || item.ID_TL_REGISTER,
        name: item.NAMA_KORBAN,
        type: item.CIDERA_DESC,
        
        // dates
        tglKejadian: formatDateIndo(item.TGL_KEJADIAN),
        tglTindakLanjut: formatDateIndo(item.TGL_TINDAK_LANJUT), 
        
        // status info
        jenisTL: item.TINDAK_LANJUT || '-', 
        statusDesc: item.STATUS_PROSES_DESC, 
        statusValue: item.STATUS_PROSES, 
        
        // button visibility flags from api
        showProses: item.DISP_PROSES === 'inline', 
        showView: item.DISP_VIEW === 'inline',    
        showJrCare: item.DISP_JRCARE === 'inline',
        
        // keep raw data handy for the details page
        raw: item, 
        
      }));
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ 
        error: error.response?.data?.message || 'Gagal mengambil data antrean', 
        isLoading: false 
      });
    }
  }
}));

export default useApprovalStore;