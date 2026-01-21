export default function StatusBar({ variant = 'light' }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-gray-900'

  return (
    <div className={`flex h-11 items-center justify-between px-6 py-1 ${textColor}`}>
      {/* Left - Time and Date */}
      <div className="flex items-center gap-2 text-xs font-medium">
        <span>9:41</span>
        <span>Mon Jun 9</span>
      </div>

      {/* Right - Status Icons */}
      <div className="flex items-center gap-1 py-1">
        <img
          src="/assets/icons/cellular-icon.svg"
          alt="Cellular"
          className="h-2.5 w-4"
        />
        <img
          src="/assets/icons/wifi-icon.svg"
          alt="WiFi"
          className="h-2.5 w-3.5"
        />
        <span className="text-xs font-medium">100%</span>
        <img
          src="/assets/icons/battery-icon.svg"
          alt="Battery"
          className="h-3 w-7"
        />
      </div>
    </div>
  )
}
