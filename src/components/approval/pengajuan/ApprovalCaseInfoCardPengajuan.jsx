import Badge from "../../global/Badge"
import CideraDescriptionBadge from "../../global/CideraDescriptionBadge"

export default function ApprovalCaseInfoCardPengajuan({
  alertMessage = 'Berkas Sudah Diteruskan Pada Proses Berikutnya!',
  registerType = 'Register Santunan',
  name = 'MUHAMMAD ABDUL HARIS',
  registerId = '0200-2025-000048.R6WBN',
  caseType = 'LL' // supports ll or md
}) {
  const isLL = caseType === 'LL'

  return (
    <div className="bg-white rounded-[1rem] shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.05)] border-b-[6px] border-[#004c98] overflow-hidden flex flex-col">
      {/* top alert banner, only shows up if there is a message */}
      {alertMessage && (
        <div className="mx-[1.25rem] mt-[1.25rem] bg-[#fef9eb] border-l-[4px] border-[#eec572] px-[0.75rem] py-[0.5rem]">
          <span className="font-medium text-[0.75rem] text-[#8c6b16]">
            {alertMessage}
          </span>
        </div>
      )}

      {/* primary card content */}
      <div className="px-[1.25rem] pb-[1.25rem] pt-[1rem] flex flex-col gap-[0.25rem]">
        {/* show what kind of register this is */}
        <span className="font-semibold text-[0.775rem] text-[#a7aaac]">
          {registerType}
        </span>
        
        {/* main name heading */}
        <h2 className="font-bold text-[1rem] text-[#525252] leading-tight mb-[0.5rem]">
          {name}
        </h2>

        {/* bottom row for id and type badges */}
        <div className="flex items-center justify-between mt-[0.15rem]">
          {/* id badge with custom tracking */}
          <Badge variant="basic" className="font-bold !text-[0.7rem]" pill={true}>
            {registerId}
          </Badge>

          {/* type badge color logic */}
          <CideraDescriptionBadge variant={isLL ? "info" : "danger"} pill={true}>
            {caseType}
          </CideraDescriptionBadge>
        </div>
      </div>
    </div>
  )
}