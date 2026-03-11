import apiClient from "../lib/axios";

const endpoint = 'WS_JServices.ashx';

const approvalApi = {

// ===========
// #region GL
// ===========

// get list data gl
  getGl: (idKantor, tglAwal, tglAkhir, userActive) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_GL',
      Tipe: 'gmaList_Otorisasi',
      Params: {
        "idKantor": idKantor,
        "jnsPeriode": "default",
        "tglawal": tglAwal,
        "tglAkhir": tglAkhir,
        "RS": "ALL",
        "statusJaminan": "GL", 
        "userActive": userActive,
        "idJaminan": "ALL",
        "namaKorban": "ALL",
        "lvl": "ALL"
      }
    });
  },

// get header data gl
  getHeaderGl: (idJaminan) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_GL',
      Tipe: 'gldLOAD_Header',
      Params: {
        "idJaminan": idJaminan
      }
    });
  },
  
// get detail data gl
  getHistoryGl: (idKorban) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_GL',
      Tipe: 'lodgetHistGL',
      Params: {
        "idKorban": idKorban
      }
    });
  },

// get detail informasi gl
  getInfoGl: (idJaminan, idKantor) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_GL',
      Tipe: 'gliLOAD_GL_INFO',
      Params: {
        "idJaminan": idJaminan,
        "idKantor": idKantor
      }
    });
  },

// get detail informasi korban gl
  getInfoKorban: (idJaminan) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_GL',
      Tipe: 'gliLOAD_KORBAN_INFO',
      Params: {
        "idJaminan": idJaminan,
      }
    });
  },

// ===================
// #endregion GL
// ===================
 
// ================
// #region Register
// ================  

// get data register
  getRegister: (idKantor, tglAwal, tglAkhir) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'loadSumRegProses',
      Params: {
          "1-kantor": idKantor,
          "2-tglawal": tglAwal,
          "3-tglakhir": tglAkhir,
          "4-PosCari": "SO", 
          "5-StsCari": "SLL",
          "6-JnsCari": "1"
      }
    });
  },

// get data approve
  getDataApprove: (idKorban, idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_APPROVAL',
      Tipe: 'GetDataApprove',
      Params: {
        "idKorban": idKorban,
        "idSearch": idTlRegister,
        "mode": "register",
        "pos": "SO"
      }
    });
  },

// get detail current payment
  getDetailCurrentPayment: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getCurrentPayment',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// get detail akumulasi
  getDetailAkumulasi: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getAkumulasi',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// get detail akumulasi
  getDetailResumeCrBayar: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetResumeCrBayar',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// get detail resume jr care
  getDetailResumeJRCare: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetResumeJRCare',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// get detail list disposisi
  getDetailListDispo: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'getListDispo',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// get detail resume tindak lanjut
  getDetailResumeTL: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetResumeTL',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// Detail_GetOtorize
  getDetailOtorize: (idTlRegister) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPS_REG_SEM',
      Tipe: 'GetOtorize',
      Params: { 
        "id": idTlRegister
      }
    });
  },

// send data approve
  sendDataApprove: (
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
  ) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_APPROVAL',
      Tipe: 'SaveApproveReg',
      Params: { 
        "1-ID_TL_REGISTER": idTlRegister,
        "2-NO_BERKAS": noBerkas,
        "3-NO_REGISTER": noRegister,
        "4-STATUS_APPROVE": statusApprove,
        "5-DISPOSISI": disposisi,
        "6-TL_FLAG": tlFlag,
        "7-IS_MAB": isMab,
        "8-ISI_SURAT": isiSurat,
        "9-USR": activeUserId, 
        "10-LVL": activeUserLvl
      }
    })
  },

// ================
// #endregion Register
// ================ 

// ==============
// #region JRCare
// ==============

// Cari Data_getConfirmJRCare
  getJrcareVerifikasi: (idKantor, tglAwal, tglAkhir) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_JRCARE_CONFIRM',
      Tipe: 'getConfirmJRCare',
      Params: {
          "kantor": idKantor,
          "tglAwal": tglAwal,
          "tglAkhir": tglAkhir,
          "pos": "otorize",
          "sts": "SC",
          "jns": "1"
      }
    });
  },

  getDetailInfoJrCare: (idConfirm) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_JRCARE_CONFIRM',
      Tipe: 'GetResume',
      Params: { 
        "id": idConfirm
      }
    });
  },

  getDetailPengajuanJrCare: (idConfirm) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_JRCARE_CONFIRM',
      Tipe: 'GetAju_dasi',
      Params: { 
        "id": idConfirm
      }
    });
  },

  getDetailHasilVerifikasiJrCare: (idConfirm) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_JRCARE_CONFIRM',
      Tipe: 'GetConfirm_jrcare',
      Params: { 
        "id": idConfirm
      }
    });
  },

  getDdlKesimpulanVerifikasiJrCare: () => {
    return apiClient.post(endpoint, {
      Cat: 'PL_BIND_DDL',
      Tipe: 'ddlHasilJRcare',
      Params: { 
        "id": "null"
      }
    });
  },

  getDdlAlasanPenolakanJrCare: () => {
    return apiClient.post(endpoint, {
      Cat: 'PL_BIND_DDL',
      Tipe: 'ddlJRCareReturnReason',
      Params: { 
        "id": "null"
      }
    });
  },

