import apiClient from "../lib/axios";

const endpoint = 'WS_JServices.ashx';

const documentApi = {
// Santunan / View Detail / Detail_loadDokSant
  getRequirementDocumentSantunan: (noBerkas) => {
    return apiClient.post(endpoint, {
      Cat: 'PL_BERKAS_SANTUNAN',
      Tipe: 'loadDokSant',
      Params: {
          "id": noBerkas,
      }
    });
  },
};

export default documentApi;