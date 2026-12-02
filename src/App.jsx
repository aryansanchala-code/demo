import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Head from './components/Head'
import Home from './components/Home'
import Footer from './components/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import Cursor from './components/ui/Cursor'
import BackToTop from './components/ui/BackToTop'

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = showPreloader ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [showPreloader])

  const handleReveal = useCallback(() => setIntroDone(true), [])
  const handleFinish = useCallback(() => setShowPreloader(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {showPreloader && <Preloader onReveal={handleReveal} onFinish={handleFinish} />}

        <ScrollProgress />
        <Cursor />
        <Head />

        <main id="main">
          <Home introDone={introDone} />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
