import axios from 'axios'
import env from '../../utils/env'

const apiClient = axios.create({
    baseURL: env.VITE_SERVER_API_URL,
    timeout: env.VITE_SERVER_API_TIMEOUT,
    headers: {
        'APIKey': env.VITE_API_KEY,
    },
    transformResponse: [function(data) {
        try {
            return JSON.parse(data)
        } catch(e) {
            return data
        }
    }],
})

// vars for the refresh token queue system
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })
    failedQueue = []
}

// request interceptor to auto attach token
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('app_token')
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
}, (error) => {
    return Promise.reject(error)
})

// response interceptor to handle 401 and auto refresh
apiClient.interceptors.response.use((response) => {
    return response
}, async (error) => {
    const baseURL = env.VITE_SERVER_API_URL
    const getTokenEndpoint = 'GetAccess'
    const originalRequest = error.config

    // if 401 unauthorized and we haven't retried yet
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
        
        // prevent infinite loop if the get token endpoint itself returns 401
        if (originalRequest.url && originalRequest.url.includes('GetAccess')) {
             return Promise.reject(error)
        }

        // if another request is currently refreshing the token, queue this one
        if (isRefreshing) {
            return new Promise(function(resolve, reject) {
                failedQueue.push({ resolve, reject })
            }).then(token => {
                originalRequest.headers['Authorization'] = `Bearer ${token}`
                return apiClient(originalRequest)
            }).catch(err => {
                return Promise.reject(err)
            })
        }

        originalRequest._retry = true
        isRefreshing = true

        try {
            // fetch new token using the specific endpoint and body
            const res = await axios.post(`${baseURL}/${getTokenEndpoint}`, {
                cat: "GetToken",
                tipe: "",
                params: { "p": "" }
            }, {
                headers: {
                    'APIKey': env.VITE_API_KEY
                }
            })

            // adjust this depending on the actual response structure from getaccess
            const newToken = res.data?.token || res.data?.TOKEN || res.data?.data?.token

            if (newToken) {
                // save the new token to local storage
                localStorage.setItem('app_token', newToken)
                
                // update headers for axios and the pending request
                apiClient.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
                originalRequest.headers['Authorization'] = `Bearer ${newToken}`
                
                processQueue(null, newToken)
                return apiClient(originalRequest) // retry the original failed request
            } else {
                throw new Error("failed to extract token from the response")
            }
        } catch (refreshError) {
            processQueue(refreshError, null)
            return Promise.reject(refreshError)
        } finally {
            isRefreshing = false
        }
    }

    return Promise.reject(error)
})

export default apiClient