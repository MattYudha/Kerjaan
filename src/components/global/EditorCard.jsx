import { useRef } from 'react'
import { Editor } from 'primereact/editor'
import { Button } from 'primereact/button'

export default function EditorCard({ value, onChange, onSave }) {
  const editorRef = useRef(null)

  const handleUndo = () => {
    if (editorRef.current) editorRef.current.getQuill().history.undo()
  };

  const handleRedo = () => {
    if (editorRef.current) editorRef.current.getQuill().history.redo()
  };

  const renderHeader = () => {
    return (
      <span className="ql-formats flex items-center gap-1 m-0">
        <button type="button" onClick={handleUndo} className="p-1 hover:bg-gray-100 rounded text-gray-500 flex items-center justify-center w-7 h-7 cursor-pointer" title="Undo">
          <i className="pi pi-undo text-sm"></i>
        </button>
        <button type="button" onClick={handleRedo} className="p-1 hover:bg-gray-100 rounded text-gray-500 flex items-center justify-center w-7 h-7 cursor-pointer" title="Redo">
          <i className="pi pi-refresh text-sm"></i>
        </button>

        <span className="w-[1px] h-5 bg-gray-300 mx-1"></span>
        
        <button className="ql-align" value="" aria-label="Align Left"></button>
        <button className="ql-align" value="center" aria-label="Align Center"></button>
        <button className="ql-align" value="right" aria-label="Align Right"></button>
        <button className="ql-align" value="justify" aria-label="Justify"></button>

        <span className="w-[1px] h-5 bg-gray-300 mx-1"></span>

        <button className="ql-bold" aria-label="Bold"></button>
        <button className="ql-italic" aria-label="Italic"></button>
        <button className="ql-underline" aria-label="Underline"></button>
        <button className="ql-strike" aria-label="Strikethrough"></button>
      </span>
    )
  }

  const modules = {
    history: { delay: 1000, maxStack: 100, userOnly: true }
  }

  return (
    <div className="w-full max-w-[380px] mx-auto bg-white p-4 rounded-xl shadow-md border border-gray-100 flex flex-col relative pb-6">
      <h3 className="text-gray-700 font-semibold text-sm mb-3 ml-1">File</h3>

      <div className="mb-4">
        {/* style for editor */}
        <style>{`
          .p-editor-container .p-editor-toolbar {
              border-top-left-radius: 0.5rem; border-top-right-radius: 0.5rem;
              background-color: #ffffff; border-color: #e5e7eb; padding: 0.5rem;
          }
          .p-editor-container .p-editor-content {
              border-bottom-left-radius: 0.5rem; border-bottom-right-radius: 0.5rem; border-color: #e5e7eb;
          }
          .ql-editor { color: #6b7280; font-size: 13px; line-height: 1.6; }
          .p-editor-toolbar button { width: 28px !important; height: 28px !important; }
        `}</style>

        <Editor 
          ref={editorRef}
          value={value} 
          onTextChange={(e) => onChange(e.htmlValue)} 
          headerTemplate={renderHeader()} 
          modules={modules}
          style={{ height: '520px' }} 
          placeholder="Ketik surat di sini..."
        />
      </div>

      <Button 
        className="w-full bg-[#0d426b] hover:bg-[#0a3150] border-none text-white py-2.5 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        onClick={onSave}
      >
        <span>Simpan Draft</span>
        <i className="pi pi-save text-sm"></i>
      </Button>
    </div>
  )
}