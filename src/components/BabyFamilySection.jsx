import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { SCENE_H, SCENE_LAYERS, SCENE_W } from './sceneLayers'
import './BabyFamilySection.css'

const SILK_EASE = [0.22, 1, 0.36, 1]
const GENTLE_EASE = [0.37, 0, 0.63, 1]

/* Baby Ayush safe two-way movement & eating nod window (returns cleanly to exact original pose) */
const BABY_START = 2.55
const BABY_DURATION = 5.9

/** Convert exact 576x1024 artwork coordinates to responsive percentage styles */
function layerBox(layer) {
  return {
    left: `${(layer.x / SCENE_W) * 100}%`,
    top: `${(layer.y / SCENE_H) * 100}%`,
    width: `${(layer.w / SCENE_W) * 100}%`,
    height: `${(layer.h / SCENE_H) * 100}%`,
  }
}

function SceneImg({ layer, alt = '' }) {
  return (
    <img
      src={layer.src}
      width={layer.w}
      height={layer.h}
      alt={alt}
      loading="eager"
      decoding="sync"
      draggable={false}
    />
  )
}

/**
 * Stage 3 — Layered Scene-Building Animation using the original Bengali family illustration,
 * with restored Father feet and Mother lower saree hem from the clean parents plate.
 *
 * Scene-building sequence:
 *  - Phase A (0.00–1.55s): Backdrop, curtain drape, marigold/lotus garlands, alpana dado,
 *                          floral pilasters, banana leaves, and maroon ashon.
 *  - Phase B (1.52–2.75s): Mother and Father (both feet complete & visible) emerge,
 *                          followed by the stationary bhog thali.
 *  - Phase C (2.55–7.45s): Hierarchical 4-part Baby Ayush eating choreography:
 *      A) Resting pose + subtle breath (2.55–3.43s)
 *      B) Attention turns gently toward the rice (3.43–4.22s)
 *      C) Upper body leans forward over grounded lower body (4.02–5.20s)
 *      D) Right arm reaches forward along a shoulder arc (4.71–5.78s)
 *      E) Gentle scooping / eating nod toward the rice plate (5.49–6.67s)
 *      F) Calm natural settle (6.67–7.45s)
 */
