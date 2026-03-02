export default function CaptchaInputField({
  value = '',
  onChange,
  captchaImage = '',
  isCaptchaLoading = false,
  captchaError = null,
  onReload,
  error = null
}) {
  return (
    <div className="flex flex-col gap-[0.5rem]">
      <label className="font-bold text-[0.625rem] text-[#8f9395]">
        VERIFIKASI KEAMANAN
      </label>

      <div className="flex gap-[0.5rem] h-[2.8rem]">
        
        {/* combined input box and captcha image container */}
        <div 
          className={`flex-1 flex items-center border rounded-[0.5rem] overflow-hidden transition-colors bg-[#f9f9f9] ${
            error ? 'border-[#e43231] bg-[#fff5f5]' : 'border-[#d9d9d9]'
          }`}
        >
          {/* captcha text rendering on the left side */}
          <div className="pl-4 pr-2 h-full flex items-center justify-center select-none shrink-0">
            {isCaptchaLoading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="flex gap-[0.3rem]">
                  <div className="w-[0.2rem] h-[0.2rem] bg-[#004c98] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-[0.2rem] h-[0.2rem] bg-[#004c98] rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-[0.2rem] h-[0.2rem] bg-[#004c98] rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
                </div>
              </div>
            ) : captchaError ? (
              <span className="text-[0.65rem] text-red-500 font-bold leading-tight">
                Error Koneksi: Gagal Mendapatkan Captcha
              </span>
            ) : captchaImage ? (
              <span 
                className="font-mono font-black text-[1rem] text-[#22579b] tracking-widest italic"
                style={{
                  textDecoration: 'line-through',
                  textDecorationThickness: '2px',
                  textDecorationColor: '#22579b'
                }}
              >
                {captchaImage}
              </span>
            ) : (
              <span className="text-xs text-gray-400 font-mono animate-pulse">...</span>
            )}
          </div>

          {/* input field for typing the code right next to it */}
          {!captchaError && (
            <input
              type="text"
              className="flex-1 h-full w-full bg-transparent px-2 outline-none text-[0.75rem] text-[#004c98] placeholder-gray-400"
              placeholder={isCaptchaLoading ? "Memuat Captcha" : "Masukkan kode..."}
              value={isCaptchaLoading ? "" : value}
              onChange={(e) => onChange && onChange(e.target.value)}
              disabled={isCaptchaLoading}
            />
          )}
        </div>
        
        {/* blue regenerate code button with loading spinner state */}
        <button 
          onClick={onReload}
          type="button"
          disabled={isCaptchaLoading}
          className={`
            w-[4.5rem] flex items-center justify-center rounded-[0.5rem] transition-all font-bold text-[0.75rem] tracking-wider shrink-0
            ${isCaptchaLoading 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#0a416d] text-white hover:bg-[#083558] active:scale-95'
            }
          `}
          title="Generate Kode Baru"
        >
          {/* spinner on button when loading a new captcha */}
          {isCaptchaLoading ? (
            <i className="pi pi-spinner pi-spin text-gray-400 text-base"></i>
          ) : (
            <span>KODE</span>
          )}
        </button>
      </div>

      {/* captcha validation error message */}
      {error && (
        <span className="font-medium text-[0.625rem] text-[#e43231] animate-pulse">
          * {error}
        </span>
      )}
    </div>
  )
}