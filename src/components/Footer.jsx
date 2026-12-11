import { useRef } from 'react'
import { Crown, Mail, MapPin } from 'lucide-react'
import { InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from './SocialIcons'
import { BRAND_ASSETS, CONTACT_INFO, MEMBER_AREA, NAV_ITEMS } from '../data'
import { ADMIN_ROUTE_ID } from '../utils/recipeStore'

export default function Footer({ onNavigate }) {
  const secretTapRef = useRef({ count: 0, last: 0 })

  // Completely invisible 5-tap shortcut on copyright line for admin convenience
  const handleSecretTap = () => {
    const now = Date.now()
    if (now - secretTapRef.current.last > 1500) {
      secretTapRef.current = { count: 1, last: now }
    } else {
      secretTapRef.current = { count: secretTapRef.current.count + 1, last: now }
    }
    if (secretTapRef.current.count >= 5) {
      secretTapRef.current = { count: 0, last: 0 }
      onNavigate(ADMIN_ROUTE_ID)
    }
  }
  return (
    <footer className="border-t border-neutral-200/80 bg-[#FAFAFA] text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="flex h-12 items-center overflow-hidden focus:outline-none"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="Logo Mamuri"
              className="h-24 w-auto object-contain mix-blend-multiply"
            />
          </button>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            Bumbu masak praktis bersertifikat Halal untuk membantu Bunda menyajikan masakan rumahan lezat setiap hari.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Menu
          </h4>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-ink">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="inline-flex min-h-[40px] items-center py-1 transition-colors hover:text-mamuri"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="col-span-2">
              <a
                href={MEMBER_AREA.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 py-1 font-semibold text-mamuri transition-opacity hover:opacity-80"
              >
                <Crown className="h-4 w-4" />
                Member Area
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Kontak
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-ink hover:text-mamuri"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-mamuri" />
                <span>{CONTACT_INFO.whatsappNumber}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2.5 hover:text-mamuri"
              >
                <Mail className="h-4 w-4 shrink-0 text-mamuri" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mamuri" />
              <span>{CONTACT_INFO.address}</span>
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-2.5">
            {[
              { label: 'Instagram', href: CONTACT_INFO.instagramHref, Icon: InstagramIcon },
              { label: 'TikTok', href: CONTACT_INFO.tiktokHref, Icon: TikTokIcon },
              { label: 'YouTube', href: CONTACT_INFO.youtubeHref, Icon: YouTubeIcon },
              { label: 'WhatsApp', href: CONTACT_INFO.whatsappHref, Icon: WhatsAppIcon },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-ink-soft transition-colors hover:border-mamuri hover:text-mamuri"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Extra bottom clearance on mobile so floating Chat WA button never covers copyright */}
      <div
        onClick={handleSecretTap}
        className="select-none border-t border-neutral-200/70 pt-5 pb-20 text-center text-xs text-ink-soft sm:py-5"
      >
        © {new Date().getFullYear()} Mamuri · Masak Mudah Setiap Hari.
      </div>
    </footer>
  )
}
