import { useState, useEffect } from 'react'

// import stores
import useAuthStore from '../stores/authStore'

// import schema
import { authSchema } from '../schemas/authSchema'

// import components
import InputField from '../components/global/InputField'
import Button from '../components/global/Button'
import CaptchaInputField from '../components/global/CaptchaInputField'

// import icons
import { CgMicrosoft } from 'react-icons/cg'
import Badge from '../components/global/Badge'
import VerificationOverlay from '../components/global/VerificationOverlay'
import { TbCircleCheck } from 'react-icons/tb'


export default function LoginFlow({ onLoginComplete }) {
  // animation phases: initial -> visible -> animate -> done
  const [phase, setPhase] = useState('initial') 
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaImage, setCaptchaImage] = useState('')
  const [validationErrors, setValidationErrors] = useState({})

  // state to control the visibility of the verification overlay slider
  const [showVerification, setShowVerification] = useState(false)

  const { 
    fetchCaptcha, 
    login, 
    isLoginLoading,    
    isCaptchaLoading, 
    error,
    captchaError, 
    setError 
  } = useAuthStore()

  // fetch and set the captcha image code
  const loadCaptcha = async () => {
    const code = await fetchCaptcha()
    if (code) {
      setCaptchaImage(code)
    }
  }

  // handle typing in the inputs and clear errors on the fly
  const handleInputChange = (field, value) => {
    if (field === 'username') setUsername(value)
    if (field === 'password') setPassword(value)
    if (field === 'captcha') setCaptchaInput(value)

    // clear the specific field error once the user starts typing again
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({
        ...prev,
        [field]: undefined 
      }))
    }
    
    // clear global auth errors too
    if (error) setError(null)
  }

  // sequence the startup animations using timers
  useEffect(() => {
    const visibleTimer = setTimeout(() => setPhase('visible'), 100)
    const animateTimer = setTimeout(() => setPhase('animate'), 2000)
    const doneTimer = setTimeout(() => {
      setPhase('done') 
      // load captcha right when the animation finishes
      loadCaptcha()  
    }, 2800)

    // cleanup timers on unmount to prevent memory leaks
    return () => {
      clearTimeout(visibleTimer)
      clearTimeout(animateTimer)
      clearTimeout(doneTimer)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // allow user to skip the initial waiting period by tapping the screen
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
    // reset previous errors before we validate again
    setValidationErrors({})
    setError(null)

    // run the inputs against our zod schema
    const validationResult = authSchema.safeParse({
      username,
      password,
      captcha: captchaInput
    })

    // if validation fails, map the errors to our state and stop the login process
    if(!validationResult.success) {
      const formattedErrors = validationResult.error.format()
      setValidationErrors({
        username: formattedErrors.username?._errors[0],
        password: formattedErrors.password?._errors[0],
        captcha: formattedErrors.captcha?._errors[0]
      })
      return
    }
    
    // validation passed, show the loading overlay
    setShowVerification(true)

    // fire off the actual login request
    const userData = await login(username, password, captchaInput)

    if (userData) {
      // success, pass the data up to the parent
      onLoginComplete?.(userData)
    } else {
      // login failed, hide overlay, refresh captcha, and clear the input so user can try again
      setShowVerification(false)
      loadCaptcha()
      setCaptchaInput('')
    }
  }

  return (
    <div
      onClick={phase === 'visible' ? handleTap : undefined}
      className="relative w-full min-h-screen bg-[#004c98] overflow-hidden cursor-pointer"
    >
      {/* branding unit (logo + title) */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isAnimating
            ? 'top-[17.5%] -translate-y-1/2' 
            : 'top-1/2 -translate-y-1/2' 
        }`}
      >
        <img
          src="/assets/images/jasa-raharja-logo.png"
          alt="Jasa Raharja"
          className={`h-[4.5rem] w-[4.5rem] object-contain transition-opacity duration-700 ease-out ${
            phase === 'initial' ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <div
          className={`flex flex-col items-center gap-[0.875rem] mt-[1rem] transition-opacity duration-700 ease-out delay-150 ${
            phase === 'initial' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <h1 className="font-extrabold text-[1.5rem] text-white text-center tracking-[-0.003rem] leading-normal w-[15.625rem]">
            APLIKASI SANTUNAN ONLINE
          </h1>
          <p className="font-extrabold text-[0.75rem] text-[#e1e9ff] tracking-[-0.0015rem]">
            PT JASA RAHARJA
          </p>
        </div>
      </div>

      {/* login form container */}
      <div
        className={`absolute left-0 right-0 bottom-0 bg-white rounded-t-[1.5rem] transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden ${
          isAnimating
            ? 'top-[35%]' 
            : 'top-[100%]' 
        }`}
      >
        <div className="h-full overflow-y-auto pt-[1.5rem] px-[1.5rem] pb-[1.5rem] flex flex-col max-w-[24.5rem] mx-auto relative">
          <h2 className="font-extrabold text-[1rem] text-[#004c98]">
            MASUK
          </h2>
          <p className="font-bold text-[0.625rem] text-[#8f9395] mt-[0.5rem] leading-tight">
            MASUK MENGGUNAKAN USERNAME DAN KATA SANDI YANG TELAH TERDAFTAR
          </p>

          {/* error box where props from auth store */}
          {error && (
            <Badge variant='danger' className='mt-4'>
              <strong>{error}</strong>
            </Badge>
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
            <CaptchaInputField 
              value={captchaInput}
              onChange={(val) => handleInputChange('captcha', val)}
              captchaImage={captchaImage}
              isCaptchaLoading={isCaptchaLoading}
              captchaError={captchaError}
              onReload={loadCaptcha}
              error={validationErrors.captcha}
            />
          </div>

          <div className="flex gap-[0.5rem] mt-[1.25rem]">
            <Button variant="secondary" width="full">KEMBALI</Button>
            <Button
              variant="primary"
              width="full"
              onClick={handleLogin}
              disabled={isLoginLoading || isCaptchaLoading}
            >
              MASUK KE AKUN
            </Button>
          </div>

          <div className="flex items-center gap-[0.75rem] my-[1rem]">
            <div className="flex-1 h-[0.0625rem] bg-[#e0e1e1]" />
            <span className="font-semibold text-[0.625rem] text-[#cfd0d1]">
              ATAU
            </span>
            <div className="flex-1 h-[0.0625rem] bg-[#e0e1e1]" />
          </div>

          <Button
            variant="secondary"
            width="full"
            icon={CgMicrosoft}
          >
            SINGLE SIGN ON (SSO)
          </Button>

          <div className="flex items-center justify-center gap-[0.25rem] mt-[1.4rem]">
            <span className="font-semibold text-[0.7rem] text-[#8f9395]">
              BUTUH BANTUAN?
            </span>
            <button className="font-semibold text-[0.7rem] text-[#0078f0] hover:underline">
              HUBUNGI SERVICE DESK
            </button>
          </div>
        </div>

      {/* verification animation overlay */}
      <VerificationOverlay 
        isOpen={showVerification}
        isLoading={true}
        variant="info"
        icon={TbCircleCheck}
        title="Memverifikasi Kredensial Anda"
        subtitle="Mohon tunggu sebentar"
      />        
      </div>
    </div>
  )
}