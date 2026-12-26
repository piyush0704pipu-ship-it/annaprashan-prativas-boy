import { motion, useReducedMotion } from 'framer-motion'
import { AlpanaCorner, AlpanaHalo, LotusCrest, ShankhaMotif } from './AlpanaMotifs'
import './AyushNameReveal.css'

const PETALS = [
  { id: 1, left: '8%', size: 9, variant: 'peach', delay: 0.2, duration: 9.5, drift: 28 },
  { id: 2, left: '19%', size: 7, variant: 'gold', delay: 1.4, duration: 11.2, drift: -22 },
  { id: 3, left: '34%', size: 8, variant: 'vermilion', delay: 3.1, duration: 10.4, drift: 32 },
  { id: 4, left: '66%', size: 7, variant: 'gold', delay: 0.8, duration: 12, drift: -26 },
  { id: 5, left: '81%', size: 10, variant: 'peach', delay: 2.2, duration: 9.8, drift: -30 },
  { id: 6, left: '91%', size: 8, variant: 'vermilion', delay: 4, duration: 10.8, drift: 20 },
  { id: 7, left: '14%', size: 6, variant: 'gold', delay: 5.2, duration: 11.6, drift: 24 },
  { id: 8, left: '74%', size: 8, variant: 'peach', delay: 4.7, duration: 10.2, drift: -18 },
]

const LUXURY_EASE = [0.22, 1, 0.36, 1]
/* Graceful silk deceleration with a calm finishing settle — no bounce */
const CALLIGRAPHY_EASE = [0.16, 1, 0.3, 1]

const WORD_HIDDEN = {
  opacity: 0,
  y: '34%',
  clipPath: 'inset(-24% -18% 104% -18%)',
}

const WORD_VISIBLE = {
  opacity: 1,
  y: '0%',
  clipPath: 'inset(-24% -18% -34% -18%)',
}

const WORD_REDUCED_HIDDEN = { opacity: 0 }
const WORD_REDUCED_VISIBLE = { opacity: 1 }

/**
 * Stage 2 — Ayush Name Reveal.
 * Ceremonial cream & antique-gold frame smoothly revealing
 * the editable Bengali title: "আয়ুষের শুভ অন্নপ্রাশন".
 */
