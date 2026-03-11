import { useLayoutEffect, useContext, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// import layout context
import { LayoutContext } from '../contexts/LayoutContext'

// import component
import EditorCard from '../components/global/EditorCard'
import ActionFeedbackOverlay from '../components/global/ActionFeedbackOverlay'

export default function DetailMAB() {
  // -- start of header setup
  const { updateHeader } = useContext(LayoutContext)
  useLayoutEffect(() => {
    // update the global header title when this component mounts
    updateHeader(
      'Edit Isi Surat', 
    )
  }, [updateHeader])
  // -- end of header setup
  
  const navigate = useNavigate()
  const location = useLocation();
  const caseData = location.state.caseData || {}

  const[showFeedbackOverlay, setShowFeedbackOverlay] = useState(false)
  const[text, setText] = useState(caseData.isiSurat || '')

  return (
    // main content wrapper
    <div className="px-[1.25rem] py-[1.25rem] flex flex-col gap-[1.25rem]">
      {/* render the main editable letter card */}
      <EditorCard
        value={text}
        onChange={setText}
        onSave={() => setShowFeedbackOverlay(true)}
      />

      <ActionFeedbackOverlay
        isOpen={showFeedbackOverlay}
        variant='success'
        title={'Draft Berhasil Disimpan'}
        subtitle={'Draft surat telah tersimpan dan dapat dilanjutkan kembali kapan saja'}
        primaryButtonTitle={'LANJUT EDIT SURAT'}
        secondaryButtonTitle={'KEMBALI'}
        onPrimaryButtonClick={() => setShowFeedbackOverlay(false)}
        onSecondaryButtonClick={() => navigate(-1)}
      />
    </div>
  )
}