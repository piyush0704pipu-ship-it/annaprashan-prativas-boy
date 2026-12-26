import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { LotusCrest, ShankhaMotif } from './AlpanaMotifs'
import './BengaliEnvelope.css'

const OPEN_DURATION_MS = 1850
const FLAP_Z_SWAP_MS = 560

/**
 * Stage 1 — Traditional Bengali Annaprashan Envelope.
 * Vermilion silk-paper envelope with antique-gold alpana filigree,
 * subtle shankha motifs, embossed lotus seal, realistic 3D top flap,
 * and an emerging cream card previewing the Bengali title.
 */
export function BengaliEnvelope({ onOpenStart, onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false)
  const [flapBehindCard, setFlapBehindCard] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const zSwapTimerRef = useRef(null)
  const completeTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (zSwapTimerRef.current) clearTimeout(zSwapTimerRef.current)
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current)
    }
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    // Trigger background music synchronously inside the envelope click gesture
    if (onOpenStart) onOpenStart()
    setIsOpening(true)

    if (shouldReduceMotion) {
      completeTimerRef.current = setTimeout(() => {
        onOpenComplete()
      }, 480)
      return
    }

    zSwapTimerRef.current = setTimeout(() => {
      setFlapBehindCard(true)
    }, FLAP_Z_SWAP_MS)

    completeTimerRef.current = setTimeout(() => {
      onOpenComplete()
    }, OPEN_DURATION_MS)
  }

  return (
    <motion.section
      className="envelope-stage"
      aria-label="নিমন্ত্রণপত্রের খাম"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle top ceremonial shankha & lotus crest */}
      <motion.div
        className="envelope-header-flourish"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isOpening ? 0 : 0.88, y: isOpening ? -14 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <ShankhaMotif
          className="envelope-header-flourish__shankha"
          strokeColor="#b6872d"
          fillColor="rgba(252, 244, 230, 0.65)"
        />
        <span className="envelope-header-flourish__line" />
        <LotusCrest
          variant="divider"
          className="envelope-header-flourish__lotus"
          primaryColor="#c79a3b"
          accentColor="#b4261c"
          fillColor="#fcf4e6"
        />
        <span className="envelope-header-flourish__line" />
        <ShankhaMotif
          flipped
          className="envelope-header-flourish__shankha"
          strokeColor="#b6872d"
          fillColor="rgba(252, 244, 230, 0.65)"
        />
      </motion.div>

      <motion.div
        className="envelope-wrapper"
        animate={
          isOpening && !shouldReduceMotion
            ? { y: 46 }
            : { y: 0 }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.button
          type="button"
          className={`envelope-scene ${isOpening ? 'envelope-scene--opening' : ''}`}
          onClick={handleOpen}
          aria-label="চিঠি খুলুন"
          disabled={isOpening}
          initial={{ scale: 0.95, y: 18, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          whileHover={!isOpening && !shouldReduceMotion ? { y: -4 } : undefined}
          whileTap={!isOpening && !shouldReduceMotion ? { scale: 0.985 } : undefined}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Soft floor shadow */}
          <motion.span
            className="envelope-shadow"
            animate={
              isOpening
                ? { opacity: 0.55, scaleX: 1.06 }
                : { opacity: 1, scaleX: 1 }
            }
            transition={{ duration: 0.85 }}
            aria-hidden="true"
          />

          <span className="envelope-body" aria-hidden="true">
            {/* Layer 0: Deep maroon-vermilion inner envelope back with gold alpana diamond trellis */}
            <span className="envelope-back">
              <svg
                className="envelope-back__pattern"
                viewBox="0 0 430 280"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="alpana-trellis"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M18 2L34 18L18 34L2 18Z"
                      fill="none"
                      stroke="#e7c97c"
                      strokeWidth="0.7"
                    />
                    <circle cx="18" cy="18" r="2.2" fill="#e7c97c" opacity="0.65" />
                    <circle cx="18" cy="2" r="1" fill="#f3e0ab" />
                    <circle cx="2" cy="18" r="1" fill="#f3e0ab" />
                  </pattern>
                </defs>
                <rect width="430" height="280" fill="url(#alpana-trellis)" />
              </svg>
              <span className="envelope-back__rim" />
            </span>

            {/* Soft golden warmth emerging when the flap opens */}
            <motion.span
              className="envelope-glow"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={
                isOpening
                  ? { opacity: 0.9, scale: 1.25 }
                  : { opacity: 0, scale: 0.7 }
              }
              transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
            />

            {/* Layer 2: Cream parchment invitation card rising out of the pocket */}
            <motion.span
              className="envelope-letter"
              initial={{ y: '0%' }}
              animate={
                isOpening && !shouldReduceMotion
                  ? { y: '-48%' }
                  : { y: '0%' }
              }
              transition={{
                duration: 0.92,
                delay: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="envelope-letter__inner-frame" />
              <LotusCrest
                variant="divider"
                className="envelope-letter__lotus"
                primaryColor="#c79a3b"
                accentColor="#b4261c"
                fillColor="#fffaf0"
              />
              <span className="envelope-letter__title" lang="bn">
               অনুভব শুভ অন্নপ্রাশন
              </span>
              <span className="envelope-letter__subline" />
            </motion.span>

            {/* Layer 3: Folded front pocket (left, right, and bottom flaps with gold foil trim & shankha/alpana detail) */}
            <span className="envelope-pocket">
              <svg
                className="envelope-pocket__svg"
                viewBox="0 0 430 280"
                fill="none"
              >
                <defs>
                  <linearGradient id="pocket-left" x1="0" y1="0" x2="220" y2="180" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9f1f18" />
                    <stop offset="100%" stopColor="#b92a20" />
                  </linearGradient>
                  <linearGradient id="pocket-right" x1="430" y1="0" x2="210" y2="180" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#961c16" />
                    <stop offset="100%" stopColor="#b4261c" />
                  </linearGradient>
                  <linearGradient id="pocket-bottom" x1="215" y1="138" x2="215" y2="280" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#c73226" />
                    <stop offset="52%" stopColor="#b3241b" />
                    <stop offset="100%" stopColor="#941b15" />
                  </linearGradient>
                  <linearGradient id="gold-foil" x1="0" y1="0" x2="430" y2="280" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f3dfa6" />
                    <stop offset="50%" stopColor="#c79a3b" />
                    <stop offset="100%" stopColor="#e8c87a" />
                  </linearGradient>
                  <filter id="bottom-flap-shadow" x="-10%" y="-15%" width="120%" height="130%">
                    <feDropShadow dx="0" dy="-4" stdDeviation="6" floodColor="#550b09" floodOpacity="0.34" />
                  </filter>
                </defs>

                {/* Left triangular fold */}
                <polygon points="0,0 218,148 0,280" fill="url(#pocket-left)" />
                {/* Right triangular fold */}
                <polygon points="430,0 212,148 430,280" fill="url(#pocket-right)" />

                {/* Subtle diagonal gold foil inner fold seams */}
                <line x1="0" y1="0" x2="215" y2="146" stroke="url(#gold-foil)" strokeWidth="1" opacity="0.4" />
                <line x1="430" y1="0" x2="215" y2="146" stroke="url(#gold-foil)" strokeWidth="1" opacity="0.4" />

                {/* Bottom fold with soft upward shadow */}
                <path
                  d="M0 280L203 142Q215 134 227 142L430 280Z"
                  fill="url(#pocket-bottom)"
                  filter="url(#bottom-flap-shadow)"
                />

                {/* Double antique-gold edge trim along bottom flap seam */}
                <path
                  d="M0 280L203 142Q215 134 227 142L430 280"
                  stroke="url(#gold-foil)"
                  strokeWidth="1.4"
                  opacity="0.78"
                />
                <path
                  d="M22 273L206 151Q215 145 224 151L408 273"
                  stroke="#f2dfa8"
                  strokeWidth="0.75"
                  strokeDasharray="3 5"
                  opacity="0.52"
                />

                {/* Delicate bottom alpana border along envelope base */}
                <line x1="28" y1="262" x2="402" y2="262" stroke="#e7c97c" strokeWidth="0.9" opacity="0.48" />
                <line x1="42" y1="257" x2="388" y2="257" stroke="#f3e0ab" strokeWidth="0.55" opacity="0.32" />

                {/* Subtle central bottom alpana lotus arc */}
                <g transform="translate(215 246)" opacity="0.52">
                  <path
                    d="M-38 14C-24 2 -12 -2 0 10C12 -2 24 2 38 14"
                    stroke="#e7c97c"
                    strokeWidth="1"
                    fill="none"
                  />
                  <path
                    d="M0 8C-6 0 -5 -9 0 -14C5 -9 6 0 0 8Z"
                    fill="#e7c97c"
                    fillOpacity="0.28"
                    stroke="#f3e0ab"
                    strokeWidth="0.85"
                  />
                  <circle cx="-18" cy="6" r="1.4" fill="#f3e0ab" />
                  <circle cx="18" cy="6" r="1.4" fill="#f3e0ab" />
                  <circle cx="0" cy="-20" r="1.6" fill="#f3e0ab" opacity="0.8" />
                </g>

                {/* Subtle embossed shankha motifs in left & right lower corners */}
                <g transform="translate(22 219) scale(0.76)" opacity="0.42">
                  <path
                    d="M6 21C11 11 22 6 34 8C42 9.4 48 13.5 52 17C54.6 19.3 58 20.5 60 21C57.5 22.8 54 25.5 49 27.6C41.5 30.8 31 31.8 21.5 29.4C14 27.6 9.2 24.4 6 21Z"
                    stroke="#f3e0ab"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M15 24.2C21.5 20.6 29.8 20.2 38.2 22.8C33.8 26.2 26.5 27.5 19.5 26.2"
                    stroke="#f3e0ab"
                    strokeWidth="0.95"
                  />
                  <path d="M36 9.5C33 13 33.2 17.4 36.2 20.2" stroke="#f3e0ab" strokeWidth="0.95" />
                  <path d="M43.5 12.2C41.2 15 41.4 18.2 44 20.4" stroke="#f3e0ab" strokeWidth="0.9" />
                </g>
                <g transform="translate(408 219) scale(-0.76 0.76)" opacity="0.42">
                  <path
                    d="M6 21C11 11 22 6 34 8C42 9.4 48 13.5 52 17C54.6 19.3 58 20.5 60 21C57.5 22.8 54 25.5 49 27.6C41.5 30.8 31 31.8 21.5 29.4C14 27.6 9.2 24.4 6 21Z"
                    stroke="#f3e0ab"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M15 24.2C21.5 20.6 29.8 20.2 38.2 22.8C33.8 26.2 26.5 27.5 19.5 26.2"
                    stroke="#f3e0ab"
                    strokeWidth="0.95"
                  />
                  <path d="M36 9.5C33 13 33.2 17.4 36.2 20.2" stroke="#f3e0ab" strokeWidth="0.95" />
                  <path d="M43.5 12.2C41.2 15 41.4 18.2 44 20.4" stroke="#f3e0ab" strokeWidth="0.9" />
                </g>

                {/* Outer hairline gold frame */}
                <rect
                  x="0.75"
                  y="0.75"
                  width="428.5"
                  height="278.5"
                  rx="7.5"
                  stroke="url(#gold-foil)"
                  strokeWidth="1.25"
                  opacity="0.58"
                />
              </svg>
            </span>

            {/* Layer 4 (closes over pocket) -> Layer 1 (folds behind emerging card): 3D Top Flap */}
            <motion.span
              className={`envelope-flap ${flapBehindCard ? 'envelope-flap--behind' : ''}`}
              initial={{ rotateX: 0 }}
              animate={
                isOpening && !shouldReduceMotion
                  ? { rotateX: 180 }
                  : { rotateX: 0 }
              }
              transition={{
                duration: 0.88,
                delay: 0.2,
                ease: [0.42, 0, 0.2, 1],
              }}
            >
              {/* Outer vermilion silk face */}
              <span className="envelope-flap__face envelope-flap__face--front">
                <svg
                  className="envelope-flap__svg"
                  viewBox="0 0 430 172"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="top-flap-outer" x1="215" y1="0" x2="215" y2="172" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ca3628" />
                      <stop offset="56%" stopColor="#b02219" />
                      <stop offset="100%" stopColor="#8f1914" />
                    </linearGradient>
                    <linearGradient id="flap-gold-stroke" x1="0" y1="0" x2="430" y2="172" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f2dfa8" />
                      <stop offset="50%" stopColor="#c79a3b" />
                      <stop offset="100%" stopColor="#f2dfa8" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M0 4C0 1.8 1.8 0 4 0H426C428.2 0 430 1.8 430 4V4L231 160Q215 172 199 160L0 4Z"
                    fill="url(#top-flap-outer)"
                  />

                  {/* Subtle top silk edge highlight */}
                  <line x1="12" y1="1.5" x2="418" y2="1.5" stroke="#f5d5b0" strokeWidth="1" opacity="0.45" />

                  {/* Outer & inner gold foil V-borders */}
                  <path
                    d="M2 5L200 159Q215 170 230 159L428 5"
                    stroke="url(#flap-gold-stroke)"
                    strokeWidth="1.6"
                    opacity="0.88"
                  />
                  <path
                    d="M24 8L204 146Q215 154 226 146L406 8"
                    stroke="#f3e0ab"
                    strokeWidth="0.8"
                    strokeDasharray="2.5 5"
                    opacity="0.58"
                  />

                  {/* Traditional alpana floral corners on upper flap */}
                  <g transform="translate(36 22)" opacity="0.58">
                    <circle cx="0" cy="0" r="2.2" fill="#f3e0ab" />
                    <path d="M8 -2C14 2 18 8 20 14" stroke="#e7c97c" strokeWidth="0.9" strokeLinecap="round" />
                    <path d="M12 -4C22 -3 30 0 36 4" stroke="#e7c97c" strokeWidth="0.9" strokeLinecap="round" />
                  </g>
                  <g transform="translate(394 22) scale(-1 1)" opacity="0.58">
                    <circle cx="0" cy="0" r="2.2" fill="#f3e0ab" />
                    <path d="M8 -2C14 2 18 8 20 14" stroke="#e7c97c" strokeWidth="0.9" strokeLinecap="round" />
                    <path d="M12 -4C22 -3 30 0 36 4" stroke="#e7c97c" strokeWidth="0.9" strokeLinecap="round" />
                  </g>

                  {/* Delicate top-center alpana arch framing the seal */}
                  <path
                    d="M142 18C166 42 190 54 215 54C240 54 264 42 288 18"
                    stroke="#e7c97c"
                    strokeWidth="0.9"
                    opacity="0.46"
                  />
                  <circle cx="215" cy="54" r="2" fill="#f3e0ab" opacity="0.65" />
                  <circle cx="176" cy="40" r="1.3" fill="#f3e0ab" opacity="0.5" />
                  <circle cx="254" cy="40" r="1.3" fill="#f3e0ab" opacity="0.5" />
                </svg>
              </span>

              {/* Inner warm cream-peach silk lining revealed when opened */}
              <span className="envelope-flap__face envelope-flap__face--back">
                <svg
                  className="envelope-flap__svg"
                  viewBox="0 0 430 172"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="top-flap-inner" x1="215" y1="0" x2="215" y2="172" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ecd0ae" />
                      <stop offset="50%" stopColor="#f8e8cf" />
                      <stop offset="100%" stopColor="#fff7e8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 172L199 12Q215 0 231 12L430 172Z"
                    fill="url(#top-flap-inner)"
                  />
                  <path
                    d="M8 166L202 16Q215 6 228 16L422 166"
                    stroke="#c79a3b"
                    strokeWidth="1.2"
                    opacity="0.62"
                  />
                  {/* Faint upright inner lotus watermark inside the open peak */}
                  <g transform="translate(215 68)" opacity="0.34">
                    <path
                      d="M0 -24C9 -12 9 4 0 16C-9 4 -9 -12 0 -24Z"
                      stroke="#b4261c"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0 14C-16 7 -23 -5 -21 -18C-10 -12 -3 -1 0 14Z"
                      stroke="#c79a3b"
                      strokeWidth="1.1"
                    />
                    <path
                      d="M0 14C16 7 23 -5 21 -18C10 -12 3 -1 0 14Z"
                      stroke="#c79a3b"
                      strokeWidth="1.1"
                    />
                  </g>
                </svg>
              </span>
            </motion.span>

            {/* Layer 5: Central antique-gold lotus wax seal */}
            <motion.span
              className="envelope-seal"
              animate={
                isOpening
                  ? { scale: 1.12, opacity: 0, y: -10 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <LotusCrest
                variant="seal"
                className="envelope-seal__inner"
                primaryColor="#fff3c9"
                accentColor="#9e1f18"
                fillColor="#fcf4e6"
              />
            </motion.span>
          </span>
        </motion.button>

        {/* Stage 1 CTA text: editable Bengali HTML/JSX */}
        <motion.div
          className="envelope-cta-wrap"
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: isOpening ? 0 : 1,
            y: isOpening ? 16 : 0,
          }}
          transition={{ duration: 0.55, delay: isOpening ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            type="button"
            className="envelope-cta"
            onClick={handleOpen}
            disabled={isOpening}
            whileHover={!isOpening && !shouldReduceMotion ? { y: -2 } : undefined}
            whileTap={!isOpening && !shouldReduceMotion ? { scale: 0.96 } : undefined}
          >
            <span className="envelope-cta__dot" aria-hidden="true" />
            <span className="envelope-cta__text" lang="bn">
              চিঠি খুলুন
            </span>
            <span className="envelope-cta__dot" aria-hidden="true" />
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}
