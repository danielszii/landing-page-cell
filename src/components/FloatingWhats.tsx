import { WhatsIcon, waLink } from './ui'

export default function FloatingWhats() {
  return (
    <a
      href={waLink('Olá INUX! Vim pelo site e quero atendimento.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com consultor online no WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-white/15 bg-card/80 py-2 pl-2 pr-5 shadow-[0_20px_50px_-15px_rgba(0,0,0,.7)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-volt/50"
    >
      <span className="relative grid h-11 w-11 place-items-center rounded-full bg-volt text-white shadow-[0_0_24px_rgba(59,181,74,.7)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 14v-2a9 9 0 0 1 18 0v2" />
          <path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z" />
          <path d="M18 17v1a3 3 0 0 1-3 3h-3" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-white text-volt">
          <WhatsIcon className="h-3 w-3" />
        </span>
      </span>
      <span className="hidden text-left sm:block">
        <span className="flex items-center gap-1.5 text-sm font-extrabold text-white">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-volt" />
            <span className="relative h-2 w-2 rounded-full bg-volt" />
          </span>
          Consultor Online
        </span>
        <span className="block text-[11px] font-medium text-white/55">Resposta em 2 min</span>
      </span>
    </a>
  )
}
