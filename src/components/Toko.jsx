import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import { WhatsAppIcon } from './SocialIcons'
import { NextStepBar, PageBanner } from './PageHeader'
import { STORES } from '../data'

const ORDER_STEPS = [
  { num: '01', title: 'Pilih Produk', desc: 'Tentukan Bumbu Ajaib Merah, Hijau Non-MSG, Marinasi, atau Tepung Crispy.' },
  { num: '02', title: 'Pilih Kanal Pesan', desc: 'Chat langsung lewat WhatsApp Admin atau klik marketplace resmi Mamuri.' },
  { num: '03', title: 'Dikirim ke Rumah', desc: 'Pesanan dikemas rapi, tersegel aman, dan dikirim ke alamat Bunda.' },
]

export default function Toko() {
  return (
    <div className="animate-page-fade bg-white pb-14">
      <PageBanner
        title="Toko Resmi Mamuri"
        subtitle="Pesan langsung lewat WhatsApp untuk bantuan cepat dari admin, atau belanja melalui marketplace favorit Bunda."
      />

      <div className="mx-auto max-w-6xl px-4 pt-9 sm:px-6 lg:px-8">
        {/* Clean 3-Step Strip */}
        <div className="grid gap-6 border-b border-neutral-100 pb-9 sm:grid-cols-3">
          {ORDER_STEPS.map((st) => (
            <div key={st.num}>
              <span className="text-xs font-bold tracking-[0.16em] text-mamuri">{st.num}</span>
              <p className="mt-1 text-base font-bold text-ink">{st.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{st.desc}</p>
            </div>
          ))}
        </div>

        {/* Clean 3-Column Store Grid */}
        <div className="mt-9 grid gap-6 lg:grid-cols-3">
          {STORES.map((store) => (
            <div
              key={store.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:shadow-[0_18px_40px_-24px_rgba(26,22,21,0.14)] sm:p-7 ${
                store.featured
                  ? 'border-mamuri/30 bg-[#FDF6F5]'
                  : 'border-neutral-200/80 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  {store.logo ? (
                    <span
                      className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl ${
                        store.id === 'shopee'
                          ? 'shadow-xs'
                          : 'border border-neutral-200/80 bg-white p-1.5 shadow-xs'
                      }`}
                    >
                      <img
                        src={store.logo}
                        alt={`Logo ${store.name}`}
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className={
                          store.id === 'shopee'
                            ? 'h-full w-full object-cover'
                            : 'h-full w-full object-contain'
                        }
                      />
                    </span>
                  ) : (
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        store.featured
                          ? 'bg-mamuri text-white'
                          : 'bg-neutral-100 text-ink'
                      }`}
                    >
                      {store.featured ? (
                        <WhatsAppIcon className="h-5 w-5" />
                      ) : (
                        <ShoppingBag className="h-5 w-5" />
                      )}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-ink-soft">{store.tag}</span>
                </div>

                <h2 className="mt-5 text-xl font-bold tracking-[-0.015em] text-ink">
                  {store.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{store.desc}</p>
              </div>

              <div className="mt-6">
                <a
                  href={store.href}
                  target="_blank"
                  rel="noreferrer"
                  className={store.featured ? 'btn-primary min-h-[46px] w-full py-3 text-sm' : 'btn-outline min-h-[46px] w-full py-3 text-sm'}
                >
                  <span>{store.cta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NextStepBar
        text="Ingin bertanya seputar Paket Usaha Ayam Crispy atau stok?"
        primaryLabel="Hubungi Kontak"
        primaryTarget="kontak"
        secondaryLabel="Kembali ke Beranda"
        secondaryTarget="beranda"
      />
    </div>
  )
}
