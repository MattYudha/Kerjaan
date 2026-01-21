import { SearchIcon, CloseIcon } from './Icons'

export default function SearchBar({
  value = '',
  onChange,
  onClear,
  placeholder = 'Cari register atau nama'
}) {
  return (
    <div className="bg-white border border-[#e0e1e1] rounded-[0.625rem] px-[0.75rem] py-[0.5rem] flex items-center gap-[0.5rem]">
      <SearchIcon className="w-[1.125rem] h-[1.125rem] text-[#323638] shrink-0" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 bg-transparent outline-none font-['Inter'] text-[0.875rem] text-[#323638] placeholder:text-[#a7aaac] leading-[1.25rem] tracking-[-0.00175rem]"
      />
      {value && (
        <button onClick={onClear} className="shrink-0">
          <CloseIcon className="w-[1.125rem] h-[1.125rem] text-[#323638]" />
        </button>
      )}
      {!value && (
        <CloseIcon className="w-[1.125rem] h-[1.125rem] text-[#323638] shrink-0" />
      )}
    </div>
  )
}
