import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react'
import { InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from './SocialIcons'
import { PageBanner } from './PageHeader'
import { CONTACT_INFO } from '../data'

const INITIAL = {
  name: '',
  phone: '',
  topic: 'Tanya Produk & Varian',
  message: '',
}

export default function Kontak() {
  const [form, setForm] = useState(INITIAL)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const waMessageHref = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    `Halo Admin Mamuri, saya ${form.name || 'Bunda'} (${form.phone || '-'}). Topik: ${form.topic}. Pesan: ${form.message}`,
  )}`

  return (
    <div className="animate-page-fade bg-white pb-14">
      <PageBanner
        title="Kontak Mamuri"
        subtitle="Hubungi tim kami untuk pertanyaan varian MSG/Non-MSG, pemesanan harian, atau informasi Paket Usaha."
      />

      <div className="mx-auto max-w-6xl px-4 pt-9 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Calm Direct Contact Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">
                Hubungi Langsung
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Untuk respon paling cepat, Bunda bisa langsung klik tombol WhatsApp di bawah ini.
              </p>

              <a
                href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent('Halo Admin Mamuri, saya ingin bertanya tentang produk Mamuri.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-5 w-full py-3.5 text-sm sm:w-auto sm:px-7"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat WhatsApp Admin
              </a>

              <ul className="mt-8 space-y-4 border-t border-neutral-100 pt-6 text-sm text-ink-soft">
                <li className="flex items-start gap-3">
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-mamuri" />
                  <span className="font-medium text-ink">{CONTACT_INFO.whatsappNumber}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-mamuri" />
                  <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-ink hover:text-mamuri">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-mamuri" />
                  <span>{CONTACT_INFO.hours}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mamuri" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-2.5 border-t border-neutral-100 pt-6">
              {[
                { label: 'Instagram', href: CONTACT_INFO.instagramHref, Icon: InstagramIcon },
                { label: 'TikTok', href: CONTACT_INFO.tiktokHref, Icon: TikTokIcon },
                { label: 'YouTube', href: CONTACT_INFO.youtubeHref, Icon: YouTubeIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-ink-soft transition-colors hover:border-mamuri hover:text-mamuri"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Minimalist Form */}
          <div className="rounded-3xl border border-neutral-200/80 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-7">
            {sent ? (
              <div className="animate-page-fade py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-herbal" />
                <h3 className="mt-4 text-xl font-bold text-ink">
                  Terima kasih, {form.name || 'Bunda'}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                  Pesan sudah kami catat. Klik tombol di bawah jika ingin langsung meneruskan pesan ke WhatsApp admin.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={waMessageHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary py-2.5 text-sm"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Lanjut ke WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL)
                      setSent(false)
                    }}
                    className="btn-outline py-2.5 text-sm"
                  >
                    Tulis Pesan Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-ink">Kirim Pesan</h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-ink">
                      Nama *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Contoh: Ibu Rina"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-ink placeholder:text-neutral-400 focus:border-mamuri focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-ink">
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="08xx-xxxx-xxxx"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-ink placeholder:text-neutral-400 focus:border-mamuri focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="topic" className="block text-xs font-semibold text-ink">
                    Topik Pertanyaan
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-ink focus:border-mamuri focus:outline-none sm:text-sm"
                  >
                    <option value="Tanya Produk & Varian">Tanya Bumbu Ajaib Merah / Hijau</option>
                    <option value="Pesan Bumbu Marinasi & Tepung Crispy">Pesan Bumbu Marinasi / Tepung Crispy</option>
                    <option value="Tanya Paket Usaha Ayam Crispy">Tanya Paket Usaha Ayam Crispy</option>
                    <option value="Pertanyaan Lainnya">Pertanyaan Lainnya</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-ink">
                    Pesan *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tulis pertanyaan atau pesanan Bunda di sini..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-neutral-200 bg-white p-4 text-base text-ink placeholder:text-neutral-400 focus:border-mamuri focus:outline-none sm:text-sm"
                  />
                </div>

                <button type="submit" className="btn-primary min-h-[46px] w-full py-3 text-sm sm:w-auto sm:px-7">
                  Kirim Pesan
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
