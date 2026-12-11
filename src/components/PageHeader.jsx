import { ArrowRight } from 'lucide-react'

/**
 * Clean, quiet editorial page header (white canvas + soft warm crimson top wash).
 */
export function PageBanner({ title, subtitle }) {
  return (
    <div className="border-b border-neutral-100 bg-gradient-to-b from-[#FDF5F4] to-white pt-10 pb-9 sm:pt-12 sm:pb-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Subtle, calm bottom next-page link bar (no heavy red banners).
 */
export function NextStepBar({ text, primaryLabel, primaryTarget, secondaryLabel, secondaryTarget, onNavigate }) {
  return (
    <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-neutral-200/80 bg-[#FAFAFA] px-6 py-6 sm:flex-row sm:items-center sm:px-8">
        <p className="text-base font-semibold text-ink">{text}</p>
        <div className="flex flex-wrap items-center gap-3">
          {secondaryLabel && (
            <button
              type="button"
              onClick={() => onNavigate(secondaryTarget)}
              className="btn-outline py-2.5 text-sm"
            >
              {secondaryLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate(primaryTarget)}
            className="btn-primary py-2.5 text-sm"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
