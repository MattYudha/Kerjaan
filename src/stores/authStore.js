import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import authApi from '../services/api/authApi'

import { keysToCamelCase } from '../utils/helpers'

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoginLoading: false, 
            error: null,
            
            setError: (msg) => set({ error: msg }),
            login: async (username, password) => {
                set({ isLoginLoading: true, error: null })
                
                try {
                    const loginRes = await authApi.fakeLogin(username, password)
                    const loginResult = loginRes.data?.SSO_SES_LOGIN?.[0]

                    if (loginResult && loginResult.SESSION_ID) {
                        
                        const attrRes = await authApi.getUserAttribute(username, loginResult.SESSION_ID)
                        const userData = attrRes.data?.SSO_SES_LOGIN?.[0]
                        
                        if (userData) {
                            set({
                                user: keysToCamelCase(userData), 
                                isAuthenticated: true,           
                                isLoginLoading: false
                            })
                            return userData 
                        } else {
                            set({ 
                                isLoginLoading: false,
                                error: 'Gagal mendapatkan atribut user' 
                            })
                            return false
                        }
                    } else {
                        set({ 
                            user: null, 
                            isAuthenticated: false, 
                            isLoginLoading: false, 
                            error: "Login gagal, periksa lagi username, password, dan captcha" 
                        })
                        return false
                    }
                } catch (err) {
                    console.error("Login error:", err)
                    set({ 
                        user: null, 
                        isAuthenticated: false, 
                        isLoginLoading: false, 
                        error: err.message || 'System error occurred'
                    })
                    return false
                }
            },

            logout: () => {
                set({ 
                    user: null, 
                    isAuthenticated: false, 
                    error: null,
                    isLoginLoading: false,
                })
                localStorage.removeItem('auth-storage') 
            }
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),

            merge: (persistedState, currentState) => {
                if (!persistedState) return currentState;
                let safeUser = persistedState.user;
                try {
                    if (safeUser) {
                        safeUser = keysToCamelCase(safeUser);
                    }
                } catch (error) {
                    console.error("Gagal convert data user:", error);
                }

                return {
                    ...currentState,
                    ...persistedState,
                    user: safeUser,
                };
            },

            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated
            })
        }
    )
)

export default useAuthStore