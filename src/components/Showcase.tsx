import { useState, type CSSProperties, type ReactNode } from 'react'
import c1 from '../assets/c1.png'
import c3 from '../assets/c3.png'
import { Arrow, Eyebrow, PhoneCase, waLink } from './ui'

type Cat = 'mais' | 'times' | 'foto' | 'florais' | 'nordeste' | 'games'

const TABS: { id: Cat; label: string; hint?: string }[] = [
  { id: 'mais', label: 'Mais Pedidas' },
  { id: 'times', label: 'Times', hint: 'Flamengo, Palmeiras, Ceará, Fortaleza, Corinthians, SPFC' },
  { id: 'foto', label: 'Com Sua Foto' },
  { id: 'florais', label: 'Florais & Borboletas' },
  { id: 'nordeste', label: 'Nordeste & Vaquejada' },
  { id: 'games', label: 'Animes & Games' },
]

const Butterfly = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 40 32" className={className} style={style} aria-hidden>
    <path d="M20 16C16 4 4 0 2 6s6 10 18 10Zm0 0C24 4 36 0 38 6s-6 10-18 10Zm0 0c-4 6-12 14-15 10s5-10 15-10Zm0 0c4 6 12 14 15 10s-5-10-15-10Z" fill="currentColor" />
  </svg>
)

type Product = { code: string; title: string; cats: Cat[]; tint: string; art: CSSProperties; overlay?: ReactNode }