export function BabyFamilySection() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  const [replayKey, setReplayKey] = useState(0)

  const active = shouldReduceMotion || isInView

  const handleReplay = () => {
    setReplayKey((k) => k + 1)
  }

  return (
    <section
      ref={sectionRef}
      id="baby-family-scene"
      className="family-section"
      aria-label="আয়ুষ ও পরিবারের অন্নপ্রাশনের দৃশ্য"
    >
      <div className="family-frame-wrap">
        <div
          key={replayKey}
          className="family-canvas"
          role="img"
          aria-label="ঐতিহ্যবাহী বাঙালি পরিবারে মা-বাবার সামনে অন্নপ্রাশনের ভাতের থালার দিকে এগিয়ে যাচ্ছে ছোট্ট আয়ুষ"
        >
          {/* Static pixel-aligned container keeps layered PNG joints razor crisp with zero seam ghosting */}
          <div className="family-camera">
            {/* ---------------- PHASE A: BACKGROUND & DECORATIONS ---------------- */}

            {/* Red & white traditional alpana dado wall band */}
            <motion.div
              className="scene-layer scene-layer--dado"
              style={layerBox(SCENE_LAYERS.wallDado)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(0% 50% 0% 50%)' }
              }
              animate={
                active
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                  : { opacity: 0, clipPath: 'inset(0% 50% 0% 50%)' }
              }
              transition={{ duration: 0.88, delay: 0.42, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.wallDado} />
            </motion.div>

            {/* Decorative cream floral pilasters */}
            <motion.div
              className="scene-layer scene-layer--pilaster"
              style={layerBox(SCENE_LAYERS.pilasterLeft)}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.76, delay: 0.56, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.pilasterLeft} />
            </motion.div>

            <motion.div
              className="scene-layer scene-layer--pilaster"
              style={layerBox(SCENE_LAYERS.pilasterRight)}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.76, delay: 0.62, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.pilasterRight} />
            </motion.div>

            {/* Deep maroon floor mat (ashon) — smooth rise without horizontal outline stretch */}
            <motion.div
              className="scene-layer scene-layer--mat"
              style={layerBox(SCENE_LAYERS.floorMat)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 8 }
              }
              animate={
                active
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.72, delay: 0.84, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.floorMat} />
            </motion.div>

            {/* Left & right banana leaves + pink blossoms unfolding from side borders, then swaying gently */}
            <motion.div
              className="scene-layer scene-layer--leaf"
              style={{ ...layerBox(SCENE_LAYERS.leafLeft), transformOrigin: '0% 60%' }}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: '-22%', rotate: -9, scale: 0.92 }
              }
              animate={
                active
                  ? { opacity: 1, x: '0%', rotate: 0, scale: 1 }
                  : { opacity: 0, x: '-22%', rotate: -9, scale: 0.92 }
              }
              transition={{ duration: 0.86, delay: 0.72, ease: SILK_EASE }}
            >
              <span className={active && !shouldReduceMotion ? 'leaf-sway--left' : undefined}>
                <SceneImg layer={SCENE_LAYERS.leafLeft} />
              </span>
            </motion.div>

            <motion.div
              className="scene-layer scene-layer--leaf"
              style={{ ...layerBox(SCENE_LAYERS.leafRight), transformOrigin: '100% 56%' }}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: '22%', rotate: 9, scale: 0.92 }
              }
              animate={
                active
                  ? { opacity: 1, x: '0%', rotate: 0, scale: 1 }
                  : { opacity: 0, x: '22%', rotate: 9, scale: 0.92 }
              }
              transition={{ duration: 0.86, delay: 0.78, ease: SILK_EASE }}
            >
              <span className={active && !shouldReduceMotion ? 'leaf-sway--right' : undefined}>
                <SceneImg layer={SCENE_LAYERS.leafRight} />
              </span>
            </motion.div>

            {/* Top-left pleated red & white curtain drape sweeping in immediately on scroll */}
            <motion.div
              className="scene-layer scene-layer--curtain"
              style={layerBox(SCENE_LAYERS.curtainDrape)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: '-16%', y: '-22%', rotate: -6, scale: 0.9 }
              }
              animate={
                active
                  ? { opacity: 1, x: '0%', y: '0%', rotate: 0, scale: 1 }
                  : { opacity: 0, x: '-16%', y: '-22%', rotate: -6, scale: 0.9 }
              }
              transition={{ duration: 0.92, delay: 0, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.curtainDrape} />
            </motion.div>

            {/* Four marigold & lotus garlands dropping in staggered cascade, then swaying gently */}
            {[
              { layer: SCENE_LAYERS.garland1, delay: 0.14, sway: -3.2, idx: 1 },
              { layer: SCENE_LAYERS.garland2, delay: 0.26, sway: 2.8, idx: 2 },
              { layer: SCENE_LAYERS.garland3, delay: 0.38, sway: -2.4, idx: 3 },
              { layer: SCENE_LAYERS.garland4, delay: 0.5, sway: 2.2, idx: 4 },
            ].map(({ layer, delay, sway, idx }) => (
              <motion.div
                key={layer.src}
                className="scene-layer scene-layer--garland"
                style={layerBox(layer)}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: '-96%', rotate: sway }
                }
                animate={
                  active
                    ? shouldReduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: '0%',
                          rotate: [sway, -sway * 0.4, sway * 0.16, 0],
                        }
                    : { opacity: 0, y: '-96%', rotate: sway }
                }
                transition={{
                  opacity: { duration: 0.32, delay },
                  y: { duration: 0.92, delay, ease: SILK_EASE },
                  rotate: { duration: 1.75, delay: delay + 0.12, ease: GENTLE_EASE },
                }}
              >
                <span className={active && !shouldReduceMotion ? `garland-sway garland-sway--${idx}` : 'garland-sway'}>
                  <SceneImg layer={layer} />
                </span>
              </motion.div>
            ))}

            {/* ---------------- PHASE B: COMPLETE FAMILY & STATIONARY BHOG THALI ---------------- */}

            {/* Mother (left) with restored full lower-right golden saree border */}
            <motion.div
              className="scene-layer scene-layer--mother"
              style={layerBox(SCENE_LAYERS.mother)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: '2.4%' }
              }
              animate={
                active
                  ? { opacity: 1, y: '0%' }
                  : { opacity: 0, y: '2.4%' }
              }
              transition={{ duration: 0.84, delay: 1.52, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.mother} />
            </motion.div>

            {/* Father (right) with BOTH complete crossed feet restored onto the maroon ashon */}
            <motion.div
              className="scene-layer scene-layer--father"
              style={layerBox(SCENE_LAYERS.father)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: '2.4%' }
              }
              animate={
                active
                  ? { opacity: 1, y: '0%' }
                  : { opacity: 0, y: '2.4%' }
              }
              transition={{ duration: 0.84, delay: 1.68, ease: SILK_EASE }}
            >
              <SceneImg layer={SCENE_LAYERS.father} />
            </motion.div>

            {/* Stationary rice plate (bhog thali): smooth settle without outline resize */}
            <motion.div
              className="scene-layer scene-layer--rice"
              style={layerBox(SCENE_LAYERS.ricePlate)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: '2.4%' }
              }
              animate={
                active
                  ? shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: [0, 0.42, 1],
                        y: ['2.4%', '0.8%', '0%'],
                      }
                  : { opacity: 0, y: '2.4%' }
              }
              transition={{
                duration: 0.95,
                delay: 1.76,
                times: [0, 0.45, 1],
                ease: SILK_EASE,
              }}
            >
              <SceneImg layer={SCENE_LAYERS.ricePlate} />
            </motion.div>

            {/* ---------------- PHASE C: 6-STAGE HIERARCHICAL BABY EATING CHOREOGRAPHY ---------------- */}

            {/* Grounded soft contact shadow tracking Ayush's smooth two-way weight shift */}
            <motion.span
              className="baby-contact-shadow"
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 0.72 } : { opacity: 0, scaleX: 0.92, y: 0 }}
              animate={
                active
                  ? shouldReduceMotion
                    ? { opacity: 0.72 }
                    : {
                        opacity: [0, 0.7, 0.7, 0.84, 0.8, 0.72, 0.7],
                        scaleX: [0.92, 1, 1, 1.06, 1.04, 1.01, 1],
                        y: [0, 0, 0, 5, 3, 0.5, 0],
                      }
                  : { opacity: 0, scaleX: 0.92, y: 0 }
              }
              transition={{
                duration: BABY_DURATION,
                delay: BABY_START,
                times: [0, 0.12, 0.24, 0.48, 0.68, 0.86, 1],
                ease: GENTLE_EASE,
              }}
            />

            {/* Stage A entry wrapper (smooth arrival -> calm rest -> gentle settle at exact original pose) */}
            <motion.div
              className="baby-rig"
              style={layerBox(SCENE_LAYERS.babyBody)}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: '-2%', scaleY: 0.992 }
              }
              animate={
                active
                  ? shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: [0, 1, 1, 1, 1, 1],
                        y: ['-2%', '0%', '0%', '0.4%', '0%', '0%'],
                        scaleY: [0.992, 1, 1.006, 1.008, 1, 1],
                      }
                  : { opacity: 0, y: '-2%', scaleY: 0.992 }
              }
              transition={{
                duration: BABY_DURATION,
                delay: BABY_START,
                times: [0, 0.12, 0.24, 0.52, 0.84, 1],
                ease: GENTLE_EASE,
              }}
            >
              {/* Grounded LOWER body: yellow dhoti & bare right foot anchored softly on the floor */}
              <motion.span
                className="baby-part baby-part--lower"
                initial={{ y: '0%', scaleX: 1 }}
                animate={
                  active && !shouldReduceMotion
                    ? {
                        y: ['0%', '0%', '0.7%', '0.5%', '0%', '0%'],
                        scaleX: [1, 1, 1.012, 1.008, 1, 1],
                      }
                    : { y: '0%', scaleX: 1 }
                }
                transition={{
                  duration: BABY_DURATION,
                  delay: BABY_START,
                  times: [0, 0.24, 0.48, 0.68, 0.88, 1],
                  ease: GENTLE_EASE,
                }}
              >
                <SceneImg layer={SCENE_LAYERS.babyLower} />
              </motion.span>

              {/* Hierarchical UPPER body: two-way forward lean toward rice -> gentle return to original pose */}
              <motion.div
                className="baby-upper"
                initial={{ y: '0%', rotate: 0, scale: 1 }}
                animate={
                  active && !shouldReduceMotion
                    ? {
                        // 1. Rest (0–0.24) -> 2. Forward slow (0.24–0.46) -> 3. Subtle eat dip (0.56) -> 4. Return (0.86) -> 5. Calm settle (1)
                        y: ['0%', '0%', '2.9%', '2.2%', '0.25%', '0%'],
                        rotate: [0, 0, 0.8, 0.4, 0.08, 0],
                        scale: [1, 1, 1.016, 1.01, 1.002, 1],
                      }
                    : { y: '0%', rotate: 0, scale: 1 }
                }
                transition={{
                  duration: BABY_DURATION,
                  delay: BABY_START,
                  times: [0, 0.24, 0.46, 0.64, 0.86, 1],
                  ease: GENTLE_EASE,
                }}
              >
                {/* Sky-blue embroidered kurta torso & grounded left supporting hand */}
                <span className="baby-part baby-part--body">
                  <SceneImg layer={SCENE_LAYERS.babyBody} />
                </span>

                {/* Safe right arm arc verified seam-free (-8.2deg reach toward rice -> +1deg subtle return -> 0deg rest) */}
                <motion.span
                  className="baby-part baby-part--right-arm"
                  initial={{ rotate: 0, x: '0%', y: '0%' }}
                  animate={
                    active && !shouldReduceMotion
                      ? {
                          rotate: [0, 0, -8.2, -2.5, -5.0, 0.6, 0],
                          x: ['0%', '0%', '0.9%', '0.3%', '0.5%', '0%', '0%'],
                          y: ['0%', '0%', '1.4%', '0.2%', '0.7%', '0%', '0%'],
                        }
                      : { rotate: 0, x: '0%', y: '0%' }
                  }
                  transition={{
                    duration: BABY_DURATION,
                    delay: BABY_START,
                    times: [0, 0.28, 0.48, 0.62, 0.74, 0.88, 1],
                    ease: GENTLE_EASE,
                  }}
                >
                  <SceneImg layer={SCENE_LAYERS.babyRightArm} />
                </motion.span>

                {/* Head leads attention -> nods gently toward rice -> returns smoothly to original upright smile */}
                <motion.span
                  className="baby-part baby-part--head"
                  initial={{ rotate: 0, y: '0%' }}
                  animate={
                    active && !shouldReduceMotion
                      ? {
                          rotate: [0, -2.0, -3.4, -1.6, -2.4, -0.4, 0],
                          y: ['0%', '1.0%', '2.0%', '1.1%', '1.5%', '0.2%', '0%'],
                        }
                      : { rotate: 0, y: '0%' }
                  }
                  transition={{
                    duration: BABY_DURATION,
                    delay: BABY_START,
                    times: [0, 0.24, 0.48, 0.62, 0.74, 0.88, 1],
                    ease: GENTLE_EASE,
                  }}
                >
                  <SceneImg layer={SCENE_LAYERS.babyHead} />
                </motion.span>
              </motion.div>
            </motion.div>
          </div>

          {/* Original scalloped crimson border always frames the entire composition cleanly */}
          <div
            className="scene-layer scene-layer--border"
            style={layerBox(SCENE_LAYERS.borderFrame)}
          >
            <SceneImg layer={SCENE_LAYERS.borderFrame} />
          </div>
        </div>

        {/* Discreet replay button to re-watch the complete scene-building & baby sequence */}
        <motion.button
          type="button"
          className="family-replay"
          onClick={handleReplay}
          aria-label="দৃশ্যটি আবার দেখুন"
          initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, y: 8 }}
          animate={active ? { opacity: 0.9, y: 0 } : { opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 7.2 }}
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
