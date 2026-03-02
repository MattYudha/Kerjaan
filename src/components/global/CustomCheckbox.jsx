import { Checkbox } from 'primereact/checkbox'

export default function CustomCheckbox({
  checked,
  onChange,
  variant = 'info', // accepted values: 'info' | 'success' | 'warning' | 'danger'
  disabled = false,
  className = ''
}) {
  const colors = {
    info: {
      checkedBg: 'bg-[#0a416d]',
      checkedBorder: 'border-[#0a416d]',
      hoverBorder: 'hover:border-[#0a416d]'
    },
    success: {
      checkedBg: 'bg-[#2ba189]',
      checkedBorder: 'border-[#2ba189]',
      hoverBorder: 'hover:border-[#2ba189]'
    },
    warning: {
      checkedBg: 'bg-[#f5a623]',
      checkedBorder: 'border-[#f5a623]',
      hoverBorder: 'hover:border-[#f5a623]'
    },
    danger: {
      checkedBg: 'bg-[#ef4444]',
      checkedBorder: 'border-[#ef4444]',
      hoverBorder: 'hover:border-[#ef4444]'
    }
  }

  // fallback ke 'info' kalau variant yang dimasukin salah
  const activeColor = colors[variant] || colors.info

  // inject tailwind classes to primereact checkbox
  const checkboxPT = {
    box: ({ context, props }) => ({
      className: `w-[1.375rem] h-[1.375rem] flex items-center justify-center rounded-[0.25rem] border-[2px] transition-colors ${
        props.disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
      } ${
        context.checked
          ? `${activeColor.checkedBg} ${activeColor.checkedBorder} text-white` // when checked
          : `bg-white border-[#c2c5c6] ${!props.disabled && activeColor.hoverBorder}` // when unchecked
      }`
    }),
    icon: {
      className: 'w-[0.875rem] h-[0.875rem] text-white stroke-[2px]'
    }
  }

  return (
    <Checkbox
      checked={checked}
      onChange={(e) => onChange(e.checked)} // kita langsung lempar nilai boolean (true/false)-nya aja biar gampang
      disabled={disabled}
      pt={checkboxPT}
      className={className}
    />
  )
}