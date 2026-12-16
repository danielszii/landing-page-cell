import { useState } from 'react'
import heroImg from '../assets/hero-phones.png'
import { Arrow, Check, Logo, WhatsIcon, waLink } from './ui'

const NAV = [
  { label: 'Tipos de Cases', href: '#cases' },
  { label: 'Combos', href: '#combos' },
  { label: 'Coleções', href: '#colecoes' },
  { label: 'Personalizar', href: '#personalizar' },
]

const MODELS: Record<string, string[]> = {
  iPhone: ['iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 15 Pro Max', 'iPhone 15', 'iPhone 14', 'iPhone 13', 'iPhone 12', 'iPhone 11'],
  Samsung: ['Galaxy S25 Ultra', 'Galaxy S24 FE', 'Galaxy A55', 'Galaxy A35', 'Galaxy A15', 'Galaxy A05s'],
  Xiaomi: ['Redmi Note 14', 'Redmi Note 13', 'Poco X6', 'Redmi 14C', 'Redmi 13C'],
}

const STYLES = ['Times', 'Fotos', 'Minimalista', 'Nordeste', 'Desenhos']

export default function Hero() {
  const [brand, setBrand] = useState('iPhone')
  const [model, setModel] = useState(MODELS.iPhone[0])
  const [style, setStyle] = useState('Times')
  const [heroImageFailed, setHeroImageFailed] = useState(false)

  const message = `Olá INUX! Quero personalizar uma case.\n• Celular: ${model}\n• Estilo da arte: ${style}\nPode me ajudar?`

  return (
    <section id="inicio" className="relative">
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_16%_24%,#222139,transparent_72%)]"
      />

      {/* Floating header */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full bg-card/85 py-2 pl-6 pr-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)]">
          <a href="#inicio" aria-label="INUX — início" className="inline-flex min-h-11 items-center text-2xl">
            <Logo />
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={waLink('Olá INUX! Quero falar com um vendedor.')} target="_blank" rel="noreferrer" className="btn-volt inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
            <WhatsIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Falar com Vendedor</span>
            <span className="sm:hidden">Vendedor</span>
          </a>
        </nav>
      </header>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-32 md:pt-40 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-4">
        <div className="relative z-10">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-volt" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
              </span>
              +38 mil cases personalizadas enviadas
            </span>
          </div>
          <h1 className="font-display text-[clamp(1.85rem,8vw,3.75rem)] font-black leading-[0.98] tracking-tight lg:text-[clamp(2.75rem,4.6vw,4.5rem)]">
            Seu celular,
            <br />
            sua <span className="relative inline-block text-volt [text-shadow:0_0_40px_rgba(59,181,74,.55)]">identidade.</span>
          </h1>
          <p className="mt-5 max-w-xl font-display text-lg font-medium leading-snug text-white/85 sm:text-2xl">
            Proteção extrema <span className="text-white/50">com a sua cara.</span>
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60">
            Estampas exclusivas impressas com acabamento premium, cases anti-impacto e MagSafe — produzidas sob medida e enviadas em até 24h para todo o Brasil.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/80">
            {['Envio em 24h', 'Acabamento premium', 'Arte 100% exclusiva'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-volt/20 text-volt">
                  <Check className="h-3 w-3" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Phones visual */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_26%_38%_at_73%_46%,rgba(59,181,74,.10),transparent_96%),radial-gradient(ellipse_50%_50%_at_46%_50%,rgba(158,131,247,.18),transparent_98%)]"
          />
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 560 560"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="hero-orbit-lilac" x1="40" y1="90" x2="480" y2="490" gradientUnits="userSpaceOnUse">
                <stop stopColor="#c7b9ff" stopOpacity=".46" />
                <stop offset="1" stopColor="#9a85ff" stopOpacity=".13" />
              </linearGradient>
              <linearGradient id="hero-orbit-green" x1="440" y1="70" x2="160" y2="490" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9be8a5" stopOpacity=".46" />
                <stop offset="1" stopColor="#3bb54a" stopOpacity=".15" />
              </linearGradient>
            </defs>
            <ellipse cx="280" cy="274" rx="261" ry="230" pathLength="100" stroke="url(#hero-orbit-lilac)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="61 39" transform="rotate(57 280 274)" vectorEffect="non-scaling-stroke" />
            <ellipse cx="280" cy="274" rx="241" ry="210" pathLength="100" stroke="url(#hero-orbit-green)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="55 45" transform="rotate(-107 280 274)" vectorEffect="non-scaling-stroke" />
          </svg>
          {heroImageFailed ? (
            <p className="relative grid aspect-square place-items-center px-8 text-center text-sm text-white">
              Imagem indisponível: capinhas INUX gamer neon e transparente com MagSafe.
            </p>
          ) : (
            <img
              src={heroImg}
              alt="Duas capinhas INUX: arte gamer neon e transparente com MagSafe"
              width={1024}
              height={1024}
              onError={() => setHeroImageFailed(true)}
              className="animate-float relative h-auto w-full"
            />
          )}
          <div className="glass animate-float-slow absolute left-0 top-[18%] rounded-2xl px-4 py-3 sm:-left-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Arte</p>
            <p className="font-display text-sm font-bold">Gamer Neon 07</p>
          </div>
          <div className="glass animate-float absolute bottom-[16%] right-0 flex items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:1.2s] sm:-right-4">
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/70">
              <span className="h-4 w-4 rounded-full border-2 border-volt" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Mag X</p>
              <p className="font-display text-sm font-bold">MagSafe 15W</p>
            </div>
          </div>
        </div>
      </div>

      {/* Configurador Express */}
      <div id="personalizar" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-5 pb-16">
        <div className="glass rounded-[32px] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]">
          <div className="flex items-center justify-between px-4 pb-3 pt-2">
            <p className="font-display text-sm font-bold tracking-wide">
              Configurador <span className="text-volt">Express</span>
            </p>
            <p className="hidden text-xs text-white/50 sm:block">3 passos · menos de 30 segundos</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.95fr)]">
            <div className="min-w-0 rounded-3xl bg-card/80 p-3 sm:p-4">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                <span className="text-volt">01</span> · Marca / Modelo
              </p>
              <div className="flex flex-wrap gap-1 rounded-3xl bg-white/5 p-1">
                {Object.keys(MODELS).map((b) => (
                  <button
                    key={b}
                    aria-pressed={brand === b}
                    onClick={() => {
                      if (brand === b) return
                      setBrand(b)
                      setModel(MODELS[b][0])
                    }}
                    className={`min-h-11 flex-1 rounded-full px-2 py-2 text-sm font-bold transition ${brand === b ? 'bg-white text-ink' : 'text-white/75 hover:text-white'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                aria-label="Modelo do celular"
                className="mt-3 min-h-11 w-full cursor-pointer rounded-2xl border border-white/10 bg-card px-3 py-3 text-sm font-semibold [color-scheme:dark] focus:border-volt"
              >
                {MODELS[brand].map((m) => (
                  <option key={m} value={m} className="bg-card">
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-3xl bg-card/80 p-4">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
                <span className="text-volt">02</span> · Estilo da Arte
              </p>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    aria-pressed={style === s}
                    onClick={() => setStyle(s)}
                    className={`min-h-11 rounded-full border px-4 py-2.5 text-sm font-bold transition ${style === s ? 'border-volt bg-volt/15 text-white shadow-[0_0_24px_-6px_rgba(59,181,74,.8)]' : 'border-white/10 text-white/75 hover:border-white/30 hover:text-white'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="mt-3 text-sm text-white/75">
                Resumo: <span className="text-white/80">{model}</span> · arte <span className="text-white/80">{style}</span>
              </p>
            </div>
            <a
              href={waLink(message)}
              target="_blank"
              rel="noreferrer"
              className="btn-volt group flex min-w-0 items-center justify-center gap-3 rounded-3xl px-4 py-5 text-left md:col-span-2 lg:col-span-1"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15">
                <WhatsIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">03 · Finalizar</span>
                <span className="block font-display text-base leading-tight">Personalizar com Vendedor no WhatsApp</span>
              </span>
              <Arrow className="hidden h-5 w-5 shrink-0 transition group-hover:translate-x-1 sm:block lg:hidden xl:block" />
            </a>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative -rotate-1 border-y border-white/10 bg-volt py-3 text-ink">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1}>
              {['Envio em 24h', 'Compre 2 leve 3', 'MagSafe 15W', 'Anti-amarelamento', 'Personalize com seu nome', 'Atendimento humano no WhatsApp', 'Proteção militar'].map((t) => (
                <span key={t} className="flex items-center gap-10">
                  {t}
                  <span className="text-white">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