export function AyushNameReveal({ onReplay }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      className="reveal-stage"
      aria-label="আয়ুষের শুভ অন্নপ্রাশন"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.38 } }}
      transition={{ duration: 0.65, ease: LUXURY_EASE }}
    >
      {/* Subtle drifting gold and floral petals */}
      {!shouldReduceMotion && (
        <div className="reveal-particles" aria-hidden="true">
          {PETALS.map((petal) => (
            <motion.span
              key={petal.id}
              className={`reveal-petal reveal-petal--${petal.variant}`}
              style={{
                left: petal.left,
                width: `${petal.size}px`,
                height: `${Math.round(petal.size * 1.45)}px`,
              }}
              initial={{ y: -24, x: 0, rotate: 0, opacity: 0 }}
              animate={{
                y: '108vh',
                x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.3],
                rotate: [0, 140, 260, 360],
                opacity: [0, 0.62, 0.54, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* Heirloom Title Card */}
      <motion.div
        className="reveal-card"
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 16 }
        }
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.78, ease: LUXURY_EASE }}
      >
        <span className="reveal-card__border-outer" aria-hidden="true" />
        <span className="reveal-card__border-inner" aria-hidden="true" />

        {/* Single soft golden light sweep across the card on entrance */}
        {!shouldReduceMotion && (
          <motion.span
            className="reveal-card__sheen"
            initial={{ x: '-115%' }}
            animate={{ x: '115%' }}
            transition={{ duration: 1.55, delay: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
            aria-hidden="true"
          />
        )}

        {/* Traditional Alpana Corner Brackets */}
        <AlpanaCorner position="tl" className="reveal-card__corner reveal-card__corner--tl" />
        <AlpanaCorner position="tr" className="reveal-card__corner reveal-card__corner--tr" />
        <AlpanaCorner position="bl" className="reveal-card__corner reveal-card__corner--bl" />
        <AlpanaCorner position="br" className="reveal-card__corner reveal-card__corner--br" />

        {/* Soft radial aura and circular Alpana mandala perfectly centered behind the title */}
        <div className="reveal-bg-center" aria-hidden="true">
          <motion.span
            className="reveal-aura"
            initial={{ scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: LUXURY_EASE }}
          />
          <motion.span
            className="reveal-halo-wrap"
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.26 }}
            transition={{ duration: 1.25, delay: 0.25, ease: LUXURY_EASE }}
          >
            <AlpanaHalo className="reveal-halo" />
          </motion.span>
        </div>

        <div className="reveal-content">
          {/* Top Lotus & Subtle Shankha Pair */}
          <motion.div
            className="reveal-crest"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.22, ease: LUXURY_EASE }}
          >
            <ShankhaMotif
              className="reveal-crest__shankha"
              strokeColor="#b6872d"
              fillColor="rgba(255, 250, 240, 0.7)"
            />
            <LotusCrest
              variant="divider"
              className="reveal-crest__lotus"
              primaryColor="#c79a3b"
              accentColor="#b4261c"
              fillColor="#fffaf0"
            />
            <ShankhaMotif
              flipped
              className="reveal-crest__shankha"
              strokeColor="#b6872d"
              fillColor="rgba(255, 250, 240, 0.7)"
            />
          </motion.div>

          {/* Editable Bengali Calligraphic Title — intact words preserve conjunct shaping */}
          <motion.h1
            className="reveal-title"
            lang="bn"
            initial={shouldReduceMotion ? { opacity: 1 } : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.45, delay: 0.32, ease: CALLIGRAPHY_EASE }}
          >
            <span className="reveal-title__lead">
              <span className="reveal-mask">
                <motion.span
                  className="reveal-title__word"
                  initial={shouldReduceMotion ? WORD_REDUCED_HIDDEN : WORD_HIDDEN}
                  animate={shouldReduceMotion ? WORD_REDUCED_VISIBLE : WORD_VISIBLE}
                  transition={{ duration: 1.05, delay: 0.34, ease: CALLIGRAPHY_EASE }}
                >
                 অনুভব-এর
                </motion.span>
              </span>{' '}
              <span className="reveal-mask">
                <motion.span
                  className="reveal-title__word"
                  initial={shouldReduceMotion ? WORD_REDUCED_HIDDEN : WORD_HIDDEN}
                  animate={shouldReduceMotion ? WORD_REDUCED_VISIBLE : WORD_VISIBLE}
                  transition={{ duration: 1.02, delay: 0.54, ease: CALLIGRAPHY_EASE }}
                >
                  শুভ
                </motion.span>
              </span>
            </span>{' '}

            <span className="reveal-title__hero-row">
              <span className="reveal-title__hero-anchor">
                <span className="reveal-mask">
                  <motion.span
                    className="reveal-title__hero"
                    initial={shouldReduceMotion ? WORD_REDUCED_HIDDEN : WORD_HIDDEN}
                    animate={shouldReduceMotion ? WORD_REDUCED_VISIBLE : WORD_VISIBLE}
                    transition={{ duration: 1.18, delay: 0.74, ease: CALLIGRAPHY_EASE }}
                  >
                    অন্নপ্রাশন
                  </motion.span>
                </span>

                {/* Tapered left calligraphic swirl sweeping outward from "অ" */}
                <motion.svg
                  className="calligraphy-swash calligraphy-swash--left"
                  viewBox="0 0 64 56"
                  fill="none"
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, clipPath: 'inset(-25% -10% -25% 100%)' }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 0.96 }
                      : { opacity: 0.96, clipPath: 'inset(-25% -10% -25% -15%)' }
                  }
                  transition={{ duration: 0.92, delay: 1.04, ease: CALLIGRAPHY_EASE }}
                >
                  <path
                    d="M61 10.5C50 4.5 29 5.5 16.5 17C6.5 26 7.5 41.5 19.5 47.2C29.5 52 40.5 46.8 41.2 37.8C41.8 30.2 34.5 25.2 27.6 27.6C23.4 29 21.6 33.4 24.4 36C26 34 28 32.8 30.4 33C34.2 33.2 35.8 37.8 33.2 40.8C29.8 44.6 22.8 44.2 18.2 39.2C12.2 32.6 13.8 22.2 21.8 16.2C32 8.6 47.5 9.2 59.8 14.8C61.8 15.6 62.8 11.5 61 10.5Z"
                    fill="#9b160f"
                  />
                </motion.svg>

                {/* Tapered right calligraphic matra wave sweeping outward from "ন" */}
                <motion.svg
                  className="calligraphy-swash calligraphy-swash--right"
                  viewBox="0 0 76 28"
                  fill="none"
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, clipPath: 'inset(-25% 100% -25% -10%)' }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 0.96 }
                      : { opacity: 0.96, clipPath: 'inset(-25% -15% -25% -10%)' }
                  }
                  transition={{ duration: 0.88, delay: 1.12, ease: CALLIGRAPHY_EASE }}
                >
                  <path
                    d="M0 10.2C13 9.4 27 7 42 8.4C53.5 9.5 63.5 6.8 73.2 2.4C74.2 2 74.6 3.1 73.8 3.9C65.4 11.2 54.4 14.2 42.4 13.4C27.2 12.4 13.8 14.6 0 15.6V10.2Z"
                    fill="#9b160f"
                  />
                </motion.svg>
              </span>
            </span>
          </motion.h1>

          {/* Bottom antique-gold & vermilion flourish */}
          <motion.div
            className="reveal-bottom-ornament"
            initial={{ opacity: 0, scaleX: 0.55 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.85, delay: 1.24, ease: LUXURY_EASE }}
            aria-hidden="true"
          >
            <span className="reveal-bottom-ornament__line" />
            <span className="reveal-bottom-ornament__leaf" />
            <span className="reveal-bottom-ornament__bindu" />
            <span className="reveal-bottom-ornament__leaf" />
            <span className="reveal-bottom-ornament__line reveal-bottom-ornament__line--right" />
          </motion.div>
        </div>
      </motion.div>

      {/* Discreet replay envelope button positioned cleanly below the card */}
      {onReplay && (
        <motion.button
          type="button"
          className="reveal-replay"
          onClick={onReplay}
          aria-label="খাম আবার খুলুন"
          title="খাম আবার খুলুন"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.82, y: 0 }}
          whileHover={{ opacity: 1, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.45, delay: 0.98 }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </motion.button>
      )}
    </motion.section>
  )
}
