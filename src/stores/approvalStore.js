import { create } from 'zustand';
import approvalApi from '../services/api/approvalApi';

import { formatDateMedium, formatDateShort, stripHtml, keysToCamelCase, formatErrorMessage } from '../utils/helpers';

const useApprovalStore = create((set) => ({
  isLoading: false,
  isLoadingJrCare: false,
  error: null,
  cases: [], // for cases list data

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

// ==========
// #region GL
// ==========

  fetchGl: async (idKantor, tglAwal, tglAkhir, userActive) => {
    set({ isLoading: true, error: null });
    try {
      // 1. Ambil data List GL
      const responseListGL = await approvalApi.getGl(idKantor, tglAwal, tglAkhir, userActive);
      const rawListGL = responseListGL?.data?.PL_OPS_REG_GL || [];

      // 2. Looping list tersebut, lalu panggil API Header untuk SETIAP barisnya secara bersamaan
      const formattedCases = await Promise.all(
        rawListGL.map(async (item, index) => {
          const dataList = keysToCamelCase(item);
          
          // Ambil idJaminan dari masing-masing baris list
          // Pastikan propertinya bernama 'idJaminan', sesuaikan dengan response backend jika beda
          const idJaminan = dataList.idJaminan; 
          
          let dataHeader = {};
          
          // 3. Jika idJaminan ada isinya, tarik data Header-nya
          if (idJaminan) {
            const responseHeaderGL = await approvalApi.getHeaderGl(idJaminan);
            // Ambil index [0] karena getHeader biasanya mengembalikan 1 baris data spesifik
            const rawHeader = responseHeaderGL?.data?.PL_OPS_REG_GL?.[0]; 
            
            if (rawHeader) {
              dataHeader = keysToCamelCase(rawHeader);
            }
          }

          // 4. Gabungkan (Merge) properti List dan Header menjadi satu object yang utuh!
          return {
            ...dataList,
            ...dataHeader,
            id: `gl-${index}`,
          };
        })
      );

      // 5. Simpan hasil gabungannya ke state 'cases'
      set({ cases: formattedCases, isLoading: false });
      
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data gl', isLoading: false });
    }
  },

  dataHistoryGl: [],
  fetchHistoryGl: async (idKorban) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getHistoryGl(idKorban);
      const formattedCases = (response?.data?.PL_OPS_REG_GL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `gl-history-${index}`,
        };
      });
      set({ dataHistoryGl: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data history gl', isLoading: false });
    }
  },

  dataInfoGl: [],
  fetchInfoGl: async (idJaminan, idKantor) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getInfoGl(idJaminan, idKantor);
      const formattedCases = (response?.data?.PL_OPS_REG_GL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `gl-info-gl-${index}`,
        };
      });
      set({ dataInfoGl: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data informasi gl', isLoading: false });
    }
  },

  dataInfoKorban: [],
  fetchInfoKorban: async (idJaminan) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getInfoKorban(idJaminan);
      const formattedCases = (response?.data?.PL_OPS_REG_GL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `gl-info-korban-${index}`,
        };
      });
      set({ dataInfoKorban: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data informasi korban', isLoading: false });
    }
  },

// =============
// #endregion GL
// =============

