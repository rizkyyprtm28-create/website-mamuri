import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { CONTACT_INFO, PRODUCTS } from '../data'
import { getPagePath } from '../utils/routes'
import { ProductDetailModal } from './Products'

export default function Hero() {
  const heroProducts = PRODUCTS.filter((p) => p.isHero)
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState(null)
  const touchStartX = useRef(null)
  const total = heroProducts.length
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId)

  const goTo = useCallback(
    (idx) => {
      setActiveIdx(((idx % total) + total) % total)
    },
    [total],
  )

  const next = useCallback(() => goTo(activeIdx + 1), [activeIdx, goTo])
  const prev = useCallback(() => goTo(activeIdx - 1), [activeIdx, goTo])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % total)
    }, 6000)
    return () => clearInterval(timer)
  }, [paused, total])

  const current = heroProducts[activeIdx]
  const isGreen = current.theme === 'green'
  const waHref = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    `Halo Admin Mamuri, saya ingin pesan ${current.name} (${current.weight}).`,
  )}`

  const scrollToHeroProduct = () => {
    document.getElementById('hero-produk')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="animate-page-fade bg-white">
      {/* 1. Welcome / Hero Banner (pengunjung langsung paham apa itu Mamuri) */}
      <section className="relative overflow-hidden border-b border-neutral-100 bg-gradient-to-b from-white via-[#FFF9F8] to-white pt-12 pb-12 sm:pt-16 sm:pb-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mamuri">
            Selamat Datang di Mamuri
          </p>

          <h1 className="mt-3.5 text-4xl font-extrabold leading-[1.1] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
            Masak Praktis,{' '}
            <span className="bg-gradient-to-r from-[#9E0C21] via-[#C4122B] to-[#E63240] bg-clip-text text-transparent">
              Rasanya Fantastis!
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Satu bumbu untuk berbagai masakan favorit. Bersama Mamuri, masak sehari-hari jadi lebih mudah dan menyenangkan.
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a
              href={getPagePath('produk')}
              className="btn-primary min-h-[48px] px-7 py-3.5 text-sm"
            >
              Jelajahi Produk
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToHeroProduct}
              className="btn-outline min-h-[48px] px-6 py-3.5 text-sm"
            >
              Lihat Produk Andalan
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Hero Produk — Giant Transparent PNG Smooth-Gliding Studio Showcase */}
      <section
        id="hero-produk"
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current == null) return
          const dx = e.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(dx) > 40) {
            dx < 0 ? next() : prev()
          }
          touchStartX.current = null
        }}
      >
        {/* Smoothly crossfading studio backdrops: White + Mamuri Red gradient (MSG) vs White + Soft Herbal Green (Non-MSG) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{
            opacity: isGreen ? 0 : 1,
            background:
              'radial-gradient(ellipse 64% 68% at 52% 48%, #FFFFFF 0%, #FFF7F6 42%, #F9DFDD 76%, #EFC1BE 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{
            opacity: isGreen ? 1 : 0,
            background:
              'radial-gradient(ellipse 64% 68% at 52% 48%, #FFFFFF 0%, #F4FBF4 44%, #DCEFD9 78%, #C3E2C1 100%)',
          }}
        />

        {/* Subtle luminous studio floor sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/40 to-transparent"
        />

        <div className="relative mx-auto flex max-w-6xl items-center px-4 py-12 sm:px-6 lg:min-h-[590px] lg:px-8 lg:py-12">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* LEFT ZONE: Quiet minimalist product title & description */}
            <div className="order-2 text-center lg:order-1 lg:col-span-4 lg:text-left">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-700 ${
                  isGreen ? 'text-herbal' : 'text-mamuri'
                }`}
              >
                {current.heroVariantLabel}
              </p>

              <h2
                key={current.id}
                className="animate-page-fade mt-3 text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]"
              >
                {current.heroTitleLine1}
                <br />
                <span
                  className={
                    isGreen
                      ? 'bg-gradient-to-r from-[#1D6B18] to-[#3AA332] bg-clip-text text-transparent'
                      : 'bg-gradient-to-r from-[#9E0C21] via-[#C8102E] to-[#E93845] bg-clip-text text-transparent'
                  }
                >
                  {current.heroTitleLine2}
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-sm text-[15px] leading-relaxed text-[#524947] lg:mx-0">
                {current.heroCopy}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={() => setSelectedProductId(current.id)}
                  className="btn-outline bg-white/85 px-6 py-2.5 text-sm backdrop-blur-sm"
                >
                  Detail &amp; Takaran
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* CENTER ZONE: Giant Transparent PNG Jar with Silky Horizontal Glide */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative mx-auto flex h-[310px] w-full max-w-[440px] items-center justify-center sm:h-[400px] lg:h-[490px]">
                {/* Soft grounded studio floor shadow under jar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 h-9 w-56 rounded-full blur-2xl transition-colors duration-700 sm:bottom-7 sm:w-64"
                  style={{
                    background: isGreen
                      ? 'radial-gradient(ellipse at center, rgba(25, 80, 22, 0.28) 0%, transparent 72%)'
                      : 'radial-gradient(ellipse at center, rgba(145, 14, 30, 0.28) 0%, transparent 72%)',
                  }}
                />

                {heroProducts.map((product, idx) => {
                  const isActive = idx === activeIdx
                  const offsetX = isActive ? '0%' : idx > activeIdx ? '72%' : '-72%'
                  const rotateDeg = isActive ? '0deg' : idx > activeIdx ? '4deg' : '-4deg'

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setSelectedProductId(product.id)}
                      aria-label={`Lihat detail ${product.name}`}
                      tabIndex={isActive ? 0 : -1}
                      className="absolute inset-0 flex items-center justify-center focus:outline-none"
                      style={{
                        transform: `translate3d(${offsetX}, ${isActive ? '0px' : '10px'}, 0) scale(${
                          isActive ? 1 : 0.84
                        }) rotate(${rotateDeg})`,
                        opacity: isActive ? 1 : 0,
                        pointerEvents: isActive ? 'auto' : 'none',
                        transition:
                          'transform 1150ms cubic-bezier(0.16, 1, 0.3, 1), opacity 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <img
                        src={product.cutoutImage}
                        alt={product.name}
                        width={373}
                        height={554}
                        decoding="async"
                        fetchpriority={idx === 0 ? 'high' : 'low'}
                        className="h-[290px] w-auto max-w-full cursor-pointer object-contain drop-shadow-[0_26px_32px_rgba(32,18,16,0.2)] transition-transform duration-500 hover:scale-[1.03] sm:h-[380px] lg:h-[460px]"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* RIGHT ZONE: Minimalist Translucent Frosted Product Card + Clean Variant Switcher */}
            <div className="order-3 mx-auto w-full max-w-xs lg:col-span-3 lg:mx-0 lg:ml-auto">
              <div className="rounded-[26px] border border-white/85 bg-white/68 p-5 shadow-[0_24px_54px_-24px_rgba(26,22,21,0.16)] backdrop-blur-xl">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/90 p-1.5 shadow-xs">
                    <img
                      src={current.cutoutImage}
                      alt={current.shortName}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-soft">Bumbu Serbaguna</p>
                    <p className="mt-0.5 text-base font-bold leading-snug text-ink">
                      {current.shortName}
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        isGreen ? 'text-herbal' : 'text-mamuri'
                      }`}
                    >
                      {current.weight} · Halal
                    </p>
                  </div>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 ${
                    isGreen
                      ? 'bg-[#287D22] shadow-green-700/20 hover:bg-[#20691B]'
                      : 'bg-mamuri-gradient shadow-red-700/25 hover:brightness-105'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Pesan Sekarang</span>
                </a>

                <a
                  href={getPagePath('produk')}
                  className="mt-2.5 block w-full py-1.5 text-center text-xs font-semibold text-ink-soft transition-colors hover:text-ink"
                >
                  Jelajahi 4 produk Mamuri →
                </a>
              </div>

              {/* Clean Variant Switcher + Smooth Auto-Slide Progress (>= 44px mobile tap targets) */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-white/80 bg-white/80 p-1 shadow-xs backdrop-blur-md">
                  {heroProducts.map((item, idx) => {
                    const active = idx === activeIdx
                    const greenTab = item.theme === 'green'
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goTo(idx)}
                        className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                          active
                            ? greenTab
                              ? 'bg-[#287D22] text-white'
                              : 'bg-mamuri text-white'
                            : 'text-ink-soft hover:text-ink'
                        }`}
                      >
                        {greenTab ? 'Non-MSG' : 'MSG'}
                      </button>
                    )
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Produk sebelumnya"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/85 text-ink shadow-xs transition-colors hover:border-mamuri hover:text-mamuri"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Produk berikutnya"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-white/85 text-ink shadow-xs transition-colors hover:border-mamuri hover:text-mamuri"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <p className="mt-2.5 text-center text-[11px] font-medium text-ink-soft lg:hidden">
                Geser gambar toples atau pilih MSG / Non-MSG
              </p>

              {/* Minimalist slide progress line */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                {heroProducts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Tampilkan ${item.name}`}
                    className="h-[2.5px] overflow-hidden rounded-full bg-black/10"
                  >
                    {idx === activeIdx && (
                      <span
                        key={`${activeIdx}-${paused}`}
                        className={`block h-full w-full rounded-full ${
                          isGreen ? 'bg-[#287D22]' : 'bg-mamuri'
                        } ${paused ? '' : 'animate-hero-progress'}`}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tentang Mamuri (Ringkas di Beranda — copywriting resmi) */}
      <section className="border-t border-neutral-100 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mamuri">
                Kenalan dengan Mamuri
              </p>
              <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                Teman Masak Praktis untuk Keluarga Indonesia
              </h2>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  Setiap masakan punya cerita, dan setiap cerita berawal dari dapur. Mamuri hadir untuk menemani siapa saja menghadirkan hidangan favorit dengan cara yang lebih praktis.
                </p>
                <p>
                  Dengan bumbu serbaguna yang mudah digunakan, Mamuri membantu kamu mengkreasikan berbagai menu untuk dinikmati bersama orang tersayang.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href={getPagePath('tentang-kami')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-mamuri transition-opacity hover:opacity-80"
                >
                  Selengkapnya tentang Mamuri
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={getPagePath('produk')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-mamuri"
                >
                  Jelajahi Produk
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </div>
  )
}
