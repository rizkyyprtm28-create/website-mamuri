import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Crown, Menu, X } from 'lucide-react'
import { WhatsAppIcon } from './SocialIcons'
import { BRAND_ASSETS, CONTACT_INFO, MEMBER_AREA, NAV_ITEMS } from '../data'

export default function Navbar({ activePage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const tabRefs = useRef({})

  // Always close drawer and smoothly center active pill on mobile when route changes
  useEffect(() => {
    setMobileMenuOpen(false)
    const activeBtn = tabRefs.current[activePage]
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [activePage])

  const handleSelect = (id) => {
    onNavigate(id)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[78px] lg:px-8">
        {/* Official Mamuri Logo */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex h-12 shrink-0 items-center overflow-hidden focus:outline-none sm:h-14"
          aria-label="Ke Beranda Mamuri"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="Mamuri — Masak Mudah Setiap Hari"
            className="h-24 w-auto object-contain mix-blend-multiply sm:h-28"
          />
        </button>

        {/* Quiet, ultra-clean desktop navigation */}
        <nav aria-label="Menu Utama" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative whitespace-nowrap py-2 text-[14px] font-medium transition-colors duration-200 ${
                  isActive ? 'font-semibold text-mamuri' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-mamuri transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </nav>

        {/* Right CTA + Mobile Menu Button (>= 44px tap targets) */}
        <div className="flex items-center gap-2">
          {/* Member Area — selalu terlihat di semua ukuran layar */}
          <a
            href={MEMBER_AREA.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Member Area Mamuri (khusus pelanggan tetap)"
            title="Member Area · Khusus Pelanggan Tetap"
            className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-mamuri/30 bg-mamuri-tint px-3.5 py-2 text-[13px] font-semibold text-mamuri transition-colors hover:border-mamuri hover:bg-[#FBE7E5] sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <Crown className="h-4 w-4 shrink-0" />
            <span className="sm:hidden lg:inline xl:hidden">Member</span>
            <span className="hidden sm:inline lg:hidden xl:inline">Member Area</span>
          </a>

          {/* Di HP disembunyikan — sudah ada tombol Chat WA melayang */}
          <a
            href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent('Halo Mamuri, saya ingin bertanya/pesan bumbu Mamuri.')}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary min-h-[42px] shrink-0 whitespace-nowrap px-5 py-2.5 text-sm max-sm:!hidden"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Pesan WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-ink transition-colors hover:border-mamuri hover:text-mamuri lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Always-Accessible Horizontal Pill Bar (auto-centers active tab, >= 40px tap height) */}
      <div className="relative border-t border-neutral-100 bg-white lg:hidden">
        <div className="no-scrollbar mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 py-2 pr-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el
                }}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-mamuri text-white shadow-xs'
                    : 'bg-neutral-50 text-ink-soft hover:bg-neutral-100 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
        {/* Subtle right edge fade indicating horizontal scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-white via-white/85 to-transparent"
        />
      </div>

      {/* Mobile Full Grid Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-100 bg-white px-4 py-4 shadow-xl lg:hidden">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Pilih Halaman
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`min-h-[46px] rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-mamuri text-white'
                      : 'bg-neutral-50 text-ink hover:bg-neutral-100'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          <a
            href={MEMBER_AREA.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 flex min-h-[46px] items-center justify-between rounded-2xl bg-mamuri-tint px-4 py-3 text-sm font-semibold text-mamuri transition-colors hover:bg-[#FBE7E5]"
          >
            <span className="inline-flex items-center gap-2">
              <Crown className="h-4 w-4" />
              Member Area · Pelanggan Tetap
            </span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  )
}
