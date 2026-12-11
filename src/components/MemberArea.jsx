import { ArrowUpRight, BadgePercent, BookOpen, Crown, Sparkles } from 'lucide-react'
import { MEMBER_AREA } from '../data'

const BENEFIT_ICONS = [BookOpen, BadgePercent, Sparkles]

/**
 * Member Area — section khusus pelanggan tetap Mamuri.
 * Mengarahkan pelanggan ke portal member eksternal (member.mamuri.id).
 */
export default function MemberArea() {
  return (
    <section id="member-area" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-mamuri-gradient px-6 py-10 text-white shadow-[0_30px_60px_-30px_rgba(150,12,31,0.6)] sm:px-10 sm:py-12 lg:px-14">
          {/* Soft decorative glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-[#FFD27A]/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Copy + CTA */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white ring-1 ring-white/25 backdrop-blur-sm">
                <Crown className="h-3.5 w-3.5 text-[#FFD27A]" />
                Member Area
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.025em] sm:text-4xl">
                Khusus Pelanggan Tetap Mamuri
              </h2>

              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/85 lg:mx-0">
                Terima kasih sudah setia memasak bersama Mamuri. Masuk ke Member Area untuk menikmati
                berbagai keuntungan yang disiapkan khusus untuk Bunda.
              </p>

              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href={MEMBER_AREA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-mamuri shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                >
                  Masuk Member Area
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="text-xs font-medium text-white/70">{MEMBER_AREA.label}</span>
              </div>
            </div>

            {/* Benefit list */}
            <ul className="grid gap-3 lg:col-span-6">
              {MEMBER_AREA.benefits.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length]
                return (
                  <li
                    key={benefit.title}
                    className="flex items-start gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm sm:p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-mamuri">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-base font-bold">{benefit.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/80">{benefit.desc}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
