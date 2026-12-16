import { useState, type ReactNode } from 'react'
import comboImg from '../assets/combo-cutout.png'
import { Arrow, Eyebrow, WhatsIcon, waLink } from './ui'

function OfferCard({ label, action, message, children }: { label: string; action: string; message: string; children: ReactNode }) {
  return (
    <article className="flex min-w-0 flex-col items-start rounded-[28px] border border-white/10 bg-card p-6 transition-[translate,border-color,box-shadow] duration-300 hover:border-volt/45 hover:shadow-[0_18px_48px_-24px_rgba(59,181,74,.5)] focus-within:border-volt/45 focus-within:shadow-[0_18px_48px_-24px_rgba(59,181,74,.5)] motion-safe:hover:-translate-y-1 sm:p-7">
      <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white/80">{label}</span>
      <div className="mt-5 w-full flex-1">{children}</div>
      <a
        href={waLink(message)}
        target="_blank"
        rel="noreferrer"
        className="group mt-6 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-[#9be8a5]/40 px-4 py-2.5 text-sm font-extrabold text-[#9be8a5] transition-colors hover:border-[#9be8a5] hover:bg-white/5"
      >
        <WhatsIcon className="size-4 shrink-0" />
        <span>{action}</span>
        <Arrow className="size-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5" />
      </a>
    </article>
  )
}

export default function Offer() {
  const [comboImageFailed, setComboImageFailed] = useState(false)

  return (
    <section id="combos" aria-labelledby="combos-title" className="scroll-mt-24 px-5 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12">
          <Eyebrow>Ofertas INUX</Eyebrow>
          <h2 id="combos-title" className="mt-5 font-display text-3xl font-black leading-tight tracking-tight sm:text-5xl">
            Ofertas e combos
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <OfferCard
            label="Oferta 01 · Trio"
            action="Montar meu trio"
            message="Olá INUX! Quero aproveitar a promoção 1+1=3 (compre 2 cases e ganhe a 3ª)."
          >
            <p className="font-display text-[clamp(2.5rem,9vw,5.5rem)] font-black leading-none tracking-tight">
              1+1<span className="text-[#9be8a5]">=3</span>
            </p>
            <h3 className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">Compre 2 cases e ganhe a 3ª grátis.</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">Misture modelos, artes e linhas para montar um trio pra você ou pra presentear.</p>
          </OfferCard>
          <OfferCard
            label="Oferta 02 · Combo"
            action="Garantir meu combo"
            message="Olá INUX! Quero garantir o COMBO ENERGY PROTECT (case + bateria MagSafe com a mesma estampa)."
          >
            <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]">
              <div>
                <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                  Combo <span className="text-[#9be8a5]">Energy Protect</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">Case personalizada e bateria portátil MagSafe com a <strong className="text-white">mesma estampa</strong>.</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-white/80">
                  {['5.000 mAh', 'Encaixe magnético', 'Carga sem fio'].map((t) => (
                    <li key={t} className="rounded-full border border-white/15 px-2.5 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              {comboImageFailed ? (
                <p className="rounded-2xl border border-white/15 px-4 py-5 text-center text-sm text-white/85">
                  Imagem indisponível: case personalizada com bateria MagSafe de mesma estampa.
                </p>
              ) : (
                <img
                  src={comboImg}
                  alt="Case personalizada com bateria MagSafe de mesma estampa"
                  width={656}
                  height={896}
                  loading="lazy"
                  onError={() => setComboImageFailed(true)}
                  className="mx-auto h-auto w-full max-w-[160px] drop-shadow-[0_16px_16px_rgba(0,0,0,.45)] motion-safe:animate-[float-y_8s_ease-in-out_infinite] sm:max-w-[175px]"
                />
              )}
            </div>
          </OfferCard>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-white/75">
          Ofertas por tempo limitado. Consulte a disponibilidade para o seu modelo.
        </p>
      </div>
    </section>
  )
}
