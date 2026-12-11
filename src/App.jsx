import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Products, { ProductDetailModal } from './components/Products'
import Tutorial from './components/Tutorial'
import Dapur from './components/Dapur'
import Toko from './components/Toko'
import Kontak from './components/Kontak'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import AdminCms from './components/AdminCms'
import MemberArea from './components/MemberArea'
import { NAV_ITEMS, PRODUCTS, TUTORIALS } from './data'
import { ADMIN_ROUTE_ID, loadRecipes, saveRecipes } from './utils/recipeStore'

const VALID_IDS = new Set([...NAV_ITEMS.map((item) => item.id), ADMIN_ROUTE_ID])

function getInitialPage() {
  const hash = window.location.hash.replace('#', '')
  return VALID_IDS.has(hash) ? hash : 'beranda'
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage)
  const [selectedProductId, setSelectedProductId] = useState(null)
  const [activeTutorialId, setActiveTutorialId] = useState(TUTORIALS[0].id)
  const [recipes, setRecipes] = useState(loadRecipes)

  const navigate = useCallback((pageId) => {
    const target = VALID_IDS.has(pageId) ? pageId : 'beranda'
    setSelectedProductId(null)
    setActivePage(target)
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Support browser Back/Forward buttons cleanly and close open modals on route change
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      setSelectedProductId(null)
      setActivePage(VALID_IDS.has(hash) ? hash : 'beranda')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleUpdateRecipes = useCallback((nextRecipes) => {
    const result = saveRecipes(nextRecipes)
    if (result.ok) {
      setRecipes(nextRecipes)
    }
    return result
  }, [])

  const handleJumpTutorial = (tutorialId) => {
    if (tutorialId) setActiveTutorialId(tutorialId)
    navigate('tutorial')
  }

  // Dedicated hidden Admin CMS route (no public navbar/footer/chat widget)
  if (activePage === ADMIN_ROUTE_ID) {
    return (
      <AdminCms
        recipes={recipes}
        onUpdateRecipes={handleUpdateRecipes}
        onNavigate={navigate}
      />
    )
  }

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId)

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'beranda' && (
          <>
            <Hero onNavigate={navigate} onOpenProduct={setSelectedProductId} />
            <MemberArea />
          </>
        )}
        {activePage === 'tentang-kami' && <About onNavigate={navigate} />}
        {activePage === 'produk' && (
          <Products onNavigate={navigate} onOpenProduct={setSelectedProductId} />
        )}
        {activePage === 'tutorial' && (
          <Tutorial
            activeTutorialId={activeTutorialId}
            onSelectTutorial={setActiveTutorialId}
            onOpenProduct={setSelectedProductId}
            onNavigate={navigate}
          />
        )}
        {activePage === 'dapur' && <Dapur recipes={recipes} onNavigate={navigate} />}
        {activePage === 'toko' && <Toko onNavigate={navigate} />}
        {activePage === 'kontak' && <Kontak />}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProductId(null)}
          onJumpTutorial={handleJumpTutorial}
        />
      )}
    </div>
  )
}
