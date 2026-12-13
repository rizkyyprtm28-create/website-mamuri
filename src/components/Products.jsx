import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, BookOpen, Check, X } from 'lucide-react'
import { WhatsAppIcon } from './SocialIcons'
import { NextStepBar, PageBanner } from './PageHeader'
import { CONTACT_INFO, PRODUCTS } from '../data'
import { getPagePath } from '../utils/routes'

export function ProductDetailModal({ product, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const isGreen = product.theme === 'green'
  const waHref = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    `Halo Admin Mamuri, saya ingin pesan ${product.name} (${product.weight}).`,
  )}`

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="animate-modal-rise relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white pb-6 shadow-2xl sm:max-h-[92vh] sm:rounded-3xl sm:pb-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile bottom-sheet handle bar */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1.5 w-11 rounded-full bg-neutral-200" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-4 top-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-ink shadow-xs transition-colors hover:border-mamuri hover:text-mamuri sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid sm:grid-cols-12">
          <div
            className={`flex flex-col items-center justify-center p-8 sm:col-span-5 ${
              isGreen
                ? 'bg-gradient-to-b from-[#F3FAF3] to-[#FAFAFA]'
                : 'bg-gradient-to-b from-[#FDF5F4] to-[#FAFAFA]'
            }`}
          >
            <img
              src={product.cutoutImage || product.image}
              alt={product.name}
              className={
                product.cutoutImage
                  ? 'h-56 w-auto object-contain drop-shadow-[0_20px_24px_rgba(24,18,16,0.18)]'
                  : 'aspect-square w-full rounded-2xl object-cover'
              }
            />
            <p className="mt-5 text-xs font-semibold text-ink-soft">
              {product.weight} · {product.dosage}
            </p>
          </div>

          <div className="p-6 sm:col-span-7 sm:p-8">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                isGreen ? 'text-herbal' : 'text-mamuri'
              }`}
            >
              {product.badge}
            </p>
            <h3 id="modal-product-title" className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink">
              {product.name}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{product.desc}</p>

            <ul className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isGreen ? 'text-herbal' : 'text-mamuri'}`} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Cocok untuk masakan
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.uses.map((u) => (
                  <span
                    key={u}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-ink"
                  >
                    {u}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary min-h-[46px] flex-1 py-3 text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Pesan via WhatsApp
              </a>
              <a
                href={`${getPagePath('tutorial')}?tab=${encodeURIComponent(product.tutorialId)}`}
                onClick={onClose}
                className="btn-outline min-h-[46px] flex-1 py-3 text-sm"
              >
                <BookOpen className="h-4 w-4" />
                Cara Pakai
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Products() {
  const [selectedProductId, setSelectedProductId] = useState(null)
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId)

  return (
    <div className="animate-page-fade bg-white pb-14">
      <PageBanner
        title="Produk Mamuri"
        subtitle="Empat pilihan bumbu dan tepung praktis untuk masakan sehari-hari — termasuk dua varian andalan Bumbu Ajaib MSG dan Non-MSG."
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Clean 2x2 Minimalist Product Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => {
            const isGreen = p.theme === 'green'
            const hasCutout = Boolean(p.cutoutImage)
            const waHref = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
              `Halo Admin Mamuri, saya ingin pesan ${p.name} (${p.weight}).`,
            )}`

            return (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200/80 bg-white transition-all duration-300 hover:border-neutral-300 hover:shadow-[0_20px_48px_-28px_rgba(26,22,21,0.18)] sm:flex-row"
              >
                {/* Clean Studio Product Stage */}
                <button
                  type="button"
                  onClick={() => setSelectedProductId(p.id)}
                  className={`flex items-center justify-center p-6 focus:outline-none sm:w-[44%] sm:shrink-0 ${
                    isGreen
                      ? 'bg-gradient-to-b from-[#F3FAF3] to-[#FAFAFA]'
                      : 'bg-gradient-to-b from-[#FDF5F4] to-[#FAFAFA]'
                  }`}
                >
                  <img
                    src={hasCutout ? p.cutoutImage : p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className={
                      hasCutout
                        ? 'h-48 w-auto object-contain drop-shadow-[0_18px_22px_rgba(26,18,16,0.16)] transition-transform duration-500 group-hover:scale-105'
                        : 'aspect-square w-full max-w-[200px] rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                    }
                  />
                </button>

                {/* Crisp, Uncluttered Info */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        isGreen ? 'text-herbal' : 'text-mamuri'
                      }`}
                    >
                      {p.weight} · {p.badge}
                    </p>
                    <h2 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-ink">
                      {p.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                    <p className="mt-3 text-xs font-medium text-ink">
                      Takaran: <span className="text-ink-soft">{p.dosage}</span>
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProductId(p.id)}
                      className="btn-outline min-h-[44px] whitespace-nowrap px-3.5 py-2.5 text-xs"
                    >
                      Detail
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary min-h-[44px] whitespace-nowrap px-3.5 py-2.5 text-xs"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      Pesan WA
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <NextStepBar
        text="Ingin lihat panduan takaran dan langkah memasaknya?"
        primaryLabel="Buka Tutorial"
        primaryTarget="tutorial"
        secondaryLabel="Lihat Toko"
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