// ==============
// #endregion JRCare
// ==============

// ============================
// #region Pengajuan / Santunan
// ============================

// Cari Data_SantunanSum
  getPengajuan: (idKantor, tglAwal, tglAkhir, userActive) => {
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
          "8-STATUS_PROSES": "ALL",
          "9-OTORISASI_FLAG": "null",
          "10-NAMA_PEMOHON": "null",
          "11-KODE_RS": "null",
          "12-DILIMPAHKAN_KE": idKantor,
          "13-USER_LOGIN": userActive || "", 
          "14-USER_KANTOR": idKantor,
          "15-POSISI_CARI": "BO"
      }
    });
  },

// Proses_GetDataApprove
  getDataApproveSantunan: (idKorban, noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_APPROVAL',
      Tipe: 'GetDataApprove',
      Params: {
        "idKorban": idKorban,
        "idSearch": noBerkas,
        "mode": "santunan",
        "pos": "BO"
      }
    });
  },

// Detail_GetResumeCrBayar
  getDetailResumeCrBayarSantunan: (noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_SANTUNAN',
      Tipe: 'GetResumeCrBayar',
      Params: { 
        "id": noBerkas
      }
    });
  },

// Detail_getCurrentPayment
  getDetailCurrentPaymentSantunan: (noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_SANTUNAN',
      Tipe: 'getCurrentPayment',
      Params: { 
        "id": noBerkas
      }
    });
  },

// Detail_getAkumulasi
  getDetailAkumulasiSantunan: (noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_SANTUNAN',
      Tipe: 'getAkumulasi',
      Params: { 
        "id": noBerkas
      }
    });
  },

// Detail_getListDispo
  getDetailListDispoSantunan: (noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_DISPOSISI',
      Tipe: 'getListDispo',
      Params: { 
        "id": noBerkas
      }
    });
  },

// Detail_cbPosisiBeforeReg
  getDetailCbPosisiBeforeReg: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cbPosisiBeforeReg",
      Params: {
        "id": "3"
      }
    });
  },

// Detail_cboKesimpulan
  getDetailCboKesimpulan: () => {
    return apiClient.post(endpoint, {
      Cat: 'PL_BIND_DDL',
      Tipe: 'cboKesimpulan',
      Params: { 
        "id": "null" 
      }
    });
  },

// Detail_cboOtorisasi
  getDetailCboOtorisasi: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cboOtorisasi",
      Params: {
        "id": "null"
      }
    });
  },

// Detail_cboJenisPembayaran
  getDetailCboJenisPembayaran: () => {
    return apiClient.post(endpoint, {
      Cat: "PL_BIND_DDL",
      Tipe: "cboJenisPembayaran",
      Params: {
        "id": "null"
      }
    });
  },

// send data approve santunan
  sendDataApproveSantunan: (
    noBerkas, 
    statusApprove,
    disposisi, 
    timer,
    activeUserId,
    activeUserLvl,
  ) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_OPR_APPROVAL',
      Tipe: 'SaveApprove',
      Params: { 
        "1-NO_BERKAS": noBerkas,
        "2-STATUS_APPROVE": statusApprove,
        "3-DISPOSISI": disposisi,
        "4-TIMER": timer,
        "5-USR": activeUserId, 
        "6-LVL": activeUserLvl
      }
    })
  },

// ===============================
// #endregion Pengajuan / Santunan
// ===============================

// =============
// #region Other
// =============

// Detail_FND_KTR_LOKET
  getDetailFindKantorLoket: () => {
    return apiClient.post(endpoint, {
      Cat: 'DASI_BIND_DDL',
      Tipe: 'FND_KTR_LOKET',
      Params: { 
        "id": "null" 
      }
    });
  },
};

// ================
// #endregion Other
// ================

export default approvalApi;