import { create } from 'zustand';
import documentApi from '../services/api/documentApi';

const useDocumentStore = create((set) => ({
  isLoading: false,
  error: null,
  
  // fetch detail document requirement for santunan
  dataRequirementDocumentSantunan: [],
  fetchRequirementDocumentSantunan: async (noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await documentApi.getRequirementDocumentSantunan(noBerkas)
      const formattedCases = (response?.data?.PL_BERKAS_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-document-santunan-${index}`,
        };
      });
      set({ dataRequirementDocumentSantunan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail current payment', isLoading: false })
    }
  },
}));

export default useDocumentStore;