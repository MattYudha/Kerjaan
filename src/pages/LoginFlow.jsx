import { useState, useEffect } from 'react'
import InputField from '../components/InputField'
import Button from '../components/Button'

export default function LoginFlow({ onLoginComplete }) {
  const [phase, setPhase] = useState('initial') // initial -> visible -> animate -> done
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Phase 1: Content becomes visible
    const visibleTimer = setTimeout(() => setPhase('visible'), 100)

    // Phase 2: Start the slide animation
    const animateTimer = setTimeout(() => setPhase('animate'), 2000)

    // Phase 3: Animation complete
    const doneTimer = setTimeout(() => setPhase('done'), 2800)

    return () => {
      clearTimeout(visibleTimer)
      clearTimeout(animateTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  const handleTap = () => {
    if (phase === 'visible') {
      setPhase('animate')
      setTimeout(() => setPhase('done'), 800)
    }
  }

  const isAnimating = phase === 'animate' || phase === 'done'

  const handleLogin = () => {
    setIsLoading(true)
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false)
      onLoginComplete?.()
    }, 1000)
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

          <div className="flex flex-col gap-[1rem] mt-[1.25rem]">
            <InputField
              label="USERNAME / EMAIL"
              placeholder="Masukkan email anda"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <InputField
              label="KATA SANDI"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* Captcha */}
            <div className="flex flex-col gap-[0.5rem]">
              <label className="font-['Inter'] font-bold text-[0.625rem] text-[#8f9395]">
                VERIFIKASI KEAMANAN
              </label>
              <div className="flex gap-[0.5rem] items-stretch h-[2.75rem]">
                <div className="flex-1 flex items-center border border-[#d9d9d9] rounded-[0.5rem] px-[1rem] bg-[#f4f4f4]">
                  <span className="font-['Montserrat'] font-bold italic text-[0.75rem] text-[#004c98] line-through">
                    JR7X2
                  </span>
                </div>
                <button className="px-[1rem] bg-[#e0e1e1] text-[#8f9395] border border-[#e0e1e1] rounded-[0.5rem] font-['Inter'] font-semibold text-[0.625rem] tracking-[-0.00125rem]">
                  KODE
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
              disabled={isLoading}
            >
              {isLoading ? 'MEMPROSES...' : 'MASUK KE AKUN'}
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
