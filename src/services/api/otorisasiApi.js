import apiClient from "../lib/axios";

const endpoint = 'WS_JServices.ashx';

const otorisasiApi = {
// Cari Data_loadSumRegProses   
  getRegister: (idKantor, tglAwal, tglAkhir) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'loadSumRegProses',
      Params: {
          "1-kantor": idKantor,
          "2-tglawal": tglAwal,
          "3-tglakhir": tglAkhir,
          "4-PosCari": "SA", 
          "5-StsCari": "SLL",
          "6-JnsCari": "1"
      }
    });
  },

// Cari Data_getConfirmJRCare
  getJrcareVerifikasi: (idKantor, tglAwal, tglAkhir) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_JRCARE_CONFIRM',
      Tipe: 'getConfirmJRCare',
      Params: {
        "kantor": idKantor,
        "tglAwal": tglAwal,
        "tglAkhir": tglAkhir,
        "pos": "confirm",
        "sts": "SV",
        "jns": "1"
      }
    });
  },

// Cari Data_SantunanSum
  getPengajuan: (idKantor, tglAwal, tglAkhir, username) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_SANTUNAN',
      Tipe: 'SantunanSum',
      Params: {
          "1-diajukan_di": idKantor,
          "2-jns": "0",
          "3-nama": "null",
          "4-tglAjuAwal": tglAwal,
          "5-tglAjuAkhir": tglAkhir,
          "6-NO_LP": "null",
          "7-NO_BERKAS": "null",
          "8-STATUS_PROSES": "BA",
          "9-OTORISASI_FLAG": "null",
          "10-NAMA_PEMOHON": "null",
          "11-KODE_RS": "null",
          "12-DILIMPAHKAN_KE": idKantor,
          "13-USER_LOGIN": username || "", 
          "14-USER_KANTOR": idKantor,
          "15-POSISI_CARI": "BA" 
      }
    });
  },

// 1. Detail_GetDataOto
  getDataOtorisasi: (idKorban, idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_OTORISASI',
      Tipe: 'GetDataOto',
      Params: {
        "idKorban": idKorban,
        "idSearch": idTlRegister,
        "mode": "register",
        "pos": "SA"
      }
    });
  },

// 2. Detail_cbPosisiBeforeReg
  getDetailcbPosisiBeforeReg: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cbPosisiBeforeReg",
      Params: {
        "id": "3"
      }
    });
  },

// 3. Detail_cboKesimpulan
  getDetailCboKesimpulan: () => {
    return apiClient.post(endpoint, {
      Cat: 'PL_BIND_DDL',
      Tipe: 'cboKesimpulan',
      Params: { 
        "id": "null" 
      }
    });
  },

// 4. Detail_cboOtorisasi
  getDetailcboOtorisasi: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cboOtorisasi",
      Params: {
        "id": "null"
      }
    });
  },

// 5. Detail_cboJenisPembayaran
  getDetailcboJenisPembayaran: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cboJenisPembayaran",
      Params: {
        "id": "null"
      }
    });
  },

// 6. Detail_FND_KTR_LOKET
  getDetailFindKantorLoket: () => {
    return apiClient.post(endpoint, {
      Cat: 'DASI_BIND_DDL',
      Tipe: 'FND_KTR_LOKET',
      Params: { 
        "id": "null" 
      }
    });
  },

// 7. Detail_getCurrentPayment
  getDetailCurrentPayment: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getCurrentPayment',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// 8. Detail_getAkumulasi
  getDetailAkumulasi: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getAkumulasi',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// 9. Detail_GetResumeCrBayar
  getDetailResumeCrBayar: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetResumeCrBayar',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// 10. Detail_GetResumeJRCare
  getDetailResumeJRCare: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_SANTUNAN',
      Tipe: 'GetResumeJRCare',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// 11. Detail_getListDispo
  getDetailListDispo: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getListDispo',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// 12. Detail_GetResumeTL
  getDetailResumeTL: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetResumeTL',
      Params: { 
        "id": idTlRegister
      }
    });
  }
};

export default otorisasiApi;