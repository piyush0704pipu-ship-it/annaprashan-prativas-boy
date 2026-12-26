import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { AlpanaCorner } from './components/AlpanaMotifs'
import { BengaliEnvelope } from './components/BengaliEnvelope'
import { AyushNameReveal } from './components/AyushNameReveal'
import { BabyFamilySection } from './components/BabyFamilySection'
import { BengaliPoemSection } from './components/BengaliPoemSection'
import { InvitationDetailsSection } from './components/InvitationDetailsSection'
import { CountdownSection } from './components/CountdownSection'
import { LocationSection } from './components/LocationSection'
import { BackgroundMusic } from './components/BackgroundMusic'
import { SCENE_LAYERS } from './components/sceneLayers'
import './App.css'

const BASE_URL = import.meta.env.BASE_URL

const PRELOAD_IMAGES = [
  ...Object.values(SCENE_LAYERS).map((layer) => layer.src),
  `${BASE_URL}assets/poem/poem-bg-clean.jpg`,
  `${BASE_URL}assets/poem/symbol-left.png`,
  `${BASE_URL}assets/poem/symbol-right.png`,
  `${BASE_URL}assets/poem/banana-left.png`,
  `${BASE_URL}assets/poem/banana-right.png`,
  `${BASE_URL}assets/invitation/invitation-base.jpg`,
  `${BASE_URL}assets/invitation/tassel-left-patch.png`,
  `${BASE_URL}assets/invitation/tassel-left.png`,
  `${BASE_URL}assets/invitation/tassel-right-patch.png`,
  `${BASE_URL}assets/invitation/tassel-right.png`,
]

/**
 * Traditional Bengali Annaprashan Digital Invitation:
 * 1. 'envelope' — Stage 1: Opening Bengali envelope.
 * 2. 'reveal'   — Complete scroll-flow experience:
 *                 Title reveal -> Family & baby illustration -> Bengali poem ->
 *                 Invitation details -> Live IST countdown -> Google Maps location.
 */
function App() {
  const [stage, setStage] = useState('envelope')
  const musicRef = useRef(null)

  // Warm invitation artwork into browser cache while the guest views the lightweight SVG envelope
  // so no layer ever flashes or decodes mid-animation during scrolling.
  useEffect(() => {
    const startPreload = () => {
      PRELOAD_IMAGES.forEach((src) => {
        const img = new Image()
        img.decoding = 'sync'
        img.src = src
      })
    }
    if (typeof window === 'undefined') return undefined
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(startPreload, { timeout: 1200 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = setTimeout(startPreload, 250)
    return () => clearTimeout(timer)
  }, [])

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setStage('envelope')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="app-shell__grain" aria-hidden="true" />

        <div className="app-shell__corners" aria-hidden="true">
          <AlpanaCorner position="tl" className="app-corner app-corner--tl" />
          <AlpanaCorner position="tr" className="app-corner app-corner--tr" />
          <AlpanaCorner position="bl" className="app-corner app-corner--bl" />
          <AlpanaCorner position="br" className="app-corner app-corner--br" />
        </div>

        <main className="app-stage-host">
          <AnimatePresence mode="wait">
            {stage === 'envelope' ? (
              <BengaliEnvelope
                key="stage-envelope"
                onOpenStart={() => musicRef.current?.start()}
                onOpenComplete={() => setStage('reveal')}
              />
            ) : (
              <div key="stage-invitation" className="app-scroll-flow">
                <AyushNameReveal onReplay={handleReplayEnvelope} />
                <BabyFamilySection />
                <BengaliPoemSection />
                <InvitationDetailsSection />
                <CountdownSection />
                <LocationSection />
              </div>
            )}
          </AnimatePresence>
        </main>

        {/* Persistent Ganesh devotional flute player (starts on envelope open) */}
        <BackgroundMusic ref={musicRef} />
      </div>
    </MotionConfig>
  )
}

export default App
