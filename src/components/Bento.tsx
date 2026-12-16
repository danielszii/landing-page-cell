import { useState, type ReactNode } from 'react'
import { Arrow, Eyebrow, Logo, PhoneCase, waLink } from './ui'

const COLORS = [
  { name: 'Lilás', hex: '#b9a6f0' },
  { name: 'Verde Menta', hex: '#9fe3c1' },
  { name: 'Rosa Chiclete', hex: '#ff9fc4' },
  { name: 'Azul Sierra', hex: '#8fb4e8' },
  { name: 'Preto Grafite', hex: '#2b2b33' },
]

function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <article className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 transition duration-500 hover:-translate-y-1 hover:border-volt/40 hover:shadow-[0_30px_60px_-30px_rgba(59,181,74,.45)] sm:p-7 ${className}`}>
      {children}
    </article>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white/60">{children}</span>
}

export default function Bento() {
  const [color, setColor] = useState(COLORS[0])

  return (
    <section id="cases" className="relative scroll-mt-24 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Tecnologia e Proteção</Eyebrow>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl">
              5 linhas. <span className="text-white/40">Uma pra cada estilo de vida.</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60">Todas as linhas aceitam estampa personalizada, nome ou foto. Você escolhe a proteção, a gente cuida da arte.</p>
        </div>

        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
          {/* Impact Safe Pro — large */}
          <Card className="md:col-span-3 md:row-span-2">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volt/20 blur-[80px] transition group-hover:bg-volt/35" />
            <div className="relative flex h-full flex-col">
              <div className="flex flex-wrap gap-2">
                <Tag>Mais vendida</Tag>
                <Tag>Anti-amarelamento</Tag>
              </div>
              <h3 className="mt-5 font-display text-3xl font-black sm:text-4xl">
                Impact Safe <span className="text-volt">Pro</span>
              </h3>
              <p className="mt-3 max-w-sm text-white/60">Policarbonato premium com tratamento UV: transparência cristalina que não amarela e bordas reforçadas com absorção de impacto.</p>
              <div className="relative mt-8 flex flex-1 items-end justify-center gap-6">
                <PhoneCase clear className="w-36 rotate-[-10deg] transition duration-700 group-hover:rotate-[-4deg] sm:w-44" art={{ background: 'linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.04))' }}>
                  <span className="absolute inset-[3%] rounded-[20%/10%] border-[6px] border-white/25" />
                </PhoneCase>
                <div className="mb-6 grid gap-3">
                  {[
                    ['3m', 'teste de queda'],
                    ['0%', 'amarelamento'],
                    ['4x', 'cantos reforçados'],
                  ].map(([n, l]) => (
                    <div key={l} className="glass rounded-2xl px-4 py-3">
                      <p className="font-display text-2xl font-black text-volt">{n}</p>
                      <p className="text-xs font-semibold text-white/60">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Glassed & Mag X */}
          <Card className="md:col-span-3">
            <div className="holo absolute -right-10 -top-10 h-56 w-56 rounded-full opacity-30 blur-[50px] transition group-hover:opacity-60" />
            <div className="relative grid h-full grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:gap-4">
              <div className="flex flex-col">
                <div className="flex flex-wrap gap-2">
                  <Tag>Holográfico</Tag>
                  <Tag>MagSafe</Tag>
                </div>
                <h3 className="mt-4 font-display text-2xl font-black">INUX Glassed &amp; Mag X</h3>
                <p className="mt-2 text-sm text-white/60">Acabamento holográfico efeito space com ímãs N52 alinhados para carregadores e acessórios MagSafe.</p>
              </div>
              <PhoneCase className="holo w-17 rotate-[8deg] transition duration-700 group-hover:rotate-[14deg] sm:w-28">
                <div className="absolute left-1/2 top-[55%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-white/90 shadow-[0_0_20px_rgba(255,255,255,.6)]">
                  <span className="absolute left-1/2 top-full h-[18%] w-[5px] -translate-x-1/2 bg-white/90" />
                </div>
              </PhoneCase>
            </div>
          </Card>

          {/* INUX Colors */}
          <Card className="md:col-span-3">
            <div className="relative grid h-full grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:gap-4">
              <div className="flex flex-col">
                <div className="flex flex-wrap gap-2">
                  <Tag>Interior aveludado</Tag>
                </div>
                <h3 className="mt-4 font-display text-2xl font-black">INUX Colors</h3>
                <p className="mt-2 text-sm text-white/60">Toque de silicone idêntico ao original, com microfibra interna que protege o aparelho.</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1" role="group" aria-label="Cor da case">
                    {COLORS.map((c) => (
                      <button
                        key={c.name}
                        aria-pressed={color.name === c.name}
                        aria-label={c.name}
                        onClick={() => setColor(c)}
                        className="grid size-11 place-items-center rounded-full"
                      >
                        <span className={`size-7 rounded-full ring-offset-2 ring-offset-card transition ${color.name === c.name ? 'ring-2 ring-white' : ''}`} style={{ background: c.hex }} />
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-white/50">{color.name} · +14 cores</p>
                </div>
              </div>
              <PhoneCase className="w-17 -rotate-6 transition-colors duration-500 sm:w-28" art={{ background: color.hex }}>
                <span className="absolute bottom-[12%] left-1/2 flex -translate-x-1/2 text-[10px] drop-shadow-sm">
                  <Logo />
                </span>
              </PhoneCase>
            </div>
          </Card>

          {/* Impact Safe */}
          <Card className="md:col-span-2">
            <Tag>Leve &amp; fina</Tag>
            <h3 className="mt-4 font-display text-xl font-black">Impact Safe</h3>
            <p className="mt-2 text-sm text-white/60">Apenas 1,2 mm, com tecnologia anti-impacto nos cantos. Proteção que você nem sente no bolso.</p>
            <div className="mt-6 flex items-end gap-1">
              {[30, 46, 62, 80, 100].map((h, i) => (
                <span key={h} className="w-full rounded-t-md bg-white/10 transition-all duration-500 group-hover:bg-volt" style={{ height: h * 0.5, transitionDelay: `${i * 60}ms` }} />
              ))}
            </div>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white/40">Absorção de impacto</p>
          </Card>

          {/* INUX Shine */}
          <Card className="md:col-span-2">
            <div className="pointer-events-none absolute inset-0">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="animate-twinkle absolute h-1.5 w-1.5 rotate-45 bg-white"
                  style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 6) * 0.35}s`, boxShadow: '0 0 8px #fff' }}
                />
              ))}
            </div>
            <div className="relative">
              <Tag>Glitter</Tag>
              <h3 className="mt-4 bg-gradient-to-r from-white via-[#ffd6f2] to-[#c8b6ff] bg-clip-text font-display text-xl font-black text-transparent">INUX Shine</h3>
              <p className="mt-2 text-sm text-white/60">Partículas de brilho suspensas que refletem a luz em cada movimento. Pura presença.</p>
            </div>
          </Card>

          {/* CTA tile */}
          <a
            href={waLink('Olá INUX! Não sei qual tipo de case escolher, pode me ajudar?')}
            target="_blank"
            rel="noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-volt p-6 text-white transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(59,181,74,.8)] sm:p-7 md:col-span-2"
          >
            <span className="absolute -bottom-10 -right-6 font-display text-[9rem] font-black leading-none text-white/10">?</span>
            <p className="relative font-display text-2xl font-black leading-tight">Não sabe qual escolher?</p>
            <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-extrabold">
              Um consultor te indica em 2 min
              <Arrow className="transition group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
