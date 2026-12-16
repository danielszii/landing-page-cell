import { Arrow, Logo, WhatsIcon, waLink } from './ui'

const FOOTER_LINKS = [
  { href: '#cases', label: 'Tipos de cases' },
  { href: '#colecoes', label: 'Coleções de estampas' },
  { href: '#combos', label: 'Ofertas e combos' },
  { href: '#personalizar', label: 'Configurador Express' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-card px-5 pb-28 pt-10 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start gap-4 border-b border-white/15 pb-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:pb-9">
          <div>
            <h2 className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
              Sua ideia. Sua próxima case.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Conte sua ideia e personalize sua case com a ajuda da INUX.
            </p>
          </div>
          <a href={waLink('Olá INUX! Quero fazer minha case personalizada.')} target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[#9be8a5]/40 px-4 py-2.5 text-sm font-bold text-[#9be8a5] transition-colors hover:border-[#9be8a5] hover:bg-white/5">
            <WhatsIcon className="size-4 shrink-0" />
            Começar pelo WhatsApp
          </a>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.35fr_1fr] lg:gap-10 lg:py-12">
          <div>
            <a href="#inicio" aria-label="INUX — início" className="inline-flex min-h-11 items-center rounded-sm">
              <Logo className="text-4xl" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">Cases personalizadas, baterias MagSafe e acessórios para levar seu estilo no bolso.</p>
          </div>
          <nav aria-label="Explorar INUX">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Explore a INUX</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 sm:gap-x-5">
              {FOOTER_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center rounded-sm py-2 text-sm text-white/75 transition-colors hover:text-[#9be8a5] hover:underline hover:underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="rounded-2xl border border-white/15 bg-ink p-4 sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-extrabold text-white">Precisa de ajuda?</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75">Tire dúvidas sobre modelos, personalização ou pedidos.</p>
            <a href={waLink('Olá INUX! Preciso de ajuda com modelos, personalização ou um pedido.')} target="_blank" rel="noreferrer" className="group mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-[#9be8a5] hover:underline hover:underline-offset-4">
              Falar com um consultor
              <Arrow className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-4">
          <p className="text-sm text-white/75">© {new Date().getFullYear()} INUX. Protótipo.</p>
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-bold text-white transition-colors hover:border-[#9be8a5] hover:text-[#9be8a5]">
            Voltar ao topo
            <Arrow className="size-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  )
}
