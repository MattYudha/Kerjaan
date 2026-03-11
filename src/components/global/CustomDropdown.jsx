import { Dropdown } from 'primereact/dropdown';
import { TbChevronDown } from 'react-icons/tb';

const dropdownPT = {
  root: ({ state, props }) => ({
    className: `w-full border rounded-[0.5rem] flex items-center justify-between outline-none transition-colors ${
      props.disabled 
        ? '!bg-[#F4F4F4] !border-[#e0e1e1] !cursor-not-allowed !opacity-100' 
        : state.focused ? 'bg-white border-[#0880e7] ring-1 ring-[#0880e7]/20 cursor-pointer' : 'bg-white border-[#e0e1e1] hover:border-[#b0b4b8] cursor-pointer'
    }`
  }),
  input: ({ props }) => ({
    className: `px-[0.75rem] py-[0.625rem] font-semibold text-[0.75rem] focus:outline-none w-full bg-transparent ${
      props.disabled ? '!text-[#8F9395] !cursor-not-allowed' : 'text-[#A7AAAC]'
    }`
  }),
  trigger: {
    className: 'w-auto px-[0.75rem] flex items-center justify-center shrink-0'
  },
  panel: {
    className: 'bg-white border border-[#d9d9d9] rounded-[0.5rem] shadow-lg mt-[0.25rem] overflow-hidden'
  },
  list: {
    className: 'py-1 flex flex-col m-0 p-0 list-none'
  },
  item: ({ context }) => ({
    className: `px-[0.75rem] py-[0.625rem] text-left text-[0.75rem] text-[#44484a] cursor-pointer transition-colors ${
      context.selected 
        ? 'bg-[#e1e9ff]' 
        : context.focused ? 'bg-[#f2f5ff]' : 'hover:bg-[#f2f5ff]'
    }`
  }),
  emptyMessage: {
    className: 'px-[0.75rem] py-[0.625rem] text-[0.75rem] text-[#8f9395]'
  }
};

const CustomChevron = () => <TbChevronDown className="w-[1.25rem] h-[1.25rem] text-[#8f9395]" />;
const PrimeLoadingIcon = () => <i className="pi pi-spinner pi-spin text-[#0880e7] text-[1.25rem]"></i>;

export default function CustomDropdown({
  label,
  value,
  options,
  onChange,
  onOpen,            
  isLoading = false, 
  placeholder = "-- PILIH --",
  disabled = false,
  className = "",
  dropdownClassName = ""
}) {
  return (
    <div className={`flex flex-col gap-[0.375rem] ${className}`}>
      {label && (
          <label className="font-medium text-[0.75rem] text-[#8F9395] leading-[1.25rem]">
              {label}
          </label>
      )}
      <Dropdown 
        value={value} 
        options={options} 
        onChange={(e) => onChange(e.value)} 
        onShow={onOpen} 
        loading={isLoading} 
        loadingIcon={PrimeLoadingIcon}
        placeholder={placeholder} 
        dropdownIcon={CustomChevron}
        pt={dropdownPT}
        disabled={disabled}
        className={dropdownClassName}
      />
    </div>
  );
}