// ================
// #region Register
// ================  

  // fetch for register
  fetchRegister: async (idKantor, tglAwal, tglAkhir) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getRegister(idKantor, tglAwal, tglAkhir);
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `register-${index}`,
          tindakLanjut: stripHtml(data.tindakLanjut),
          tglKejadian: formatDateMedium(data.tglKejadian),
          tglRegister: formatDateMedium(data.tglRegister),
          tglTindakLanjut: formatDateMedium(data.tglTindakLanjut),
        };
      });
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data register', isLoading: false });
    }
  },

  // fetch for data approve
  dataApprove: [],
  fetchDataApprove: async (idKorban, idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDataApprove(idKorban, idTlRegister)
      const formattedCases = (response?.data?.PL_OPR_APPROVAL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `data-approve-${index}`,
        };
      });
      // use at.(-1) for gettin the newer data from the array
      set({ dataApprove: formattedCases.at(-1), isLoading: false })
      return formattedCases.at(-1);
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil data approve', isLoading: false })
    }
  },

  // fetch for detail current payment
  dataCurrentPayment: [],
  fetchDetailCurrentPayment: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCurrentPayment(idTlRegister)
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-current-payment-${index}`,
        };
      });
      set({ dataCurrentPayment: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail current payment', isLoading: false })
    }
  },

  // fetch for detail akumulasi
  dataAkumulasi: [],
  fetchDetailAkumulasi: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailAkumulasi(idTlRegister)
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-akumulasi-${index}`,
        };
      });
      set({ dataAkumulasi: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail akumulasi', isLoading: false })
    }
  },

  // fetch for detail resume cr bayar
  dataResumeCrBayar: [],
  fetchDetailResumeCrBayar: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailResumeCrBayar(idTlRegister)
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-resume-cr-bayar-${index}`,
        };
      });
      set({ dataResumeCrBayar: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail resume cr bayar', isLoading: false })
    }
  },

  // fetch for detail resume jrcare
  dataResumeJRCare: [],
  fetchDetailResumeJRCare: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailResumeJRCare(idTlRegister)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-resume-jrcare-${index}`,
        };
      });
      set({ dataResumeJRCare: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail resume jrcare', isLoading: false })
    }
  },

  // fetch for detail list dispo
  dataListDispo: [],
  fetchDetailListDispo: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailListDispo(idTlRegister)
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-list-dispo-${index}`,
        };
      });
      set({ dataListDispo: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail list dispo', isLoading: false })
    }
  },

  // fetch for detail resume tl
  dataResumeTL: [],
  fetchDetailResumeTL: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailResumeTL(idTlRegister)
      const formattedCases = (response?.data?.PL_OPS_REG_SEM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-resume-tl-${index}`,
        };
      });
      set({ dataResumeTL: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail resume tl', isLoading: false })
    }
  },

  // fetch for detail otorize
  dataOtorize: [],
  fetchDetailOtorize: async (idTlRegister) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailOtorize(idTlRegister)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-otorize-${index}`,
        };
      });
      set({ dataOtorize: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail otorize', isLoading: false })
    }
  },

  // send for approve on register
  submitApprove: async (payload) => {
    set({ isLoading: true, error: null })
    
    try {
      // Destructure data dari payload yang dikirim oleh komponen
      const { 
        noBerkas, 
        disposisi, 
        statusApprove,
        tlFlag,
        noRegister,
        idTlRegister,
        isMab,
        isiSurat,
        activeUserId,
        activeUserLvl, 
      } = payload
      
      const response = await approvalApi.sendDataApprove(
        noBerkas, 
        disposisi, 
        statusApprove,
        tlFlag,
        noRegister,
        idTlRegister,
        isMab,
        isiSurat,
        activeUserId,
        activeUserLvl,
      )

      const resultData = response?.data?.PL_OPR_APPROVAL?.[0]

      if (resultData?.MODE === 'ERR') {
        const errorMessage = formatErrorMessage(resultData.MSG)
        set({ error: errorMessage, isLoading: false })
        return { success: false, message: errorMessage }
      }
      set({ isLoading: false, error: null })
      return { success: true, message: resultData?.MSG || 'Data berhasil disimpan' }

    } catch (error) {
      console.error("Gagal simpan approval:", error)
      set({ error: 'Gagal menghubungi server', isLoading: false })
      return { success: false, message: 'Gagal menghubungi server' }
    }
  },

// ===================
// #endregion Register
// ===================  


// ==============
// #region JRCare
// ==============

  // fetch for jrcare
  fetchJrcareVerifikasi: async (kodeKantor, tglAwal, tglAkhir) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getJrcareVerifikasi(kodeKantor, tglAwal, tglAkhir);
      const data = response?.data?.PL_JRCARE_CONFIRM || response?.data?.PL_OPS_REG_SEM || []; 
      const formattedCases = (response?.data?.PL_JRCARE_CONFIRM || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `jrcare-${index}`,
          tglKejadian: formatDateShort(data.tglKejadian),
          tglRegister: formatDateShort(data.tglRegister),
          tindakLanjut: stripHtml(data.tindakLanjut),
        };
      });
      set({ cases: formattedCases, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ error: error.response?.data?.message || 'gagal mengambil data jrcare', isLoading: false });
    }
  },

  dataInfoJrCare: [],
  fetchDetailInfoJrCare: async (idConfirm) => {
    set({ isLoadingJrCare: true, error: null })
    try {
      const response = await approvalApi.getDetailInfoJrCare(idConfirm)
      const formattedCases = (response?.data?.PL_JRCARE_CONFIRM || []).map((item, index) => {
        const data = keysToCamelCase(item)
        return {
          ...data,
          id: `info-jrcare-${index}`,
        }
      })
      set({ dataInfoJrCare: formattedCases, isLoadingJrCare: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil info jrcare', isLoadingJrCare: false })
    }
  },

  dataPengajuanJrCare: [],
  fetchDetailPengajuanJrCare: async (idConfirm) => {
    set({ isLoadingJrCare: true, error: null })
    try {
      const response = await approvalApi.getDetailPengajuanJrCare(idConfirm)
      const formattedCases = (response?.data?.PL_JRCARE_CONFIRM || []).map((item, index) => {
        const data = keysToCamelCase(item)
        return {
          ...data,
          id: `pengajuan-jrcare-${index}`,
        }
      })
      set({ dataPengajuanJrCare: formattedCases, isLoadingJrCare: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil pengajuan jrcare', isLoadingJrCare: false })
    }
  },

  dataHasilVerifikasiJrCare: [],
  fetchDetailHasilVerifikasiJrCare: async (idConfirm) => {
    set({ isLoadingJrCare: true, error: null })
    try {
      const response = await approvalApi.getDetailHasilVerifikasiJrCare(idConfirm)
      const formattedCases = (response?.data?.PL_JRCARE_CONFIRM || []).map((item, index) => {
        const data = keysToCamelCase(item)
        return {
          ...data,
          id: `hasil-verifikasi-jrcare-${index}`,
        }
      })
      set({ dataHasilVerifikasiJrCare: formattedCases, isLoadingJrCare: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil hasil verifikasi jrcare', isLoadingJrCare: false })
    }
  },

  ddlKesimpulanJrCare: [],
  fetchDdlKesimpulanJrCare: async (idConfirm) => {
    set({ isLoadingJrCare: true, error: null })
    try {
      const response = await approvalApi.getDdlKesimpulanVerifikasiJrCare(idConfirm)
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item)
        return {
          ...data,
          id: `ddl-kesimpulan-jrcare-${index}`,
        }
      })
      set({ ddlKesimpulanJrCare: formattedCases, isLoadingJrCare: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil ddl kesimpulan jrcare', isLoadingJrCare: false })
    }
  },

  ddlAlasanPenolakanJrCare: [],
  fetchDdlAlasanPenolakanJrCare: async (idConfirm) => {
    set({ isLoadingJrCare: true, error: null })
    try {
      const response = await approvalApi.getDdlAlasanPenolakanJrCare(idConfirm)
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item)
        return {
          ...data,
          id: `ddl-alasan-jrcare-${index}`,
        }
      })
      set({ ddlAlasanPenolakanJrCare: formattedCases, isLoadingJrCare: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil ddl alasan penolakan jrcare', isLoadingJrCare: false })
    }
  },

// =================
// #endregion JRCare
// =================

// ============================
// #region Pengajuan / Santunan
// ============================

  // fetch for pengajuan
  fetchPengajuan: async (idKantor, tglAwal, tglAkhir, userActive) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getPengajuan(idKantor, tglAwal, tglAkhir, userActive)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `pengajuan-${index}`,
          tindakLanjut: stripHtml(data.tindakLanjut),
        };
      });
      set({ cases: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil data pengajuan', isLoading: false })
    }
  },

  // fetch for data approve santunan
  dataApproveSantunan: [],
  fetchDataApproveSantunan: async (idKorban, noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDataApproveSantunan(idKorban, noBerkas)
      const formattedCases = (response?.data?.PL_OPR_APPROVAL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `data-approve-santunan-${index}`,
        };
      });
      // use at.(-1) for gettin the newer data from the array (sama seperti register)
      set({ dataApproveSantunan: formattedCases.at(-1), isLoading: false })
      return formattedCases.at(-1);
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil data approve santunan', isLoading: false })
    }
  },

  // fetch for detail resume cr bayar santunan
  dataResumeCrBayarSantunan: [],
  fetchDetailResumeCrBayarSantunan: async (noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailResumeCrBayarSantunan(noBerkas)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-resume-cr-bayar-santunan-${index}`,
        };
      });
      set({ dataResumeCrBayarSantunan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail resume cr bayar santunan', isLoading: false })
    }
  },

  // fetch for detail current payment santunan
  dataCurrentPaymentSantunan: [],
  fetchDetailCurrentPaymentSantunan: async (noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCurrentPaymentSantunan(noBerkas)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-current-payment-santunan-${index}`,
        };
      });
      set({ dataCurrentPaymentSantunan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail current payment santunan', isLoading: false })
    }
  },

  // fetch for detail akumulasi santunan
  dataAkumulasiSantunan: [],
  fetchDetailAkumulasiSantunan: async (noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailAkumulasiSantunan(noBerkas)
      const formattedCases = (response?.data?.PL_OPR_SANTUNAN || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-akumulasi-santunan-${index}`,
        };
      });
      set({ dataAkumulasiSantunan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail akumulasi santunan', isLoading: false })
    }
  },

  // fetch for detail list dispo santunan
  dataListDispoSantunan: [],
  fetchDetailListDispoSantunan: async (noBerkas) => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailListDispoSantunan(noBerkas)
      const formattedCases = (response?.data?.PL_DISPOSISI || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-list-dispo-santunan-${index}`,
        };
      });
      set({ dataListDispoSantunan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail list dispo santunan', isLoading: false })
    }
  },

  // send for approve on pengajuan/santunan
  submitApproveSantunan: async (payload) => {
    set({ isLoading: true, error: null })
    
    try {
      const { 
        noBerkas, 
        statusApprove,
        disposisi, 
        timer,
        activeUserId,
        activeUserLvl, 
      } = payload
      
      const response = await approvalApi.sendDataApproveSantunan(
        noBerkas, 
        statusApprove,
        disposisi, 
        timer,
        activeUserId,
        activeUserLvl,
      )

      const resultData = response?.data?.PL_OPR_APPROVAL?.[0]

      if (resultData?.MODE === 'ERR') {
        const errorMessage = formatErrorMessage(resultData.MSG)
        set({ error: errorMessage, isLoading: false })
        return { success: false, message: errorMessage }
      }
      set({ isLoading: false, error: null })
      return { success: true, message: resultData?.MSG || 'Data berhasil disimpan' }

    } catch (error) {
      console.error("Gagal simpan approval santunan:", error)
      set({ error: 'Gagal menghubungi server', isLoading: false })
      return { success: false, message: 'Gagal menghubungi server' }
    }
  },

  // fetch for detail cb posisi before reg
  dataCbPosisiBeforeReg: [],
  fetchDetailCbPosisiBeforeReg: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCbPosisiBeforeReg()
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-cb-posisi-before-reg-${index}`,
        };
      });
      set({ dataCbPosisiBeforeReg: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail cb posisi before reg', isLoading: false })
    }
  },

  // fetch for detail cbo kesimpulan
  dataCboKesimpulan: [],
  fetchDetailCboKesimpulan: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCboKesimpulan()
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-cbo-kesimpulan-${index}`,
        };
      });
      set({ dataCboKesimpulan: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail cbo kesimpulan', isLoading: false })
    }
  },

  // fetch for detail cbo otorisasi
  dataCboOtorisasi: [],
  fetchDetailCboOtorisasi: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCboOtorisasi()
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-cbo-otorisasi-${index}`,
        };
      });
      set({ dataCboOtorisasi: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail cbo otorisasi', isLoading: false })
    }
  },

  // fetch for detail cbo jenis pembayaran
  dataCboJenisPembayaran: [],
  fetchDetailCboJenisPembayaran: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailCboJenisPembayaran()
      const formattedCases = (response?.data?.BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-cbo-jenis-pembayaran-${index}`,
        };
      });
      set({ dataCboJenisPembayaran: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail cbo jenis pembayaran', isLoading: false })
    }
  },


// ===============================
// #endregion Pengajuan / Santunan
// ===============================

// =============
// #region Other
// =============

  // fetch for detail find kantor loket
  dataFindKantorLoket: [],
  fetchDetailFindKantorLoket: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await approvalApi.getDetailFindKantorLoket()
      const formattedCases = (response?.data?.DASI_BIND_DDL || []).map((item, index) => {
        const data = keysToCamelCase(item);
        return {
          ...data,
          id: `detail-find-kantor-loket-${index}`,
        };
      });
      set({ dataFindKantorLoket: formattedCases, isLoading: false })
    } catch (error) {
      console.error(error)
      set({ error: error.response?.data?.message || 'gagal mengambil detail find kantor loket', isLoading: false })
    }
  },

// ================
// #endregion Other
// ================
}));

export default useApprovalStore;