import { useState, useEffect } from 'react'
import { authSchema } from '@/schemas/authSchema'
import InputField from '../components/InputField'
import Button from '../components/Button'
import useAuthStore from '@/stores/authStore'

export default function LoginFlow({ onLoginComplete }) {
  const [phase, setPhase] = useState('initial') // initial -> visible -> animate -> done
  
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaImage, setCaptchaImage] = useState('')
  const [validationErrors, setValidationErrors] = useState({})

  const { 
    fetchCaptcha, 
    login, 
    isLoginLoading,    
    isCaptchaLoading, 
    error,
    captchaError, 
    setError 
  } = useAuthStore()

  const loadCaptcha = async () => {
    const code = await fetchCaptcha()
    if (code) {
      setCaptchaImage(code)
    }
  }

  const handleInputChange = (field, value) => {
    // update state value
    if (field === 'username') setUsername(value)
    if (field === 'password') setPassword(value)
    if (field === 'captcha') setCaptchaInput(value)

    // clear error (only if that field currently has an error)
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({
        ...prev,
        [field]: undefined // reset this field error to undefined
      }))
    }
    
    // clear global error (red box) if user starts typing
    if (error) setError(null)
  }

  useEffect(() => {
    // Phase 1: Content becomes visible
    const visibleTimer = setTimeout(() => setPhase('visible'), 100)

    // Phase 2: Start the slide animation
    const animateTimer = setTimeout(() => setPhase('animate'), 2000)

    // Phase 3: Animation complete
    const doneTimer = setTimeout(() => {
      setPhase('done') 
      loadCaptcha()  
    },2800)

    return () => {
      clearTimeout(visibleTimer)
      clearTimeout(animateTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  const handleTap = () => {
    if (phase === 'visible') {
      setPhase('animate')
      setTimeout(() => {
        setPhase('done')
        loadCaptcha()
      }, 800)
    }
  }

  const isAnimating = phase === 'animate' || phase === 'done'

  const handleLogin = async () => {
    setValidationErrors({})
    setError(null)

    const validationResult = authSchema.safeParse({
      username,
      password,
      captcha: captchaInput
    })

    if(!validationResult.success) {
      const formattedErrors = validationResult.error.format()
      setValidationErrors({
        username: formattedErrors.username?._errors[0],
        password: formattedErrors.password?._errors[0],
        captcha: formattedErrors.captcha?._errors[0]
      })
      return
    }
    
    const userData = await login(username, password, captchaInput)

    if (userData) {
      onLoginComplete?.(userData)
    } else {
      loadCaptcha()
      setCaptchaInput('')
    }
  }

  return (
    <div
      onClick={phase === 'visible' ? handleTap : undefined}
      className="relative w-full min-h-screen bg-[#004c98] overflow-hidden cursor-pointer"
    >
      {/* Branding Unit (Logo + Title) - ONE unit, centered in header area */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isAnimating
            ? 'top-[17.5%] -translate-y-1/2' // Centered in 35% header area (35/2 = 17.5%)
            : 'top-1/2 -translate-y-1/2' // Centered on full screen
        }`}
      >
        {/* Logo */}
        <img
          src="/assets/images/jasa-raharja-logo.png"
          alt="Jasa Raharja"
          className={`h-[4.5rem] w-[4.5rem] object-contain transition-opacity duration-700 ease-out ${
            phase === 'initial' ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Title - fixed spacing from logo */}
        <div
          className={`flex flex-col items-center gap-[0.875rem] mt-[1rem] transition-opacity duration-700 ease-out delay-150 ${
            phase === 'initial' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <h1 className="font-['Inter'] font-extrabold text-[1.5rem] text-white text-center tracking-[-0.003rem] leading-normal w-[15.625rem]">
            APLIKASI SANTUNAN ONLINE
          </h1>
          <p className="font-['Inter'] font-extrabold text-[0.75rem] text-[#e1e9ff] tracking-[-0.0015rem]">
            PT JASA RAHARJA
          </p>
        </div>
      </div>

      {/* Login Form - slides up from bottom (Figma: 35% from top) */}
      <div
        className={`absolute left-0 right-0 bottom-0 bg-white rounded-t-[1.5rem] transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isAnimating
            ? 'top-[35%]' // Final position matching Figma (296px / 852px ≈ 35%)
            : 'top-[100%]' // Hidden below screen
        }`}
      >
        <div className="h-full overflow-y-auto pt-[1.5rem] px-[1.5rem] pb-[1.5rem] flex flex-col max-w-[24.5rem] mx-auto">
          <h2 className="font-['Inter'] font-extrabold text-[1rem] text-[#004c98]">
            MASUK
          </h2>
          <p className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395] mt-[0.5rem] leading-tight">
            MASUK MENGGUNAKAN USERNAME DAN KATA SANDI YANG TELAH TERDAFTAR
          </p>

          {/* Error Box */}
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-600 text-xs font-bold rounded-lg border border-red-200">
                {error}
            </div>
          )}

          <div className="flex flex-col gap-[1rem] mt-[1.25rem]">
            <InputField
              label="USERNAME / EMAIL"
              placeholder="Masukkan email anda"
              value={username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              error={validationErrors.username}
            />
            <InputField
              label="KATA SANDI"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              error={validationErrors.password}
            />

            {/* Captcha */}
            <div className="flex flex-col gap-[0.5rem]">
              <label className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395]">
                VERIFIKASI KEAMANAN
              </label>

              {/* Captcha Input */}
              <InputField 
                placeholder="Ketik kode di bawah ini..." 
                value={captchaInput}
                onChange={(e) => handleInputChange('captcha', e.target.value)}
                error={validationErrors.captcha}
              />

              {/* Captcha Image */}
              <div className="flex gap-[0.5rem] h-[3.5rem]">
                <div 
                  className="flex-1 relative flex items-center justify-center border-2 border-[#d9d9d9] rounded-[0.5rem] overflow-hidden select-none"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, #f0f0f0 25%, transparent 25%, transparent 50%, #f0f0f0 50%, #f0f0f0 75%, transparent 75%, transparent)',
                    backgroundSize: '10px 10px'
                  }}
                >
                  {/* Captcha Loading Condition */}
                  {isCaptchaLoading ? (
                      <span className="text-xs text-gray-400 font-mono animate-pulse">Memproses...</span>
                  ) : captchaError ? (
                      <span className="text-xs text-red-500 font-bold text-center px-2 leading-tight">
                        {captchaError}
                        <br/>
                        <span className="text-[0.5rem] font-normal text-gray-500">(Klik tombol refresh)</span>
                      </span>
                  ) : captchaImage ? (
                      <span 
                        className="font-mono font-black text-[1.5rem] text-[#004c98] tracking-[0.3em] italic"
                        style={{
                          textShadow: '2px 2px 0px rgba(0,0,0,0.1)',
                          transform: 'skewX(-10deg) rotate(-2deg)', 
                          filter: 'blur(0.4px)', 
                          textDecoration: 'line-through' 
                        }}
                      >
                        {captchaImage}
                      </span>
                  ) : (
                      <span className="text-xs text-gray-400 font-mono animate-pulse">Loading Kode...</span>
                  )}
                </div>
                
                {/* Refresh Button (has its own loading state) */}
                <button 
                    onClick={loadCaptcha}
                    type="button"
                    disabled={isCaptchaLoading} // disable only during refresh
                    className={`
                      w-[3.5rem] flex items-center justify-center border border-[#e0e1e1] rounded-[0.5rem] transition-all
                      ${isCaptchaLoading 
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed' // gray when loading
                          : 'bg-[#004c98] text-[#8f9395] hover:bg-gray-300 active:scale-95' // Normal State
                      }
                    `}
                    title="Ganti Kode"
                >
                   {/* Rotate Icon if Loading */}
                   <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className={isCaptchaLoading ? 'animate-spin' : ''}
                   >
                     <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                     <path d="M3 3v5h5"/>
                     <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
                     <path d="M16 21h5v-5"/>
                   </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-[0.5rem] mt-[1.25rem]">
            <Button variant="secondary" size="md" fullWidth>KEMBALI</Button>
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={handleLogin}
              disabled={isLoginLoading} // disable only during login
            >
              {isLoginLoading ? 'MEMPROSES...' : 'MASUK KE AKUN'}
            </Button>
          </div>

          {/* Separator */}
          <div className="flex items-center gap-[0.75rem] my-[1rem]">
            <div className="flex-1 h-[0.0625rem] bg-[#e0e1e1]" />
            <span className="font-['Inter'] font-semibold text-[0.625rem] text-[#cfd0d1]">
              ATAU
            </span>
            <div className="flex-1 h-[0.0625rem] bg-[#e0e1e1]" />
          </div>

          {/* SSO Button */}
          <Button
            variant="secondary"
            size="md"
            fullWidth
            icon={<img src="/assets/icons/microsoft-icon.svg" alt="Microsoft" className="w-[1rem] h-[1rem]" />}
          >
            SINGLE SIGN ON (SSO)
          </Button>

          {/* Help Link */}
          <div className="flex items-center justify-center gap-[0.25rem] mt-[1rem]">
            <span className="font-['Inter'] font-semibold text-[0.5rem] text-[#8f9395]">
              BUTUH BANTUAN?
            </span>
            <button className="font-['Inter'] font-semibold text-[0.5rem] text-[#0078f0] hover:underline">
              HUBUNGI SERVICE DESK
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}