const PRODUCTS: Product[] = [
  {
    code: 'MANTO FLA 2026',
    title: 'Manto Rubro-Negro',
    cats: ['mais', 'times'],
    tint: '#fde8eb',
    art: { background: 'repeating-linear-gradient(180deg,#c8102e 0 12%,#0b0b0b 12% 24%)' },
    overlay: <span className="absolute bottom-[10%] left-0 right-0 text-center font-display text-[13px] font-black tracking-wider text-white drop-shadow">GABI 10</span>,
  },
  {
    code: 'BUTTER 13',
    title: 'Borboletas Pastel',
    cats: ['mais', 'florais'],
    tint: '#fdeef5',
    art: { background: 'linear-gradient(170deg,#ffd6e8,#f7c6ff 60%,#e9d9ff)' },
    overlay: (
      <>
        <Butterfly className="absolute left-[55%] top-[24%] w-[30%] rotate-12 text-[#d46ba3]" />
        <Butterfly className="absolute left-[12%] top-[48%] w-[22%] -rotate-12 text-[#b27ae0]" />
        <Butterfly className="absolute left-[60%] top-[66%] w-[18%] rotate-6 text-[#e58bb8]" />
        <span className="absolute bottom-[8%] left-0 right-0 text-center font-script text-3xl text-[#9b3f7a]">Bia</span>
      </>
    ),
  },
  {
    code: 'VOZÃO ALVINEGRO',
    title: 'Listras do Vozão',
    cats: ['mais', 'times'],
    tint: '#ededed',
    art: { background: 'repeating-linear-gradient(90deg,#111 0 11%,#fafafa 11% 22%)' },
    overlay: <span className="absolute bottom-[10%] left-1/2 -translate-x-1/2 rounded bg-black px-2 py-0.5 font-display text-[11px] font-black text-white">CEARÁ</span>,
  },
  {
    code: 'VICE CITY VI',
    title: 'Vice City Sunset',
    cats: ['mais', 'games'],
    tint: '#ffe9df',
    art: { background: 'linear-gradient(170deg,#2a1b5e 0%,#c33b8f 45%,#ff8a3c 75%,#ffd36b 100%)' },
    overlay: (
      <>
        <span className="absolute left-1/2 top-[58%] aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#ffe07a] to-[#ff5f8f] opacity-80" />
        <span className="absolute left-0 right-0 top-[48%] text-center font-display text-6xl font-black italic text-white [text-shadow:3px_3px_0_#2a1b5e]">VI</span>
      </>
    ),
  },
  {
    code: 'ARRETADO 85',
    title: 'Xilogravura Arretada',
    cats: ['mais', 'nordeste'],
    tint: '#fbefd6',
    art: { background: 'repeating-conic-gradient(from 45deg,#f2c14e 0 25%,#8a4b1f 0 50%) 0 0/24px 24px' },
    overlay: <span className="absolute left-[6%] right-[6%] top-[58%] rounded-lg bg-[#f2c14e] py-1 text-center font-display text-[12px] font-black text-[#5a2e0e] ring-2 ring-[#5a2e0e]">ARRETADO</span>,
  },
  {
    code: 'PET LOVE FOTO',
    title: 'Sua Foto em Destaque',
    cats: ['mais', 'foto'],
    tint: '#e8f6ea',
    art: { backgroundImage: `url(${c1})`, backgroundSize: 'cover', backgroundPosition: '60% 30%' },
    overlay: <span className="absolute bottom-[7%] left-0 right-0 text-center font-script text-2xl text-white drop-shadow">Minha melhor amiga</span>,
  },
  {
    code: 'VERDÃO 1914',
    title: 'Alviverde Imponente',
    cats: ['times'],
    tint: '#e4f3ea',
    art: { background: 'repeating-linear-gradient(135deg,#006437 0 18px,#0a7a45 18px 20px)' },
    overlay: <span className="absolute bottom-[10%] left-0 right-0 text-center font-display text-[13px] font-black tracking-widest text-white">PALMEIRAS</span>,
  },
  {
    code: 'LEÃO TRICOLOR',
    title: 'Tricolor de Aço',
    cats: ['times'],
    tint: '#e7ecfb',
    art: { background: 'linear-gradient(180deg,#d6001c 0 38%,#fff 38% 46%,#0033a0 46% 100%)' },
    overlay: <span className="absolute bottom-[10%] left-0 right-0 text-center font-display text-[12px] font-black tracking-widest text-white">FORTALEZA</span>,
  },
  {
    code: 'TIMÃO 1910',
    title: 'Faixa do Bando',
    cats: ['times'],
    tint: '#ececec',
    art: { background: 'linear-gradient(180deg,#0d0d0d 0 52%,#fff 52% 58%,#0d0d0d 58%)' },
    overlay: <span className="absolute bottom-[10%] left-0 right-0 text-center font-display text-[12px] font-black tracking-widest text-white">CORINTHIANS</span>,
  },
  {
    code: 'SOBERANO SPFC',
    title: 'Faixa Soberana',
    cats: ['times'],
    tint: '#fbe9ea',
    art: { background: 'linear-gradient(180deg,#fff 0 46%,#e4002b 46% 52%,#fff 52% 54%,#0d0d0d 54% 60%,#fff 60%)' },
    overlay: <span className="absolute bottom-[10%] left-0 right-0 text-center font-display text-[12px] font-black tracking-widest text-[#e4002b]">SÃO PAULO</span>,
  },
  {
    code: 'CASAL POLAROID',
    title: 'Nós Dois',
    cats: ['foto'],
    tint: '#f6ece4',
    art: { backgroundImage: `url(${c3})`, backgroundSize: '230%', backgroundPosition: '20% 50%' },
  },
  {
    code: 'JARDIM SECRETO',
    title: 'Floral Sálvia',
    cats: ['florais'],
    tint: '#eaf2e6',
    art: {
      background:
        'radial-gradient(circle at 30% 30%,#fff 0 6%,transparent 7%),radial-gradient(circle at 70% 55%,#ffd1dc 0 9%,transparent 10%),radial-gradient(circle at 25% 75%,#fff4c2 0 7%,transparent 8%),radial-gradient(circle at 75% 18%,#ffd1dc 0 5%,transparent 6%),#a7c4a0',
    },
    overlay: <span className="absolute bottom-[8%] left-0 right-0 text-center font-script text-3xl text-white">Luiza</span>,
  },
  {
    code: 'VAQUEJADA RAIZ',
    title: 'Pôr do Sol no Sertão',
    cats: ['nordeste'],
    tint: '#fde7d4',
    art: { background: 'linear-gradient(180deg,#ff9b3d 0%,#e2552b 55%,#5a2e0e 55%,#3b1d08 100%)' },
    overlay: (
      <>
        <span className="absolute left-1/2 top-[40%] aspect-square w-[45%] -translate-x-1/2 rounded-full bg-[#ffd36b]" />
        <span className="absolute left-0 right-0 top-[64%] text-center font-display text-[11px] font-black tracking-widest text-[#ffd36b]">VAQUEJADA</span>
      </>
    ),
  },
  {
    code: 'PIXEL NEON 07',
    title: 'Gamer Neon',
    cats: ['games'],
    tint: '#e9e7ff',
    art: {
      background:
        'linear-gradient(rgba(59,181,74,.5) 1px,transparent 1px) 0 0/14px 14px,linear-gradient(90deg,rgba(255,60,200,.5) 1px,transparent 1px) 0 0/14px 14px,#14112b',
    },
    overlay: <span className="absolute left-0 right-0 top-[50%] text-center font-display text-5xl font-black text-volt [text-shadow:0_0_18px_#3bb54a]">GG</span>,
  },
]

