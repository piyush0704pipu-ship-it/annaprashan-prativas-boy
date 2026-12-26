import { useMemo, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { POEM_CONFIG } from '../data/poemData'
import './BengaliPoemSection.css'

const BASE_URL = import.meta.env.BASE_URL
const POEM_BG = `${BASE_URL}assets/poem/poem-bg-clean.jpg`
const SYMBOL_LEFT = `${BASE_URL}assets/poem/symbol-left.png`
const SYMBOL_RIGHT = `${BASE_URL}assets/poem/symbol-right.png`
const BANANA_LEFT = `${BASE_URL}assets/poem/banana-left.png`
const BANANA_RIGHT = `${BASE_URL}assets/poem/banana-right.png`

const W = 576
const H = 1024
const SILK_EASE = [0.22, 1, 0.36, 1]
const SOFT_EASE = [0.33, 1, 0.68, 1]

function pctBox(x, y, w, h) {
  return {
    left: `${(x / W) * 100}%`,
    top: `${(y / H) * 100}%`,
    width: `${(w / W) * 100}%`,
    height: `${(h / H) * 100}%`,
  }
}

/** 6 hanging marigold & brass bell slices spanning y=0%..20.5% with overlap (ZERO L-shaped arch holes!) */
const GARLAND_BELLS = [
  { id: 'l1', clip: 'inset(0% 91.3% 79.4% 0%)', origin: '4.2% 0%', delay: 0.70, sway: -2.0, glint: { left: '1.8%', top: '16.5%' } },
  { id: 'l2', clip: 'inset(0% 83.8% 79.4% 8.4%)', origin: '12.2% 0%', delay: 0.84, sway: 1.8, glint: { left: '9.4%', top: '12.1%' } },
  { id: 'l3', clip: 'inset(0% 74.6% 79.4% 15.9%)', origin: '20.6% 0%', delay: 0.98, sway: -1.6, glint: { left: '17.8%', top: '8.7%' } },
  { id: 'r3', clip: 'inset(0% 15.9% 79.4% 74.6%)', origin: '79.4% 0%', delay: 0.98, sway: 1.6, glint: { left: '76.6%', top: '8.7%' } },
  { id: 'r2', clip: 'inset(0% 8.4% 79.4% 83.8%)', origin: '87.8% 0%', delay: 0.84, sway: -1.8, glint: { left: '84.9%', top: '12.1%' } },
  { id: 'r1', clip: 'inset(0% 0% 79.4% 91.3%)', origin: '95.8% 0%', delay: 0.70, sway: 2.0, glint: { left: '92.4%', top: '16.5%' } },
]

/**
 * Step 8 — Premium Animated Bengali Annaprashan Poetry Section.
 *
 * Preserves the original ornate golden arch, Lord Ganesha, garlands, bells,
 * red Bengali Mangal symbols, banana leaves, painted fans, brass kalash pots,
 * and eating baby artwork identically while bringing the scene alive in 5 phases:
 *  - Phase A (0.00–0.92s): Cream canvas & golden ornamental arch frame.
 *  - Phase B (0.72–1.95s): Sequential marigold garlands & bells + Lord Ganesha crest.
 *  - Phase C (1.52–2.52s): Red Mangal symbols, swaying banana leaves, fans & kalash pots.
 *  - Phase D (2.18–3.05s): Baby Ayush eating rice & brass bhog bowls.
 *  - Phase E (3.00s+):     Editable Bengali calligraphic poem line-by-line + "— রীশা".
 */
export function BengaliPoemSection({ config = POEM_CONFIG }) {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  const [replayKey, setReplayKey] = useState(0)

  const active = shouldReduceMotion || isInView

  // Compute graceful sequential entrance delays across all lines regardless of poem length
  const lineTimings = useMemo(() => {
    let cursor = 3.05
    return config.stanzas.map((stanza, sIdx) => {
      const delays = stanza.map(() => {
        const d = cursor
        cursor += 0.19
        return d
      })
      if (sIdx < config.stanzas.length - 1) cursor += 0.24
      return delays
    })
  }, [config.stanzas])

  const signatureDelay = useMemo(() => {
    const lastStanza = lineTimings[lineTimings.length - 1]
    const lastLine = lastStanza?.[lastStanza.length - 1] ?? 5.6
    return lastLine + 0.42
  }, [lineTimings])

  const poemCssVars = {
    '--poem-font': config.style.fontFamily,
    '--poem-color': config.style.textColor,
    '--poem-sig-color': config.style.signatureColor,
    '--poem-size': `${config.style.fontSizeCqw}cqw`,
    '--poem-sig-size': `${config.style.signatureSizeCqw}cqw`,
    '--poem-leading': String(config.style.lineHeight),
  }

  return (
    <section
      ref={sectionRef}
      id="bengali-poem-section"
      className="poem-section"
      aria-label="অন্নপ্রাশনের নিমন্ত্রণ কবিতা"
    >
      <div className="poem-frame-wrap">
        <div
          key={replayKey}
          className="poem-canvas"
          style={poemCssVars}
        >
          {/* ------------ PHASE A: Seamless Golden Ornamental Arch & Cream Frame ------------ */}
          <motion.div
            className="poem-bg-slice"
            style={{
              zIndex: 1,
              clipPath:
                'polygon(0% 20.1%, 100% 20.1%, 100% 65.8%, 74% 65.8%, 74% 62.6%, 26% 62.6%, 26% 65.8%, 0% 65.8%)',
            }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.88, delay: 0.04, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Soft golden arch top-center bridge filling the upper scrollwork smoothly */}
          <motion.div
            className="poem-bg-slice"
            style={{ zIndex: 2, clipPath: 'inset(0% 25.0% 79.4% 25.0%)' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '-2%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '-2%' }}
            transition={{ duration: 0.85, delay: 0.32, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* ------------ PHASE B: Sequential Marigold Garlands, Bells & Lord Ganesha ------------ */}
          {GARLAND_BELLS.map(({ id, clip, origin, delay, sway }, idx) => (
            <motion.div
              key={id}
              className="poem-bg-slice"
              style={{ zIndex: 3, clipPath: clip, transformOrigin: origin }}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: '-4.2%', rotate: sway }
              }
              animate={
                active
                  ? shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: '0%',
                        rotate: [sway, -sway * 0.45, sway * 0.2, 0],
                      }
                  : { opacity: 0, y: '-4.2%', rotate: sway }
              }
              transition={{
                opacity: { duration: 0.42, delay },
                y: { duration: 0.88, delay, ease: SILK_EASE },
                rotate: { duration: 1.65, delay: delay + 0.08, ease: SOFT_EASE },
              }}
              aria-hidden="true"
            >
              <span
                className={
                  active && !shouldReduceMotion
                    ? `poem-garland-pendulum poem-garland-pendulum--${idx % 2 === 0 ? 'a' : 'b'}`
                    : 'poem-garland-pendulum'
                }
                style={{ transformOrigin: origin }}
              >
                <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
              </span>
            </motion.div>
          ))}

          {/* Lord Ganesha crest blooming warmly at the top center */}
          <motion.div
            className="poem-bg-slice"
            style={{
              zIndex: 4,
              clipPath: 'ellipse(14% 10.5% at 50% 9.8%)',
              transformOrigin: '50% 10%',
            }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.8%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.8%' }}
            transition={{ duration: 0.92, delay: 1.12, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Whisper-soft golden aura behind Lord Ganesha */}
          {!shouldReduceMotion && (
            <motion.span
              className="poem-ganesha-aura"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={active ? { opacity: [0, 0.72, 0.34, 0.62] } : { opacity: 0 }}
              transition={{ duration: 6.5, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {/* Delicate breathing metallic glints on the 6 hanging brass bells */}
          {!shouldReduceMotion &&
            GARLAND_BELLS.map(({ id, glint }, idx) => (
              <motion.span
                key={`glint-${id}`}
                className="poem-bell-glint"
                style={glint}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={active ? { opacity: [0, 0.62, 0.08, 0] } : { opacity: 0 }}
                transition={{
                  duration: 3.8 + (idx % 3) * 0.55,
                  delay: 2.2 + idx * 0.45,
                  repeat: Infinity,
                  repeatDelay: 1.6,
                  ease: 'easeInOut',
                }}
              />
            ))}

          {/* ------------ PHASE C: Red Symbols, Swaying Banana Leaves, Fans & Kalash Pots ------------ */}

          {/* Traditional red Bengali Mangal symbols */}
          <motion.div
            className="poem-decor poem-decor--symbol"
            style={pctBox(50, 198, 82, 112)}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '3%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '3%' }}
            transition={{ duration: 0.78, delay: 1.52, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={SYMBOL_LEFT} alt="" width={82} height={112} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="poem-decor poem-decor--symbol"
            style={pctBox(444, 198, 82, 112)}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '3%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '3%' }}
            transition={{ duration: 0.78, delay: 1.62, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={SYMBOL_RIGHT} alt="" width={82} height={112} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Lower-left & lower-right painted fans, brass kalash pots & flowers (zero scale edge ghost) */}
          <motion.div
            className="poem-bg-slice poem-bg-slice--side-left"
            style={{ zIndex: 3, clipPath: 'inset(65.2% 69% 0% 0%)' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '1.2%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '1.2%' }}
            transition={{ duration: 0.86, delay: 1.78, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="poem-bg-slice poem-bg-slice--side-right"
            style={{ zIndex: 3, clipPath: 'inset(65.2% 0% 0% 69%)' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '1.2%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '1.2%' }}
            transition={{ duration: 0.86, delay: 1.88, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Organic swaying banana leaves (extracted cleanly with zero ghosting!) */}
          <motion.div
            className="poem-decor poem-decor--leaf-left"
            style={pctBox(0, 502, 146, 204)}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, x: '-14%', rotate: -7 }
            }
            animate={
              active
                ? { opacity: 1, x: '0%', rotate: 0 }
                : { opacity: 0, x: '-14%', rotate: -7 }
            }
            transition={{ duration: 0.9, delay: 1.66, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <span className={active ? 'poem-leaf-sway--left' : undefined}>
              <img src={BANANA_LEFT} alt="" width={146} height={204} loading="eager" decoding="sync" draggable={false} />
            </span>
          </motion.div>

          <motion.div
            className="poem-decor poem-decor--leaf-right"
            style={pctBox(430, 502, 146, 204)}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, x: '14%', rotate: 7 }
            }
            animate={
              active
                ? { opacity: 1, x: '0%', rotate: 0 }
                : { opacity: 0, x: '14%', rotate: 7 }
            }
            transition={{ duration: 0.9, delay: 1.74, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <span className={active ? 'poem-leaf-sway--right' : undefined}>
              <img src={BANANA_RIGHT} alt="" width={146} height={204} loading="eager" decoding="sync" draggable={false} />
            </span>
          </motion.div>

          {/* ------------ PHASE D: Original Baby (Flattened) — Safe Whole-Image Two-Way Motion ------------ */}
          <motion.div
            className="poem-bg-slice poem-bg-slice--baby"
            style={{ zIndex: 4, clipPath: 'inset(62.4% 16% 0% 16%)', transformOrigin: '50% 94%' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '1.2%' }}
            animate={
              active
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      // Safe whole-image settle at crisp 1:1 scale (no masked edge shimmer)
                      opacity: [0, 1, 1, 1, 1],
                      y: ['1.2%', '0%', '-0.38%', '0.05%', '0%'],
                    }
                : { opacity: 0, y: '1.2%' }
            }
            transition={{
              duration: 4.0,
              delay: 2.22,
              times: [0, 0.22, 0.54, 0.82, 1],
              ease: SOFT_EASE,
            }}
            role="img"
            aria-label="ভাত খাওয়া শিশু, কাঁসার থালা ও পূজার ঘটসহ ঐতিহ্যবাহী বাঙালি অন্নপ্রাশনের পটভূমি"
          >
            <img src={POEM_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* ------------ PHASE E: Editable Bengali Calligraphic Poem & Signature ------------ */}
          <div className="poem-overlay" lang="bn">
            <div className="poem-stanzas">
              {config.stanzas.map((stanza, sIdx) => (
                <p
                  key={sIdx}
                  className={`poem-stanza ${sIdx === 0 ? 'poem-stanza--top' : ''}`}
                  style={{
                    marginTop: sIdx === 0 ? 0 : `${config.style.stanzaGapEm}em`,
                  }}
                >
                  {stanza.map((line, lIdx) => (
                    <motion.span
                      key={`${sIdx}-${lIdx}`}
                      className="poem-line"
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.72,
                        delay: lineTimings[sIdx][lIdx],
                        ease: SILK_EASE,
                      }}
                    >
                      {line}
                    </motion.span>
                  ))}
                </p>
              ))}
            </div>

            {config.signature && (
              <div className="poem-signature-wrap">
                <motion.span
                  className="poem-signature-rule"
                  aria-hidden="true"
                  initial={shouldReduceMotion ? { scaleX: 1, opacity: 0.8 } : { scaleX: 0, opacity: 0 }}
                  animate={active ? { scaleX: 1, opacity: 0.82 } : { scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.65, delay: signatureDelay - 0.14, ease: SILK_EASE }}
                />
                <motion.span
                  className="poem-signature"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.82, delay: signatureDelay, ease: SILK_EASE }}
                >
                  {config.signature}
                </motion.span>
              </div>
            )}
          </div>
        </div>

        {/* Discreet replay button to re-watch the poetry scene & line reveal */}
        <motion.button
          type="button"
          className="poem-replay"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="কবিতাটি আবার দেখুন"
          initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, y: 8 }}
          animate={active ? { opacity: 0.9, y: 0 } : { opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : signatureDelay + 0.4 }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span lang="bn">আবার দেখুন</span>
        </motion.button>
      </div>
    </section>
  )
}
