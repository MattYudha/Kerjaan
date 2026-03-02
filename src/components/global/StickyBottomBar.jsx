export default function StickyBottomBar({ children }) {
    return (
        <div className="sticky bottom-0 z-40 mt-auto flex flex-col shadow-[0_-4px_15px_rgba(0,0,0,0.04)]">
            {children}
        </div>
    )
}