import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Check, Clock, ExternalLink, Utensils, X } from 'lucide-react'
import SmartImage from './SmartImage'
import { NextStepBar, PageBanner } from './PageHeader'
import { loadRecipes } from '../utils/recipeStore'
import { getPagePath } from '../utils/routes'

const FILTERS = ['Semua', 'Sarapan', 'Makan Siang', 'Makan Malam', 'Lauk & Camilan']

function RecipeModal({ recipe, onClose }) {
  const [checked, setChecked] = useState({})

  useEffect(() => {
    setChecked({})
  }, [recipe?.id])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div
        className="animate-modal-rise relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white pb-6 shadow-2xl sm:max-h-[92vh] sm:rounded-3xl sm:pb-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup resep"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:text-mamuri"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-52 w-full sm:h-60">
          <SmartImage src={recipe.image} alt={recipe.title} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute inset-x-5 bottom-4 text-white sm:inset-x-6 sm:bottom-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              Pakai {recipe.productName}
            </p>
            <h3 id="recipe-modal-title" className="mt-1 text-2xl font-bold sm:text-3xl">
              {recipe.title}
            </h3>
          </div>
        </div>

        <div className="p-5 sm:p-8">
          <div className="flex flex-wrap gap-5 border-b border-neutral-100 pb-4 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-mamuri" /> {recipe.time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-mamuri" /> {recipe.servings}
            </span>
          </div>

          <div className="mt-6 grid gap-8 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <p className="text-sm font-bold text-ink">Bahan-Bahan</p>
              <p className="mt-0.5 text-xs text-ink-soft">Sentuh bahan untuk mencentang.</p>
              <ul className="mt-3 space-y-1">
                {recipe.ingredients.map((item, idx) => {
                  const done = !!checked[idx]
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => setChecked((p) => ({ ...p, [idx]: !p[idx] }))}
                        className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm transition-colors hover:bg-neutral-50"
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            done ? 'border-mamuri bg-mamuri text-white' : 'border-neutral-300 bg-white'
                          }`}
                        >
                          {done && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className={done ? 'text-neutral-400 line-through' : 'text-ink'}>
                          {item}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="sm:col-span-7">
              <p className="text-sm font-bold text-ink">Cara Memasak</p>
              <ol className="mt-3.5 space-y-3">
                {recipe.steps.map((step, idx) => (
                  <li key={idx} className="flex gap-3 border-b border-neutral-100 pb-3 text-sm leading-relaxed text-ink last:border-b-0">
                    <span className="font-bold text-mamuri">0{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={getPagePath('toko')}
                  onClick={onClose}
                  className="btn-primary min-h-[46px] flex-1 py-2.5 text-sm"
                >
                  Pesan Bumbunya
                </a>
                <a
                  href={`/dapur/${recipe.id}`}
                  onClick={onClose}
                  className="btn-outline min-h-[46px] flex-1 py-2.5 text-sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  Buka Halaman
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Dapur({ initialRecipes = [] }) {
  const [recipes, setRecipes] = useState(initialRecipes)
  const [filter, setFilter] = useState('Semua')
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  useEffect(() => {
    setRecipes(loadRecipes())
  }, [])

  const list = filter === 'Semua' ? recipes : recipes.filter((r) => r.category === filter)

  return (
    <div className="animate-page-fade bg-white pb-14">
      <PageBanner
        title="Dapur Mamuri"
        subtitle="Inspirasi masakan harian praktis untuk sarapan, makan siang, hingga makan malam keluarga."
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-9 lg:px-8">
        {/* Horizontal swipeable filter strip on mobile, clean wrap on desktop (>= 42px tap height) */}
        <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`min-h-[42px] shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? 'border-mamuri bg-mamuri text-white'
                    : 'border-neutral-200 bg-white text-ink-soft hover:border-neutral-300 hover:text-ink'
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* Clean 3-Column Recipe Grid */}
        <div key={filter} className="mt-6 grid gap-5 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {list.map((r) => {
            const isGreen = r.productTheme === 'green'
            return (
              <article
                key={r.id}
                onClick={() => setSelectedRecipe(r)}
                className="animate-page-fade group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-neutral-200/80 bg-white transition-all duration-300 hover:border-neutral-300 hover:shadow-[0_18px_40px_-24px_rgba(26,22,21,0.16)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SmartImage
                    src={r.image}
                    alt={r.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-xs font-semibold text-ink backdrop-blur-xs">
                    <Clock className="h-3.5 w-3.5 text-mamuri" /> {r.time}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className={`text-xs font-semibold ${isGreen ? 'text-herbal' : 'text-mamuri'}`}>
                    {r.productName} · {r.category}
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold tracking-[-0.015em] text-ink transition-colors group-hover:text-mamuri">
                    <a
                      href={`/dapur/${r.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        setSelectedRecipe(r)
                      }}
                      className="focus:outline-none"
                    >
                      {r.title}
                    </a>
                  </h2>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{r.summary}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-mamuri">
                      Lihat Resep
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <a
                      href={`/dapur/${r.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-medium text-ink-soft underline-offset-4 hover:text-mamuri hover:underline"
                    >
                      Halaman Penuh
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <NextStepBar
        text="Siap mencoba resep di atas di dapur Bunda?"
        primaryLabel="Pesan di Toko"
        primaryTarget="toko"
        secondaryLabel="Lihat Produk"
        secondaryTarget="produk"
      />

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  )
}
