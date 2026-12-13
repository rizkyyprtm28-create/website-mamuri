import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import SmartImage from './SmartImage'
import { BRAND_ASSETS } from '../data'
import {
  compressImageFile,
  isAdminAuthenticated,
  loadRecipes,
  PRODUCT_OPTIONS,
  RECIPE_CATEGORIES,
  resetDefaultRecipes,
  saveRecipes,
  setAdminAuthenticated,
  slugifyRecipeId,
  updateAdminPasscode,
  verifyAdminCredentials,
} from '../utils/recipeStore'
import { navigateToPage } from '../utils/routes'

const EMPTY_FORM = {
  id: '',
  title: '',
  category: 'Sarapan',
  productName: 'Bumbu Ajaib MSG',
  productTheme: 'red',
  time: '10 Menit',
  servings: '2 Porsi',
  image: '',
  summary: '',
  ingredients: [''],
  steps: [''],
}

function AdminLogin({ onSuccess, onBack }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [lockedUntil, setLockedUntil] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const now = Date.now()
    if (now < lockedUntil) {
      const secs = Math.ceil((lockedUntil - now) / 1000)
      setError(`Terlalu banyak percobaan. Coba lagi dalam ${secs} detik.`)
      return
    }
    setSubmitting(true)
    setError('')
    try {
      const ok = await verifyAdminCredentials(username, password)
      if (ok) {
        setAdminAuthenticated(true)
        onSuccess()
      } else {
        const nextAttempts = attempts + 1
        setAttempts(nextAttempts)
        if (nextAttempts >= 5) {
          setLockedUntil(Date.now() + 30_000)
          setAttempts(0)
          setError('Akses dikunci sementara selama 30 detik demi keamanan.')
        } else {
          setError('Username atau kata sandi tidak sesuai.')
        }
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="animate-page-fade flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(26,22,21,0.14)] sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 items-center overflow-hidden">
            <img
              src={BRAND_ASSETS.logo}
              alt="Mamuri"
              className="h-24 w-auto object-contain mix-blend-multiply"
            />
          </div>
          <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-mamuri-tint text-mamuri">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink">
            Masuk Admin Resep
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            Area khusus pengelola untuk mengubah dan menambah menu Dapur Mamuri.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-user" className="block text-xs font-semibold text-ink">
              Username Admin
            </label>
            <input
              id="admin-user"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-ink focus:border-mamuri focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-pass" className="block text-xs font-semibold text-ink">
              Kata Sandi
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-pass"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 pr-12 text-sm text-ink focus:border-mamuri focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Sembunyikan sandi' : 'Lihat sandi'}
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-ink-soft hover:text-ink"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-mamuri">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary min-h-[48px] w-full py-3 text-sm disabled:opacity-60"
          >
            {submitting ? 'Memeriksa...' : 'Masuk ke Panel Admin'}
          </button>
        </form>

        <button
          type="button"
          onClick={onBack}
          className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 text-xs font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Website Mamuri
        </button>
      </div>
    </div>
  )
}

export default function AdminCms({ initialRecipes = [] }) {
  const [recipes, setRecipes] = useState(initialRecipes)
  const [authed, setAuthed] = useState(false)
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('Semua')
  const [editing, setEditing] = useState(null) // null | form object
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)
  const [showPassPanel, setShowPassPanel] = useState(false)
  const [passForm, setPassForm] = useState({ current: '', next: '', confirm: '' })
  const [passFeedback, setPassFeedback] = useState({ type: '', text: '' })
  const [toast, setToast] = useState('')
  const [uploadingImg, setUploadingImg] = useState(false)
  const importInputRef = useRef(null)
  const photoInputRef = useRef(null)

  useEffect(() => {
    setAuthed(isAdminAuthenticated())
    setRecipes(loadRecipes())
  }, [])

  const onNavigate = useCallback((pageId) => {
    navigateToPage(pageId)
  }, [])

  const onUpdateRecipes = useCallback((nextRecipes) => {
    const result = saveRecipes(nextRecipes)
    if (result.ok) {
      setRecipes(nextRecipes)
    }
    return result
  }, [])

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3200)
  }

  if (!authed) {
    return <AdminLogin onSuccess={() => setAuthed(true)} onBack={() => onNavigate('beranda')} />
  }

  const handleLogout = () => {
    setAdminAuthenticated(false)
    setAuthed(false)
    onNavigate('beranda')
  }

  const startNewRecipe = () => {
    setEditing({ ...EMPTY_FORM, ingredients: [''], steps: [''] })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startEditRecipe = (recipe) => {
    setEditing({
      ...recipe,
      ingredients: recipe.ingredients?.length ? [...recipe.ingredients] : [''],
      steps: recipe.steps?.length ? [...recipe.steps] : [''],
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleProductChange = (prodName) => {
    const found = PRODUCT_OPTIONS.find((p) => p.name === prodName) || PRODUCT_OPTIONS[0]
    setEditing((prev) => ({
      ...prev,
      productName: found.name,
      productTheme: found.theme,
    }))
  }

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingImg(true)
    try {
      const dataUrl = await compressImageFile(file)
      setEditing((prev) => ({ ...prev, image: dataUrl }))
      notify('Foto resep berhasil diunggah.')
    } catch (err) {
      notify(err.message || 'Gagal mengunggah foto.')
    } finally {
      setUploadingImg(false)
      e.target.value = ''
    }
  }

  const handleSaveRecipe = (e) => {
    e.preventDefault()
    if (!editing) return
    const cleanIngredients = editing.ingredients.map((s) => s.trim()).filter(Boolean)
    const cleanSteps = editing.steps.map((s) => s.trim()).filter(Boolean)

    if (!editing.title.trim()) {
      notify('Judul resep wajib diisi.')
      return
    }
    if (!cleanIngredients.length || !cleanSteps.length) {
      notify('Isi minimal 1 bahan dan 1 langkah memasak.')
      return
    }

    const payload = {
      ...editing,
      id: editing.id || slugifyRecipeId(editing.title),
      title: editing.title.trim(),
      time: editing.time.trim() || '15 Menit',
      servings: editing.servings.trim() || '2 Porsi',
      summary: editing.summary.trim(),
      image:
        editing.image.trim() ||
        'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
      ingredients: cleanIngredients,
      steps: cleanSteps,
    }

    const exists = recipes.some((r) => r.id === payload.id)
    const nextList = exists
      ? recipes.map((r) => (r.id === payload.id ? payload : r))
      : [payload, ...recipes]

    const res = onUpdateRecipes(nextList)
    if (res?.ok === false) {
      notify(res.error || 'Gagal menyimpan resep.')
      return
    }
    setEditing(null)
    notify(exists ? 'Perubahan resep berhasil disimpan.' : 'Resep baru berhasil ditambahkan!')
  }

  const handleDeleteRecipe = (id) => {
    const nextList = recipes.filter((r) => r.id !== id)
    onUpdateRecipes(nextList)
    setDeleteConfirmId(null)
    notify('Resep telah dihapus.')
  }

  const handleMoveRecipe = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= recipes.length) return
    const nextList = [...recipes]
    const [moved] = nextList.splice(index, 1)
    nextList.splice(target, 0, moved)
    onUpdateRecipes(nextList)
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(recipes, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'recipes.json'
    a.click()
    URL.revokeObjectURL(url)
    notify('File recipes.json berhasil diunduh.')
  }

  const handleImportJson = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (!Array.isArray(parsed) || !parsed.length) {
          notify('Format file recipes.json tidak valid.')
          return
        }
        onUpdateRecipes(parsed)
        notify(`Berhasil mengimpor ${parsed.length} resep.`)
      } catch {
        notify('File JSON tidak dapat dibaca.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleResetDefaults = () => {
    const defaults = resetDefaultRecipes()
    onUpdateRecipes(defaults)
    notify('Daftar resep dikembalikan ke bawaan awal.')
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (passForm.next !== passForm.confirm) {
      setPassFeedback({ type: 'error', text: 'Konfirmasi kata sandi baru tidak cocok.' })
      return
    }
    const res = await updateAdminPasscode(passForm.current, passForm.next)
    if (!res.ok) {
      setPassFeedback({ type: 'error', text: res.error })
      return
    }
    setPassForm({ current: '', next: '', confirm: '' })
    setPassFeedback({ type: 'ok', text: 'Kata sandi admin berhasil diperbarui di browser ini.' })
  }

  const filteredRecipes = recipes.filter((r) => {
    const matchesCat = filterCat === 'Semua' || r.category === filterCat
    const q = search.trim().toLowerCase()
    const matchesQ =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.productName.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q)
    return matchesCat && matchesQ
  })

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-16">
      {/* Top Admin CMS Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 items-center overflow-hidden">
              <img
                src={BRAND_ASSETS.logo}
                alt="Mamuri"
                className="h-20 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <span className="h-6 w-px bg-neutral-200" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-ink">Admin CMS Resep</p>
              <p className="text-[11px] text-ink-soft">{recipes.length} menu di Dapur Mamuri</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dapur')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-mamuri hover:text-mamuri"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Lihat Dapur
            </button>
            <button
              type="button"
              onClick={() => {
                setShowPassPanel((v) => !v)
                setPassFeedback({ type: '', text: '' })
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-mamuri hover:text-mamuri"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Sandi
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-mamuri transition-colors hover:bg-mamuri hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Toast feedback */}
        {toast && (
          <div className="animate-page-fade mb-5 flex items-center gap-2 rounded-2xl border border-green-200 bg-[#F2FAF2] px-4 py-3 text-sm font-semibold text-herbal">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Password & Backup Settings Panel */}
        {showPassPanel && (
          <div className="animate-page-fade mb-6 rounded-3xl border border-neutral-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Pengaturan Sandi &amp; Cadangan Data</h2>
              <button
                type="button"
                onClick={() => setShowPassPanel(false)}
                aria-label="Tutup pengaturan"
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-neutral-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-2">
              <form onSubmit={handleChangePassword} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Ubah Kata Sandi Admin
                </p>
                <input
                  type="password"
                  required
                  value={passForm.current}
                  onChange={(e) => setPassForm((p) => ({ ...p, current: e.target.value }))}
                  placeholder="Kata sandi saat ini"
                  className="min-h-[44px] w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-mamuri focus:outline-none"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="password"
                    required
                    value={passForm.next}
                    onChange={(e) => setPassForm((p) => ({ ...p, next: e.target.value }))}
                    placeholder="Kata sandi baru (min. 6)"
                    className="min-h-[44px] w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-mamuri focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    value={passForm.confirm}
                    onChange={(e) => setPassForm((p) => ({ ...p, confirm: e.target.value }))}
                    placeholder="Ulangi kata sandi baru"
                    className="min-h-[44px] w-full rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-mamuri focus:outline-none"
                  />
                </div>
                {passFeedback.text && (
                  <p
                    className={`text-xs font-semibold ${
                      passFeedback.type === 'ok' ? 'text-herbal' : 'text-mamuri'
                    }`}
                  >
                    {passFeedback.text}
                  </p>
                )}
                <button type="submit" className="btn-primary py-2.5 text-xs">
                  Simpan Kata Sandi Baru
                </button>
              </form>

              <div className="flex flex-col justify-between rounded-2xl bg-[#FAFAFA] p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                    Cadangan &amp; Publikasi File Resep
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    Perubahan resep langsung tersimpan di browser ini dan tampil di halaman Dapur. Untuk menerbitkan resep baru ke seluruh pengunjung website permanen, unduh <code>recipes.json</code> lalu perbarui file di project.
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="btn-outline min-h-[40px] px-4 py-2 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Unduh recipes.json
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="btn-outline min-h-[40px] px-4 py-2 text-xs"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Impor JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-ink-soft hover:border-mamuri hover:text-mamuri"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Bawaan
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EDITOR VIEW (Tambah / Edit Resep) */}
        {editing ? (
          <div className="animate-page-fade rounded-3xl border border-neutral-200/80 bg-white p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-5">
              <div>
                <h1 className="text-xl font-bold text-ink sm:text-2xl">
                  {editing.id ? 'Edit Resep Masakan' : 'Tambah Resep Masakan Baru'}
                </h1>
                <p className="mt-0.5 text-sm text-ink-soft">
                  Lengkapi detail resep, bahan, dan langkah memasak di bawah ini.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-outline min-h-[42px] px-4 py-2 text-xs"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Daftar
              </button>
            </div>

            <form onSubmit={handleSaveRecipe} className="mt-6 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink">Judul Resep *</label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) => setEditing((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Contoh: Soto Ayam Kuah Bening Praktis"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm focus:border-mamuri focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Kategori Menu</label>
                  <select
                    value={editing.category}
                    onChange={(e) => setEditing((p) => ({ ...p, category: e.target.value }))}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm focus:border-mamuri focus:outline-none"
                  >
                    {RECIPE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Produk Mamuri yang Dipakai</label>
                  <select
                    value={editing.productName}
                    onChange={(e) => handleProductChange(e.target.value)}
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm focus:border-mamuri focus:outline-none"
                  >
                    {PRODUCT_OPTIONS.map((prod) => (
                      <option key={prod.name} value={prod.name}>
                        {prod.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Waktu Memasak</label>
                  <input
                    type="text"
                    value={editing.time}
                    onChange={(e) => setEditing((p) => ({ ...p, time: e.target.value }))}
                    placeholder="Contoh: 15 Menit"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm focus:border-mamuri focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Porsi Sajian</label>
                  <input
                    type="text"
                    value={editing.servings}
                    onChange={(e) => setEditing((p) => ({ ...p, servings: e.target.value }))}
                    placeholder="Contoh: 3–4 Porsi"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm focus:border-mamuri focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink">Ringkasan Singkat *</label>
                  <textarea
                    rows={2}
                    required
                    value={editing.summary}
                    onChange={(e) => setEditing((p) => ({ ...p, summary: e.target.value }))}
                    placeholder="Deskripsi singkat 1 kalimat yang menggugah selera..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-neutral-200 p-3.5 text-sm focus:border-mamuri focus:outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload or URL */}
              <div className="rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] p-4 sm:p-5">
                <label className="block text-xs font-semibold text-ink">Foto Masakan</label>
                <div className="mt-3 grid items-center gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <SmartImage
                      src={editing.image}
                      alt={editing.title || 'Preview foto resep'}
                      className="aspect-[16/10] w-full rounded-xl border border-neutral-200"
                    />
                  </div>
                  <div className="space-y-3 sm:col-span-8">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={uploadingImg}
                        onClick={() => photoInputRef.current?.click()}
                        className="btn-outline min-h-[42px] px-4 py-2 text-xs"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        {uploadingImg ? 'Memproses foto...' : 'Unggah Foto dari HP / Laptop'}
                      </button>
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>
                    <input
                      type="url"
                      value={editing.image.startsWith('data:') ? '' : editing.image}
                      onChange={(e) => setEditing((p) => ({ ...p, image: e.target.value }))}
                      placeholder="Atau tempel link URL foto masakan (https://...)"
                      className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs focus:border-mamuri focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Ingredients List */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-ink">Daftar Bahan-Bahan *</label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing((p) => ({ ...p, ingredients: [...p.ingredients, ''] }))
                    }
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-mamuri-tint px-3.5 py-1.5 text-xs font-semibold text-mamuri hover:bg-red-100"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Bahan
                  </button>
                </div>
                <div className="mt-3 space-y-2.5">
                  {editing.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={ing}
                        onChange={(e) =>
                          setEditing((p) => {
                            const next = [...p.ingredients]
                            next[idx] = e.target.value
                            return { ...p, ingredients: next }
                          })
                        }
                        placeholder={`Bahan ${idx + 1}, misal: 1 sdm Bumbu Ajaib Mamuri`}
                        className="min-h-[44px] flex-1 rounded-xl border border-neutral-200 px-3.5 py-2 text-sm focus:border-mamuri focus:outline-none"
                      />
                      {editing.ingredients.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditing((p) => ({
                              ...p,
                              ingredients: p.ingredients.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Hapus bahan"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 text-ink-soft hover:border-red-200 hover:text-mamuri"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Steps List */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-ink">Langkah Memasak *</label>
                  <button
                    type="button"
                    onClick={() => setEditing((p) => ({ ...p, steps: [...p.steps, ''] }))}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-mamuri-tint px-3.5 py-1.5 text-xs font-semibold text-mamuri hover:bg-red-100"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Langkah
                  </button>
                </div>
                <div className="mt-3 space-y-2.5">
                  {editing.steps.map((st, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="mt-2.5 w-6 shrink-0 text-center text-xs font-bold text-mamuri">
                        0{idx + 1}
                      </span>
                      <textarea
                        rows={2}
                        value={st}
                        onChange={(e) =>
                          setEditing((p) => {
                            const next = [...p.steps]
                            next[idx] = e.target.value
                            return { ...p, steps: next }
                          })
                        }
                        placeholder={`Tulis langkah memasak ke-${idx + 1}...`}
                        className="flex-1 resize-none rounded-xl border border-neutral-200 p-3 text-sm focus:border-mamuri focus:outline-none"
                      />
                      {editing.steps.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditing((p) => ({
                              ...p,
                              steps: p.steps.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Hapus langkah"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 text-ink-soft hover:border-red-200 hover:text-mamuri"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="btn-outline min-h-[46px] px-6 py-2.5 text-sm"
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary min-h-[46px] px-8 py-2.5 text-sm">
                  Simpan Resep
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* LIST VIEW */
          <>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold tracking-[-0.02em] text-ink">
                  Kelola Menu Resep Dapur
                </h1>
                <p className="mt-0.5 text-sm text-ink-soft">
                  Tambah, ubah, atur urutan, atau hapus resep masakan Mamuri.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="btn-outline min-h-[44px] px-4 py-2 text-xs"
                >
                  <Download className="h-4 w-4" />
                  Ekspor JSON
                </button>
                <button
                  type="button"
                  onClick={startNewRecipe}
                  className="btn-primary min-h-[44px] px-5 py-2.5 text-sm"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Resep Baru
                </button>
              </div>
            </div>

            {/* Search & Category Filter */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari judul resep atau produk..."
                  className="min-h-[44px] w-full rounded-full border border-neutral-200 bg-white py-2 pr-4 pl-10 text-sm focus:border-mamuri focus:outline-none"
                />
              </div>

              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {['Semua', ...RECIPE_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilterCat(cat)}
                    className={`min-h-[40px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      filterCat === cat
                        ? 'border-mamuri bg-mamuri text-white'
                        : 'border-neutral-200 bg-white text-ink-soft hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipe Management Cards */}
            <div className="mt-6 space-y-3.5">
              {filteredRecipes.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-neutral-300 bg-white py-12 text-center">
                  <p className="text-sm font-semibold text-ink">Belum ada resep yang cocok.</p>
                  <button
                    type="button"
                    onClick={startNewRecipe}
                    className="btn-primary mt-4 py-2.5 text-xs"
                  >
                    <Plus className="h-4 w-4" /> Tambah Resep Pertama
                  </button>
                </div>
              ) : (
                filteredRecipes.map((recipe) => {
                  const realIndex = recipes.findIndex((r) => r.id === recipe.id)
                  const confirmingDelete = deleteConfirmId === recipe.id
                  return (
                    <div
                      key={recipe.id}
                      className="flex flex-col gap-4 rounded-2xl border border-neutral-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <SmartImage
                          src={recipe.image}
                          alt={recipe.title}
                          className="h-20 w-24 shrink-0 rounded-xl sm:h-20 sm:w-28"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-mamuri">
                            {recipe.category} · {recipe.productName}
                          </p>
                          <h3 className="mt-0.5 text-base font-bold text-ink">{recipe.title}</h3>
                          <p className="mt-1 line-clamp-1 text-xs text-ink-soft">
                            {recipe.time} · {recipe.servings} · {recipe.ingredients.length} bahan ·{' '}
                            {recipe.steps.length} langkah
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                        {confirmingDelete ? (
                          <>
                            <span className="text-xs font-semibold text-mamuri">Yakin hapus?</span>
                            <button
                              type="button"
                              onClick={() => handleDeleteRecipe(recipe.id)}
                              className="min-h-[40px] rounded-full bg-mamuri px-4 py-1.5 text-xs font-semibold text-white"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(null)}
                              className="min-h-[40px] rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs font-semibold text-ink-soft"
                            >
                              Batal
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={realIndex <= 0}
                              onClick={() => handleMoveRecipe(realIndex, -1)}
                              aria-label="Geser ke atas"
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-ink-soft hover:border-mamuri hover:text-mamuri disabled:opacity-30"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={realIndex >= recipes.length - 1}
                              onClick={() => handleMoveRecipe(realIndex, 1)}
                              aria-label="Geser ke bawah"
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-ink-soft hover:border-mamuri hover:text-mamuri disabled:opacity-30"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => startEditRecipe(recipe)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-ink hover:border-mamuri hover:text-mamuri"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(recipe.id)}
                              aria-label={`Hapus ${recipe.title}`}
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-ink-soft hover:border-red-200 hover:bg-red-50 hover:text-mamuri"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
