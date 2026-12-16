import type { CSSProperties, ReactNode } from 'react'

export const WHATSAPP_NUMBER = '5585999999999'

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.08em] font-display font-black tracking-tight leading-none ${className}`} aria-label="INUX">
      <span aria-hidden>INU</span>
      <svg aria-hidden viewBox="0 0 20 24" className="h-[0.78em] w-auto" strokeLinecap="square">
        <line x1="17" y1="2" x2="3" y2="22" stroke="#fff" strokeWidth="4.6" />
        <line x1="3" y1="2" x2="10" y2="12" stroke="#fff" strokeWidth="4.6" />
        <line x1="10" y1="12" x2="17" y2="22" stroke="#3BB54A" strokeWidth="4.6" />
      </svg>
    </span>
  )
}

export function WhatsIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  )
}

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Check({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12 5 5L20 7" />
    </svg>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] ${light ? 'bg-ink/5 text-ink' : 'glass text-white/80'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-volt" />
      {children}
    </span>
  )
}

/** A stylised phone case drawn in CSS, used for the art showcase and bento cards. */
export function PhoneCase({
  art,
  className = '',
  children,
  clear = false,
}: {
  art?: CSSProperties
  className?: string
  children?: ReactNode
  clear?: boolean
}) {
  return (
    <div
      className={`relative aspect-[9/18.5] overflow-hidden rounded-[22%/11%] ${clear ? 'border border-white/40 bg-white/10 backdrop-blur-sm' : ''} shadow-[0_30px_60px_-20px_rgba(10,10,30,.55),inset_0_0_0_2px_rgba(255,255,255,.15)] ${className}`}
      style={art}
    >
      {children}
      {/* Camera module */}
      <div className="absolute left-[7%] top-[4%] grid aspect-square w-[42%] grid-cols-2 gap-[8%] rounded-[28%] bg-black/25 p-[9%] backdrop-blur-md ring-1 ring-white/20">
        <span className="rounded-full bg-[#111] ring-2 ring-white/25" />
        <span className="rounded-full bg-[#111] ring-2 ring-white/25" />
        <span className="rounded-full bg-[#111] ring-2 ring-white/25" />
        <span className="m-[25%] rounded-full bg-white/60" />
      </div>
      {/* Gloss */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.28)_0%,transparent_32%,transparent_70%,rgba(255,255,255,.08)_100%)]" />
    </div>
  )
}
