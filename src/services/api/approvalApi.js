import apiClient from "../lib/axios";

const endpoint = 'WS_JServices.ashx'
const category = 'PL_OPS_REG_SEM'

const approvalApi = {
  getDaftarPersetujuan: (kantor, tglAwal, tglAkhir) => {
    return apiClient.post(endpoint, {
        Cat:category,
        Tipe: 'loadSumRegProses',
        Params: {
            "1-kantor": kantor,
            "2-tglawal": tglAwal,
            "3-tglakhir": tglAkhir,
            "4-PosCari": "SA",
            "5-StsCari": "SLL",
            "6-JnsCari": "1"
        }
    })
  }
};

export default approvalApi