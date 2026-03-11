import apiClient from "../lib/axios"

const endpoint = 'WS_JServices.ashx'
const category = 'SSO_SES_LOGIN'

const authApi = {
  fakeLogin: (userName, sessionStr) => {
    return apiClient.post(endpoint, {
      Cat: category,
      Tipe: 'fakeLogin',
      Params: {
        userName: userName,
        Session: sessionStr 
      }
    })
  },

  getUserAttribute: (usernameData, sessionID) => {
    return apiClient.post(endpoint, {
      Cat: category,
      Tipe: 'AttributenyaUser',
      Params: {
        username: usernameData,
        SessionID: sessionID 
      }
    })
  }
}

export default authApi