import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import authApi from '@/services/api/authApi'

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoginLoading: false, 
            isCaptchaLoading: false,
            error: null,
            captchaError: null,
            captchaSessionId: null,

            // action helper to manually set error state
            setError: (msg) => set({ error: msg }),

            fetchCaptcha: async () => {
                // set loading state specifically for captcha
                set({ isCaptchaLoading: true, captchaError: null })
                try {
                    const randomSessionId = 'sess_' + Math.random().toString(36).slice(2, 10) + Date.now()
                    const response = await authApi.getCaptcha(randomSessionId)
                    const result = response.data?.SSO_SES_LOGIN?.[0]

                    if (result?.MODE === 'OK') {
                        set({
                            captchaSessionId: randomSessionId,
                            isCaptchaLoading: false,
                            captchaError: null
                        })
                        return result.MSG
                    } else {
                        // handle failure to load captcha from server
                        set({ 
                            isCaptchaLoading: false,
                            captchaError: 'gagal mendapatkan captcha' 
                        })
                        return null
                    }
                } catch (err) {
                    console.error(err)
                    // handle network or unexpected errors during captcha fetch
                    set({ captchaError: 'gagal mendapatkan captcha (network error)', isCaptchaLoading: false })
                    return null
                }
            },

            login: async (username, password, captchaInput) => {
                // set loading state specifically for login
                set({ isLoginLoading: true, error: null })
                try {
                    const { captchaSessionId } = get()

                    // captcha session availability
                    if (!captchaSessionId) {
                        set({ 
                            isLoginLoading: false,
                            error: 'sesi captcha berakhir, refresh halaman ini' 
                        })
                        return false
                    }

                    const encRes = await authApi.encryptPassword(password)
                    const encryptedPass = encRes.data?.Encrypt?.[0]?.MSG

                    // password encryption result
                    if (!encryptedPass) {
                        set({ 
                            isLoginLoading: false,
                            error: 'gagal meng-enkripsi password' 
                        })
                        return false
                    }

                    const loginRes = await authApi.loginUser(
                        username,
                        encryptedPass,
                        captchaSessionId,
                        captchaInput
                    )

                    const result = loginRes.data?.SSO_SES_LOGIN?.[0]

                    // verify the response mode from the server
                    if (result?.MODE === 'OK') {
                        const attrRes = await authApi.getUserAttribute(username, captchaSessionId)
                        const userData = attrRes.data?.SSO_SES_LOGIN?.[0]
                        
                        // check 3: user profile data availability
                        if (userData) {
                            set({
                                user: userData,
                                isAuthenticated: true,
                                isLoginLoading: false
                            })
                            return userData
                        } else {
                            // handle missing user data scenario
                            set({ 
                                isLoginLoading: false,
                                error: 'gagal mendapatkan atribut user' 
                            })
                            return false
                        }
                    } else {
                        // check 4: handle failed login attempt (wrong password or captcha)
                        // force a generic friendly error message
                        set({ 
                            user: null, 
                            isAuthenticated: false, 
                            isLoginLoading: false, 
                            error: "login gagal, periksa lagi username, password, dan captcha dengan benar" 
                        })
                        return false
                    }
                } catch (err) {
                    // catch block for unexpected errors (network issues or system crash)
                    console.error(err)
                    set({ 
                        user: null, 
                        isAuthenticated: false, 
                        isLoginLoading: false, 
                        error: err.message || 'system error occurred'
                    })
                    return false
                }
            },

            logout: () => {
                set({ 
                    user: null, 
                    isAuthenticated: false, 
                    captchaSessionId: null,
                    error: null,
                    captchaError: null,
                    isLoginLoading: false,
                    isCaptchaLoading: false
                })
                localStorage.removeItem('auth-storage') 
            }
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated
            })
        }
    )
)

export default useAuthStore