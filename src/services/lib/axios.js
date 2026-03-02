import axios from 'axios'
import env from '../../utils/env'

import useAuthStore from '../../stores/authStore'

const apiClient = axios.create({
    baseURL: env.VITE_SERVER_API_URL,
    timeout: env.VITE_SERVER_API_TIMEOUT,
    headers: {
        'APIKey': env.VITE_API_KEY,
    },

    transformResponse: [function(data) {
        try {
            return JSON.parse(data)
        // eslint-disable-next-line no-unused-vars
        } catch(e) {
            return data
        }
    }],
})

apiClient.interceptors.request.use(
    (config) => {
        const token = env.VITE_SERVER_BEARER_TOKEN
        if (token)
            config.headers.Authorization = `Bearer ${token}`

        return config;
    },
    (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            const { isAuthenticated, logout } = useAuthStore.getState()

            if(isAuthenticated) {
                logout()
                alert('Sesi telah berakhir, silahkan login kembali')
                window.location.href = '/'
            }
        }
        return Promise.reject(error)
    }
)

export default apiClient