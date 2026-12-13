import DEFAULT_RECIPES from '../data/recipes.json'

const RECIPES_STORAGE_KEY = 'mamuri_cms_recipes_v1'
const AUTH_SESSION_KEY = 'mamuri_cms_session_v1'
const CUSTOM_HASH_KEY = 'mamuri_cms_pass_hash_v1'

export const ADMIN_ROUTE_ID = 'kelola-mamuri'
export const ADMIN_USERNAME = 'admin-mamuri'

// SHA-256 hash of default passcode
const DEFAULT_PASS_HASH =
  'e395286fec84eefeb39f771f749cdbdd9cb9d3d19f51013b8ec8a2d59968386f'

export const RECIPE_CATEGORIES = ['Sarapan', 'Makan Siang', 'Makan Malam', 'Lauk & Camilan']

export const PRODUCT_OPTIONS = [
  { name: 'Bumbu Ajaib MSG', theme: 'red' },
  { name: 'Bumbu Ajaib Non-MSG', theme: 'green' },
  { name: 'Bumbu Marinasi', theme: 'warm' },
  { name: 'Tepung Crispy', theme: 'amber' },
]

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function verifyAdminCredentials(username, password) {
  if (username.trim().toLowerCase() !== ADMIN_USERNAME) return false
  const envPass = import.meta.env.PUBLIC_ADMIN_PASSCODE || import.meta.env.VITE_ADMIN_PASSCODE
  if (envPass) {
    return password === envPass
  }
  const storedHash =
    (typeof window !== 'undefined' && localStorage.getItem(CUSTOM_HASH_KEY)) || DEFAULT_PASS_HASH
  const candidateHash = await sha256Hex(password)
  return candidateHash === storedHash
}

export async function updateAdminPasscode(currentPassword, newPassword) {
  const valid = await verifyAdminCredentials(ADMIN_USERNAME, currentPassword)
  if (!valid) return { ok: false, error: 'Kata sandi saat ini tidak cocok.' }
  if (newPassword.length < 6) {
    return { ok: false, error: 'Kata sandi baru minimal 6 karakter.' }
  }
  const nextHash = await sha256Hex(newPassword)
  if (typeof window !== 'undefined') {
    localStorage.setItem(CUSTOM_HASH_KEY, nextHash)
  }
  return { ok: true }
}

export function isAdminAuthenticated() {
  if (typeof window === 'undefined') return false
  return sessionStorage.getItem(AUTH_SESSION_KEY) === 'active'
}

export function setAdminAuthenticated(active) {
  if (typeof window === 'undefined') return
  if (active) {
    sessionStorage.setItem(AUTH_SESSION_KEY, 'active')
  } else {
    sessionStorage.removeItem(AUTH_SESSION_KEY)
  }
}

export function loadRecipes() {
  if (typeof window === 'undefined') return DEFAULT_RECIPES
  try {
    const raw = localStorage.getItem(RECIPES_STORAGE_KEY)
    if (!raw) return DEFAULT_RECIPES
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // fallback to default seed recipes
  }
  return DEFAULT_RECIPES
}

export function saveRecipes(recipes) {
  if (typeof window === 'undefined') return { ok: false, error: 'Browser tidak tersedia.' }
  try {
    localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(recipes))
    return { ok: true }
  } catch {
    return {
      ok: false,
      error: 'Penyimpanan browser penuh. Gunakan gambar berukuran lebih kecil atau link URL gambar.',
    }
  }
}

export function resetDefaultRecipes() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(RECIPES_STORAGE_KEY)
  }
  return DEFAULT_RECIPES
}

export function slugifyRecipeId(title) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 40)
  return `${base || 'resep'}-${Date.now().toString(36).slice(-4)}`
}

/**
 * Compresses an uploaded photo file to a crisp ~900px JPEG Data URL for lightweight localStorage storage.
 */
export function compressImageFile(file, maxWidth = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
