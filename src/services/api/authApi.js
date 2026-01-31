import apiClient from '@/services/lib/axios'

const endpoint = 'WS_JServices.ashx'
const category = 'SSO_SES_LOGIN'
const serverIP = '127.0.0.1'

export const authApi = {
    getCaptcha: (sessionKeys) => {
        return apiClient.post(endpoint, {
            Cat:category,
            Tipe: 'getCaptcha',
            Params: {
                keys: sessionKeys
            }
        })
    },

    encryptPassword: (plainPassword) => {
        return apiClient.post(endpoint, {
            Cat:category,
            Tipe: 'ENCRYPT',
            Params: {
                keys: plainPassword
            }
        })
    },

    loginUser: (inputUsername, encryptedPassword, sessionID, captchaCode) => {
        return apiClient.post(endpoint, {
            Cat: category,
            Tipe: 'loginEmail',
            Params: {
                username: inputUsername,
                pass: encryptedPassword,
                sessID: sessionID,
                captcha: captchaCode,
                ipServer: serverIP
            }
        })
    },

    getUserAttribute: (usernameData, sessionID) => {
        return apiClient.post(endpoint, {
            Cat: category,
            Tipe: 'AttributenyaUser',
            Params: {
                username: usernameData,
                sessID: sessionID,
                ip: serverIP
            }
        })
    }

}

export default authApi