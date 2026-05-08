export default function SectionLabel({ children, center = false }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
      <span className="text-accent2 text-xs uppercase tracking-widest font-medium">
        {children}
      </span>
      {!center && (
        <span className="flex-1 h-px bg-border max-w-[60px]" />
      )}
    </div>
  )
}
