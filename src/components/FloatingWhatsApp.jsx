import { WhatsAppIcon } from './SocialIcons'
import { CONTACT_INFO } from '../data'

/**
 * Calm, unobtrusive floating WhatsApp helper pill for 1-tap assistance.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent('Halo Admin Mamuri, saya ingin tanya/pesan bumbu Mamuri.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp Mamuri"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1C8B44] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(28,139,68,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#17783A] sm:right-5 sm:bottom-5"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>Chat WA</span>
    </a>
  )
}