export default function Showcase() {
  const [tab, setTab] = useState<Cat>('mais')
  const items = PRODUCTS.filter((p) => p.cats.includes(tab)).slice(0, 4)
  const active = TABS.find((t) => t.id === tab)

  return (
    <section id="colecoes" className="relative scroll-mt-20 rounded-t-[48px] bg-paper px-5 py-24 text-ink md:rounded-t-[72px] md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Eyebrow light>Vitrine de Coleções</Eyebrow>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
              Escolha a arte.
              <br />
              <span className="text-ink/35">A gente coloca seu nome.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink/60">Toque em “Quero essa” e o vendedor já recebe o código da arte. Você só informa o modelo.</p>
        </div>

        <div role="group" aria-label="Filtrar coleções" className="mt-10 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition ${tab === t.id ? 'border-ink bg-ink text-white shadow-[0_10px_30px_-10px_rgba(39,38,67,.6)]' : 'border-ink/10 bg-white text-ink/70 hover:border-ink/30 hover:text-ink'}`}
            >
              {t.label}
              {t.id === 'games' && <span className="ml-2 rounded-full bg-volt px-2 py-0.5 text-[10px] font-black text-white">GTA VI</span>}
            </button>
          ))}
        </div>
        {active?.hint && <p className="mt-3 text-xs font-semibold text-ink/50">{active.hint}</p>}

        <div key={tab} className="mt-10 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {items.map((p, i) => (
            <article
              key={p.code}
              className={`group flex flex-col rounded-[28px] bg-white p-3 shadow-[0_1px_0_rgba(39,38,67,.06),0_20px_40px_-30px_rgba(39,38,67,.35)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_40px_60px_-30px_rgba(39,38,67,.45)] ${i % 2 === 1 ? 'lg:translate-y-10' : ''}`}
            >
              <div className="relative grid place-items-center overflow-hidden rounded-[22px] py-8" style={{ background: p.tint }}>
                <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-ink backdrop-blur">
                  {p.code}
                </span>
                <PhoneCase className="w-[46%] -rotate-6 transition duration-700 group-hover:rotate-3 group-hover:scale-105" art={p.art}>
                  {p.overlay}
                </PhoneCase>
              </div>
              <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-volt/10 px-2.5 py-1 text-[10px] font-extrabold text-[#2a8a36]">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                  Personalizável com seu nome
                </span>
                <h3 className="mt-2 font-display text-base font-bold leading-tight sm:text-lg">{p.title}</h3>
                <a
                  href={waLink(`Olá INUX! Quero a arte "${p.code}" no meu modelo. Pode me ajudar?`)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Quero essa: ${p.title}, no meu modelo`}
                  className="group/cta mt-1 inline-flex min-h-11 items-center gap-1.5 self-start rounded-sm text-sm font-extrabold text-ink transition-colors hover:text-[#21712d] focus-visible:text-[#21712d]"
                >
                  <span className="underline decoration-ink/25 underline-offset-4 group-hover/cta:decoration-current">Quero essa</span>
                  <Arrow className="size-3.5 shrink-0 transition-transform group-hover/cta:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-ink/60">Tem uma ideia que não está aqui?</p>
          <a href={waLink('Olá INUX! Tenho uma ideia de arte própria para a minha case.')} target="_blank" rel="noreferrer" className="btn-volt inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm">
            Criar arte do zero com o designer
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
