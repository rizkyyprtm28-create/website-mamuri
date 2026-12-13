import { useEffect, useState } from 'react'
import { Clock, Scale } from 'lucide-react'
import { NextStepBar, PageBanner } from './PageHeader'
import { PRODUCTS, TUTORIALS } from '../data'
import { ProductDetailModal } from './Products'

export default function Tutorial() {
  const [activeTutorialId, setActiveTutorialId] = useState(TUTORIALS[0].id)
  const [selectedProductId, setSelectedProductId] = useState(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tab = params.get('tab')
    if (tab && TUTORIALS.some((t) => t.id === tab)) {
      setActiveTutorialId(tab)
    }
  }, [])

  const active = TUTORIALS.find((t) => t.id === activeTutorialId) || TUTORIALS[0]
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId)
  const isGreen = active.theme === 'green'

  return (
    <div className="animate-page-fade bg-white pb-14">
      <PageBanner
        title="Tutorial Memasak"
        subtitle="Pilih produk Mamuri di bawah ini untuk melihat takaran yang pas dan langkah singkat memasaknya."
      />

      <div className="mx-auto max-w-6xl px-4 pt-9 sm:px-6 lg:px-8">
        {/* Clean Minimalist 4-Product Tab Bar (symmetric 2x2 grid on mobile, row on desktop) */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {TUTORIALS.map((tut, idx) => {
            const isSelected = tut.id === active.id
            const greenTab = tut.theme === 'green'
            return (
              <button
                key={tut.id}
                type="button"
                onClick={() => setActiveTutorialId(tut.id)}
                className={`min-h-[44px] rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors duration-200 sm:rounded-full sm:px-4 sm:text-sm ${
                  isSelected
                    ? greenTab
                      ? 'border-[#287D22] bg-[#287D22] text-white'
                      : 'border-mamuri bg-mamuri text-white'
                    : 'border-neutral-200 bg-white text-ink-soft hover:border-neutral-300 hover:text-ink'
                }`}
              >
                {idx + 1}. {tut.shortTab}
              </button>
            )
          })}
        </div>

        {/* Clean Uncluttered Tutorial Sheet */}
        <div
          key={active.id}
          className="animate-page-fade mt-7 grid items-start gap-8 rounded-3xl border border-neutral-200/80 bg-white p-6 sm:p-8 lg:grid-cols-12"
        >
          {/* Left: Product studio visual & quick specs */}
          <div className="lg:col-span-4">
            <div
              className={`flex items-center justify-center rounded-2xl p-6 ${
                isGreen
                  ? 'bg-gradient-to-b from-[#F3FAF3] to-[#FAFAFA]'
                  : 'bg-gradient-to-b from-[#FDF5F4] to-[#FAFAFA]'
              }`}
            >
              <img
                src={active.image}
                alt={active.productName}
                decoding="async"
                className={
                  active.isCutout
                    ? 'h-52 w-auto object-contain drop-shadow-[0_18px_22px_rgba(24,18,16,0.16)]'
                    : 'aspect-square w-full max-w-[220px] rounded-xl object-cover'
                }
              />
            </div>

            <dl className="mt-5 divide-y divide-neutral-100 border-y border-neutral-100 text-sm">
              <div className="flex items-start justify-between gap-3 py-3">
                <dt className="inline-flex shrink-0 items-center gap-2 text-ink-soft">
                  <Scale className="h-4 w-4 text-mamuri" /> Takaran
                </dt>
                <dd className="text-right font-semibold text-ink">{active.ratio}</dd>
              </div>
              <div className="flex items-start justify-between gap-3 py-3">
                <dt className="inline-flex shrink-0 items-center gap-2 text-ink-soft">
                  <Clock className="h-4 w-4 text-mamuri" /> Estimasi
                </dt>
                <dd className="text-right font-semibold text-ink">{active.time}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setSelectedProductId(active.productId)}
              className="btn-outline mt-4 min-h-[44px] w-full py-2.5 text-sm"
            >
              Lihat detail produk →
            </button>
          </div>

          {/* Right: 4 Crisp Numbered Steps + Quiet Tip */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink">
              Cara Memakai {active.productName}
            </h2>

            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {active.steps.map((stepText, idx) => (
                <li
                  key={idx}
                  className="rounded-2xl border border-neutral-200/75 bg-[#FAFAFA] p-5"
                >
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      isGreen ? 'text-herbal' : 'text-mamuri'
                    }`}
                  >
                    Langkah 0{idx + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{stepText}</p>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-2xl border border-neutral-200/80 bg-[#FDF7F6] px-5 py-4 text-sm leading-relaxed text-ink-soft">
              <strong className="font-semibold text-ink">Tips penyimpanan &amp; masak: </strong>
              {active.tip}
            </div>
          </div>
        </div>
      </div>

      <NextStepBar
        text="Ingin lihat inspirasi menu harian dengan bumbu Mamuri?"
        primaryLabel="Buka Dapur Resep"
        primaryTarget="dapur"
        secondaryLabel="Pesan Produk"
        secondaryTarget="toko"
      />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </div>
  )
}
