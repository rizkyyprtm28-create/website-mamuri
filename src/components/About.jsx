import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import { NextStepBar } from './PageHeader'
import { ABOUT_SLIDES, BRAND_ASSETS } from '../data'

const COMMITMENTS = [
  {
    num: '01',
    title: 'Praktis untuk keseharian',
    desc: 'Kami ingin membantu siapa saja memasak dengan lebih mudah, tanpa perlu menyiapkan banyak bumbu untuk setiap menu.',
  },
  {
    num: '02',
    title: 'Satu bumbu untuk berbagai kreasi',
    desc: 'Bumbu Ajaib Mamuri dapat digunakan untuk beragam masakan, sehingga kamu lebih leluasa berkreasi dengan bahan dan menu favorit keluarga.',
  },
  {
    num: '03',
    title: 'Pilihan untuk kebutuhan keluarga',
    desc: 'Bumbu Ajaib Mamuri tersedia dalam varian MSG dan Non-MSG, sehingga kamu dapat memilih sesuai kebutuhan dan preferensi keluarga.',
  },
]

export default function About() {
  const [slideIdx, setSlideIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const total = ABOUT_SLIDES.length

  const goTo = useCallback((i) => setSlideIdx(((i % total) + total) % total), [total])
  const next = useCallback(() => goTo(slideIdx + 1), [goTo, slideIdx])
  const prev = useCallback(() => goTo(slideIdx - 1), [goTo, slideIdx])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % total)
    }, 6000)
    return () => clearInterval(timer)
  }, [paused, total])

  const activeSlide = ABOUT_SLIDES[slideIdx]

  return (
    <div className="animate-page-fade bg-white pb-14">
      {/* 1. Large Top Editorial Visual Header with Ultra-Smooth Crossfade & Subtle Zoom */}
      <section
        aria-label="Galeri Tentang Mamuri"
        className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8 lg:pt-7"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) {
            dx < 0 ? next() : prev()
          }
          touchX.current = null
        }}
      >
        <div className="relative h-[240px] w-full overflow-hidden rounded-[24px] border border-neutral-200/75 bg-[#FAF8F7] shadow-[0_24px_60px_-34px_rgba(26,22,21,0.22)] sm:h-[420px] sm:rounded-[28px] lg:h-[540px]">
          {ABOUT_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIdx
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className="absolute inset-0"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'scale(1)' : 'scale(1.045)',
                  transition:
                    'opacity 1200ms cubic-bezier(0.22, 1, 0.36, 1), transform 1600ms cubic-bezier(0.16, 1, 0.3, 1)',
                  pointerEvents: isActive ? 'auto' : 'none',
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.label}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: slide.objectPosition }}
                />
              </div>
            )
          })}

          {/* Subtle bottom gradient only at the very bottom edge for crisp control legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/38 via-black/12 to-transparent"
          />

          {/* Floating Minimalist Bottom Control Bar */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 sm:inset-x-7 sm:bottom-6">
            {/* Soft frosted caption pill */}
            <div className="rounded-full border border-white/60 bg-white/86 px-4 py-2 text-xs text-ink shadow-sm backdrop-blur-md sm:px-5 sm:text-sm">
              <span className="font-bold text-mamuri">{activeSlide.label}</span>
              <span className="mx-2 text-neutral-300">·</span>
              <span className="hidden text-ink-soft sm:inline">{activeSlide.caption}</span>
              <span className="text-ink-soft sm:hidden">0{slideIdx + 1} / 0{total}</span>
            </div>

            {/* Smooth slide switcher & arrows */}
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 rounded-full border border-white/60 bg-white/85 px-3 py-2 backdrop-blur-md sm:flex">
                {ABOUT_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Tampilkan gambar ${s.label}`}
                    className="h-1.5 w-8 overflow-hidden rounded-full bg-neutral-300/80"
                  >
                    {idx === slideIdx && (
                      <span
                        key={`${slideIdx}-${paused}`}
                        className={`block h-full w-full rounded-full bg-mamuri ${
                          paused ? '' : 'animate-hero-progress'
                        }`}
                      />
                    )}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={prev}
                aria-label="Gambar sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/65 bg-white/90 text-ink shadow-sm backdrop-blur-md transition-colors hover:border-mamuri hover:text-mamuri"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Gambar berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/65 bg-white/90 text-ink shadow-sm backdrop-blur-md transition-colors hover:border-mamuri hover:text-mamuri"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2. Intro — Teman Andalan untuk Setiap Cerita di Dapur */}
        <section className="grid gap-6 border-b border-neutral-100 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
              Tentang Kami
            </p>
            <h1 className="mt-2.5 text-3xl font-extrabold leading-[1.14] tracking-[-0.03em] text-ink sm:text-4xl">
              Teman Andalan untuk Setiap Cerita di Dapur
            </h1>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-ink-soft lg:col-span-7 lg:pt-5">
            <p>
              Di setiap dapur, selalu ada cerita yang dimulai dari masakan. Dari sarapan sebelum beraktivitas, bekal untuk orang tersayang, hingga makan malam hangat bersama keluarga.
            </p>
            <p>
              Mamuri hadir untuk menemani cerita tersebut melalui produk masak praktis yang membantu siapa saja menyajikan hidangan favorit dengan lebih mudah. Kami percaya, memasak bisa menjadi pengalaman yang menyenangkan, bahkan di tengah kesibukan sehari-hari.
            </p>
          </div>
        </section>

        {/* 3. Cerita Kami */}
        <section className="grid gap-6 border-b border-neutral-100 py-12 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
              Cerita Kami
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
              Berawal dari Keinginan Membuat Memasak Lebih Mudah
            </h2>
          </div>

          <div className="space-y-4 text-[15.5px] leading-relaxed text-ink-soft lg:col-span-7">
            <p>
              Kami memahami bahwa menyiapkan masakan setiap hari membutuhkan waktu dan inspirasi. Karena itu, Mamuri hadir untuk membantu menghadirkan masakan rumahan dengan cara yang lebih praktis.
            </p>
            <p>
              Melalui <strong className="font-semibold text-ink">Bumbu Ajaib Mamuri</strong>, kami menghadirkan bumbu serbaguna yang dapat digunakan untuk berbagai kreasi. Dari nasi goreng, mie goreng, tumisan, hingga sop, satu bumbu siap menjadi andalan untuk banyak menu.
            </p>
            <p>
              Mamuri juga menghadirkan bumbu marinasi dan pilihan tepung untuk melengkapi kebutuhan memasak sehari-hari. Apa pun menunya, Mamuri siap menemani setiap langkah di dapur.
            </p>
          </div>
        </section>

        {/* 4. Komitmen Kami + 3 Pillars */}
        <section className="border-b border-neutral-100 py-12 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
                Komitmen Kami
              </p>
              <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
                Menghadirkan Kepraktisan dan Rasa dalam Setiap Hidangan
              </h2>
            </div>

            <div className="space-y-4 text-[15.5px] leading-relaxed text-ink-soft lg:col-span-7">
              <p>
                Bagi Mamuri, memasak bukan hanya tentang menyajikan makanan. Di dalamnya ada perhatian, kehangatan, dan momen kebersamaan yang ingin dibagikan kepada orang-orang tersayang.
              </p>
              <p>
                Karena itu, kami berkomitmen menghadirkan produk yang praktis digunakan dan membantu menjaga cita rasa masakan agar tetap konsisten.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {COMMITMENTS.map((item) => (
              <div
                key={item.num}
                className="rounded-3xl border border-neutral-200/80 bg-[#FAFAFA] p-6"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-mamuri">{item.num}</span>
                <h3 className="mt-2.5 text-lg font-bold tracking-[-0.015em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Halal dan Memiliki Izin Edar */}
        <section className="border-b border-neutral-100 py-12 lg:py-14">
          <div className="grid items-center gap-8 rounded-3xl border border-neutral-200/80 bg-gradient-to-br from-white via-[#FDF8F8] to-white p-7 sm:p-10 lg:grid-cols-12">
            {/* Official Halal Indonesia Logo & License Details */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200/75 bg-white p-7 text-center lg:col-span-4">
              <img
                src={BRAND_ASSETS.halal}
                alt="Logo Halal Indonesia"
                loading="lazy"
                decoding="async"
                className="h-28 w-auto object-contain sm:h-32"
              />
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#F7F1FA] px-3.5 py-1 text-xs font-semibold text-[#5B216E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Halal Indonesia &amp; Berizin Edar
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
                Nomor sertifikat Halal &amp; izin edar tercantum resmi pada setiap kemasan produk Mamuri.
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
                Halal dan Memiliki Izin Edar
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
                Lebih Tenang Memilih Produk untuk Keluarga
              </h2>
              <div className="mt-4 space-y-3.5 text-[15.5px] leading-relaxed text-ink-soft">
                <p>
                  Mamuri telah mengantongi sertifikasi halal dan izin edar sebagai bagian dari komitmen kami untuk menghadirkan produk yang dapat dipilih dengan lebih tenang.
                </p>
                <p>
                  Kami percaya bahwa kepercayaan konsumen adalah hal yang perlu dijaga dalam setiap produk yang kami hadirkan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Misi Kami & Closing Quote */}
        <section className="py-12 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
                Misi Kami
              </p>
              <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">
                Membantu Siapa Saja Memasak dengan Lebih Mudah
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
                Mamuri ingin menjadi teman andalan di dapur dengan menghadirkan produk masak praktis yang membantu siapa saja menciptakan berbagai hidangan untuk dinikmati bersama orang tersayang.
              </p>
            </div>

            <div className="lg:col-span-6">
              <blockquote className="rounded-3xl border-l-4 border-mamuri bg-[#FDF6F5] px-7 py-8 sm:px-9">
                <p className="text-xl font-bold leading-relaxed tracking-[-0.015em] text-ink sm:text-2xl">
                  “Dari dapur untuk keluarga, hadirkan lebih banyak cerita bersama Mamuri.”
                </p>
              </blockquote>
            </div>
          </div>
        </section>
      </div>

      <NextStepBar
        text="Siap mencoba kepraktisan Mamuri di dapur kamu?"
        primaryLabel="Jelajahi Produk"
        primaryTarget="produk"
        secondaryLabel="Lihat Tutorial"
        secondaryTarget="tutorial"
      />
    </div>
  )
}
