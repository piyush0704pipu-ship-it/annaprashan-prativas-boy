import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  INVITATION_DATA,
  INVITATION_LABELS,
  INVITATION_STYLE,
} from '../data/invitationData'
import './InvitationDetailsSection.css'

const BASE_URL = import.meta.env.BASE_URL
const INVITATION_BG = `${BASE_URL}assets/invitation/invitation-base.jpg`
const TASSEL_LEFT_PATCH = `${BASE_URL}assets/invitation/tassel-left-patch.png`
const TASSEL_LEFT_FG = `${BASE_URL}assets/invitation/tassel-left.png`
const TASSEL_RIGHT_PATCH = `${BASE_URL}assets/invitation/tassel-right-patch.png`
const TASSEL_RIGHT_FG = `${BASE_URL}assets/invitation/tassel-right.png`

const W = 682
const H = 1024

const SILK_EASE = [0.22, 1, 0.36, 1]
const SOFT_EASE = [0.33, 1, 0.68, 1]

/** Tiny delicate antique-gold dot & diamond ornament (pure SVG, zero external assets) */
function GoldFlourish({ className = '', light = false }) {
  const stroke = light ? 'rgba(255, 233, 174, 0.72)' : 'rgba(168, 123, 34, 0.68)'
  const fill = light ? 'rgba(255, 236, 184, 0.9)' : 'rgba(182, 130, 36, 0.85)'
  return (
    <svg
      className={`inv-flourish ${className}`}
      viewBox="0 0 88 10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 5H34" stroke={stroke} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M54 5H86" stroke={stroke} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="38" cy="5" r="1.2" fill={fill} />
      <path d="M44 1.2L47.8 5L44 8.8L40.2 5L44 1.2Z" fill={fill} />
      <circle cx="50" cy="5" r="1.2" fill={fill} />
    </svg>
  )
}

/** Compact flanking dots divider used inside tight family boxes and crimson banner */
function MiniGoldDots({ light = false }) {
  const fill = light ? 'rgba(255, 233, 174, 0.85)' : 'rgba(176, 126, 36, 0.78)'
  return (
    <svg className="inv-mini-dots" viewBox="0 0 44 6" fill="none" aria-hidden="true">
      <line x1="2" y1="3" x2="17" y2="3" stroke={fill} strokeWidth="0.8" strokeLinecap="round" opacity="0.65" />
      <circle cx="22" cy="3" r="1.4" fill={fill} />
      <line x1="27" y1="3" x2="42" y2="3" stroke={fill} strokeWidth="0.8" strokeLinecap="round" opacity="0.65" />
    </svg>
  )
}

/**
 * Reusable Animated Bengali Annaprashan Invitation Details Section.
 *
 * Preserves /assets/invitation/invitation-base.jpg completely intact.
 * Fixed Bengali headings/labels come from INVITATION_LABELS while all personal
 * fields in INVITATION_DATA stay empty and editable until filled later.
 *
 * 5-Phase Cinematic Reveal Sequence:
 *  Phase 1 (0.00–1.10s): Warm cream parchment & softly feathered crimson/gold outer border.
 *  Phase 2 (0.65–1.95s): Upper marigold garland, leaves & hanging brass lamps with pendulum settle;
 *                        side floral accents fade in softly.
 *  Phase 3 (1.35–2.45s): Single flattened family illustration rises softly (no zoom, no split parts).
 *  Phase 4 (2.20–5.68s): Decorative frames reveal individually in exact order:
 *                        1. Large upper golden frame -> 2. Red horizontal date frame ->
 *                        3. Small golden location frame -> 4–6. Family boxes 1, 2, 3 ->
 *                        7. Large bottom blessing frame (+ floor lamp & rice bowl).
 *  Phase 5 (1.65–5.90s): Fixed Bengali headings & labels reveal smoothly AFTER each frame appears.
 *  Settled (5.65s+):     Full untouched base plate locks silently underneath live diya glows,
 *                        soft gold light sheen, and gentle breeze sway on hanging marigold drops.
 */
export function InvitationDetailsSection({
  labels = INVITATION_LABELS,
  data = INVITATION_DATA,
  styles = INVITATION_STYLE,
}) {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  const [replayKey, setReplayKey] = useState(0)
  const [isSettled, setIsSettled] = useState(false)

  const active = shouldReduceMotion || isInView
  const settled = shouldReduceMotion || isSettled

  // Unmount the 12 underlying masked entrance slices after the untouched full plate locks in,
  // eliminating stacked GPU compositor layers and mobile flickering permanently.
  useEffect(() => {
    if (!active || shouldReduceMotion) return undefined
    const timer = setTimeout(() => {
      setIsSettled(true)
    }, 6500)
    return () => clearTimeout(timer)
  }, [active, shouldReduceMotion, replayKey])

  const handleReplay = () => {
    setIsSettled(false)
    setReplayKey((k) => k + 1)
  }

  const hasTopMsg = Boolean(data.invitationMessage)
  const hasBabyName = Boolean(data.babyName)
  const hasDate = Boolean(data.eventDate || data.eventDay)
  const hasLocation = Boolean(data.eventLocation)
  const hasLeftNames = Boolean(data.fatherName || data.motherName)
  const hasCenterNames = Boolean(data.grandfatherName || data.grandmotherName)
  const hasRightNames = Boolean(data.maternalGrandfatherName || data.maternalGrandmotherName)
  const hasBlessing = Boolean(data.blessingMessage)

  const cssVars = {
    '--inv-heading-font': styles.headingFont,
    '--inv-body-font': styles.bodyFont,
    '--inv-ui-font': styles.uiFont,
    '--inv-ink-color': styles.inkColor,
    '--inv-accent-color': styles.accentInkColor,
    '--inv-gold-color': styles.goldAccentColor,
    '--inv-light-color': styles.lightInkColor,
  }

  const textReveal = (delay, duration = 0.54) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 7 },
    animate: active ? { opacity: 1, y: 0 } : { opacity: 0, y: 7 },
    transition: { duration: shouldReduceMotion ? 0 : duration, delay: shouldReduceMotion ? 0 : delay, ease: SILK_EASE },
  })

  return (
    <section
      ref={sectionRef}
      id="invitation-details-section"
      className="invitation-section"
      aria-label="শুভ অন্নপ্রাশন নিমন্ত্রণপত্র"
    >
      <div className="invitation-frame-wrap">
        <div
          key={replayKey}
          className="invitation-canvas"
          style={cssVars}
          role="region"
          aria-label="অন্নপ্রাশন নিমন্ত্রণপত্রের বিস্তারিত"
        >
          {/* PHASE 1–4 entrance slices unmount cleanly once settled under inv-final-plate */}
          {!settled && (
            <>
          {/* PHASE 1 — Softly feathered outer crimson & gold ornamental border (pure opacity — zero border ghosting!) */}
          <motion.div
            className="inv-slice inv-slice--border-top"
            style={{ zIndex: 2 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="inv-slice inv-slice--border-left"
            style={{ zIndex: 2 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.95, delay: 0.24, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="inv-slice inv-slice--border-right"
            style={{ zIndex: 2 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.95, delay: 0.24, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 2 — Upper marigold garland & corner leaves, then hanging brass lamps */}
          <motion.div
            className="inv-slice inv-slice--garland"
            style={{ zIndex: 3, transformOrigin: '50% 0%' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '-1.1%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '-1.1%' }}
            transition={{ duration: 0.9, delay: 0.64, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="inv-slice inv-slice--lamp-left"
            style={{ zIndex: 3, transformOrigin: '11.4% 2.5%' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '-0.9%', rotate: -1.1 }}
            animate={
              active
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: '0%', rotate: [-1.1, 0.45, 0] }
                : { opacity: 0, y: '-0.9%', rotate: -1.1 }
            }
            transition={{
              opacity: { duration: 0.62, delay: 0.86, ease: SILK_EASE },
              y: { duration: 0.86, delay: 0.86, ease: SILK_EASE },
              rotate: { duration: 1.4, delay: 0.92, ease: SOFT_EASE },
            }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          <motion.div
            className="inv-slice inv-slice--lamp-right"
            style={{ zIndex: 3, transformOrigin: '88.6% 2.5%' }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '-0.9%', rotate: 1.1 }}
            animate={
              active
                ? shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: '0%', rotate: [1.1, -0.45, 0] }
                : { opacity: 0, y: '-0.9%', rotate: 1.1 }
            }
            transition={{
              opacity: { duration: 0.62, delay: 0.98, ease: SILK_EASE },
              y: { duration: 0.86, delay: 0.98, ease: SILK_EASE },
              rotate: { duration: 1.4, delay: 1.04, ease: SOFT_EASE },
            }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Subtle small floral accent next to mother's shoulder fading in smoothly */}
          <motion.div
            className="inv-slice inv-slice--mid-floral"
            style={{ zIndex: 3 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.8%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.8%' }}
            transition={{ duration: 0.88, delay: 1.12, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 3 — Main family illustration (gentle upward reveal, no zoom, no split parts) */}
          <motion.div
            className="inv-slice inv-slice--family"
            style={{ zIndex: 4 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '1.6%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '1.6%' }}
            transition={{ duration: 1.08, delay: 1.35, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 4.1 — Large upper golden frame (pure opacity + subtle rise — zero double-border ghosting) */}
          <motion.div
            className="inv-slice inv-slice--frame-baby"
            style={{ zIndex: 5 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.7%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.7%' }}
            transition={{ duration: 0.72, delay: 2.2, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 4.2 — Red horizontal information frame (event date) */}
          <motion.div
            className="inv-slice inv-slice--frame-date"
            style={{ zIndex: 6 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.5%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.5%' }}
            transition={{ duration: 0.68, delay: 2.82, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 4.3 — Small golden location frame */}
          <motion.div
            className="inv-slice inv-slice--frame-location"
            style={{ zIndex: 5 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.6%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.6%' }}
            transition={{ duration: 0.68, delay: 3.38, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* PHASE 4.4–4.6 — Three family-information boxes sequentially: 1 -> 2 -> 3 */}
          {[
            { id: 'box-1', cls: 'inv-slice--box-1', delay: 3.92 },
            { id: 'box-2', cls: 'inv-slice--box-2', delay: 4.22 },
            { id: 'box-3', cls: 'inv-slice--box-3', delay: 4.52 },
          ].map(({ id, cls, delay }) => (
            <motion.div
              key={id}
              className={`inv-slice ${cls}`}
              style={{ zIndex: 7 }}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.7%' }}
              animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.7%' }}
              transition={{ duration: 0.64, delay, ease: SILK_EASE }}
              aria-hidden="true"
            >
              <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
            </motion.div>
          ))}

          {/* PHASE 4.7 — Large bottom blessing frame + standing brass lamp + rice bowl */}
          <motion.div
            className="inv-slice inv-slice--bottom"
            style={{ zIndex: 8 }}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: '0.9%' }}
            animate={active ? { opacity: 1, y: '0%' } : { opacity: 0, y: '0.9%' }}
            transition={{ duration: 0.8, delay: 4.88, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>
            </>
          )}

          {/* Seamless untouched full-plate lock guarantees 100.0% pixel fidelity & zero seam lines */}
          <motion.div
            className="inv-final-plate"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={active ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 5.65, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <img src={INVITATION_BG} alt="" width={W} height={H} loading="eager" decoding="sync" draggable={false} />
          </motion.div>

          {/* Gentle ongoing breeze sway on left & right hanging marigold drops (zero ghosting) */}
          {!shouldReduceMotion && active && (
            <motion.div
              className="inv-tassel-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 5.9 }}
              aria-hidden="true"
            >
              <img className="inv-tassel-patch inv-tassel-patch--left" src={TASSEL_LEFT_PATCH} alt="" draggable={false} />
              <img className="inv-tassel-fg inv-tassel-fg--left" src={TASSEL_LEFT_FG} alt="" draggable={false} />
              <img className="inv-tassel-patch inv-tassel-patch--right" src={TASSEL_RIGHT_PATCH} alt="" draggable={false} />
              <img className="inv-tassel-fg inv-tassel-fg--right" src={TASSEL_RIGHT_FG} alt="" draggable={false} />
            </motion.div>
          )}

          {/* Subtle breathing diya flame glows + gentle golden highlight sweep */}
          {!shouldReduceMotion && active && (
            <>
              <span className="inv-lamp-glow inv-lamp-glow--left" aria-hidden="true" />
              <span className="inv-lamp-glow inv-lamp-glow--right" aria-hidden="true" />
              <span className="inv-lamp-glow inv-lamp-glow--bottom" aria-hidden="true" />
              <span className="inv-gold-sheen" aria-hidden="true" />
            </>
          )}

          {/* ----------------------------------------------------------------
           * PHASE 5 — Editable Bengali HTML Text Layer
           * Fixed headings/labels reveal right after their frame enters.
           * Personal details stay empty strings in src/data/invitationData.js.
           * ---------------------------------------------------------------- */}
          <div className="inv-text-layer" lang="bn">
            {/* Area A — Top central heading ("শুভ অন্নপ্রাশন" + traditional short heading) */}
            <div
              className={`inv-slot inv-slot--top ${hasTopMsg ? 'inv-slot--has-msg' : ''}`}
              data-slot="heading-and-message"
            >
              <h2 className="inv-top-heading">
                <motion.span className="inv-top-eyebrow" {...textReveal(1.62, 0.48)}>
                  {labels.topHeadingEyebrow}
                </motion.span>
                <motion.span className="inv-top-main" {...textReveal(1.78, 0.62)}>
                  {labels.topHeadingMain}
                </motion.span>
              </h2>

              <motion.div className="inv-top-divider-wrap" {...textReveal(2.0, 0.48)}>
                <GoldFlourish className="inv-top-flourish" />
              </motion.div>

              <motion.p className="inv-top-subtitle" {...textReveal(2.12, 0.5)}>
                {labels.topSubheading}
              </motion.p>

              {hasTopMsg ? (
                <motion.p className="inv-message" {...textReveal(2.26, 0.52)}>
                  {data.invitationMessage}
                </motion.p>
              ) : null}
            </div>

            {/* Area B — Large upper golden frame ("আমাদের আদরের" + editable babyName + "অন্নপ্রাশন") */}
            <div
              className={`inv-slot inv-slot--baby-name ${hasBabyName ? 'inv-slot--has-name' : ''}`}
              data-slot="baby-name"
            >
              <motion.p className="inv-baby-top" {...textReveal(2.58, 0.5)}>
                {labels.babyFrameTop}
              </motion.p>

              {hasBabyName ? (
                <motion.p className="inv-baby-name" {...textReveal(2.74, 0.56)}>
                  {data.babyName}
                </motion.p>
              ) : (
                <motion.div className="inv-baby-empty-slot" {...textReveal(2.72, 0.48)} aria-hidden="true">
                  <GoldFlourish className="inv-baby-flourish" />
                </motion.div>
              )}

              <motion.p className="inv-baby-bottom" {...textReveal(2.84, 0.54)}>
                {labels.babyFrameBottom}
              </motion.p>
            </div>

            {/* Area C — Red horizontal frame ("অনুষ্ঠানের তারিখ" + editable date/day) */}
            <div
              className={`inv-slot inv-slot--date ${hasDate ? 'inv-slot--has-date' : ''}`}
              data-slot="event-date"
            >
              <motion.p className="inv-date-label" {...textReveal(3.18, 0.5)}>
                {hasDate ? (
                  labels.dateLabel
                ) : (
                  <span className="inv-inline-ornament">
                    <span className="inv-dot-light" aria-hidden="true" />
                    {labels.dateLabel}
                    <span className="inv-dot-light" aria-hidden="true" />
                  </span>
                )}
              </motion.p>
              {data.eventDate ? (
                <motion.p className="inv-date-primary" {...textReveal(3.34, 0.5)}>
                  {data.eventDate}
                </motion.p>
              ) : null}
              {data.eventDay ? (
                <motion.p className="inv-date-day" {...textReveal(3.44, 0.48)}>
                  {data.eventDay}
                </motion.p>
              ) : null}
            </div>

            {/* Area D — Small golden frame ("অনুষ্ঠানের স্থান" + editable location) */}
            <div
              className={`inv-slot inv-slot--location ${hasLocation ? 'inv-slot--has-location' : ''}`}
              data-slot="event-location"
            >
              <motion.p className="inv-location-label" {...textReveal(3.74, 0.5)}>
                {hasLocation ? (
                  labels.locationLabel
                ) : (
                  <span className="inv-inline-ornament">
                    <span className="inv-dot-gold" aria-hidden="true" />
                    {labels.locationLabel}
                    <span className="inv-dot-gold" aria-hidden="true" />
                  </span>
                )}
              </motion.p>
              {hasLocation ? (
                <motion.p className="inv-location" {...textReveal(3.9, 0.5)}>
                  {data.eventLocation}
                </motion.p>
              ) : null}
            </div>

            {/* Area E — Three separate family-information boxes */}
            <div
              className={`inv-slot inv-slot--family-left ${hasLeftNames ? 'inv-slot--has-names' : ''}`}
              data-slot="family-parents"
            >
              <motion.div className="inv-family-group" {...textReveal(4.24, 0.46)}>
                <span className="inv-family-role">{labels.fatherLabel}</span>
                {data.fatherName ? <span className="inv-family-name">{data.fatherName}</span> : null}
              </motion.div>
              <motion.div {...textReveal(4.32, 0.4)} aria-hidden="true">
                <MiniGoldDots />
              </motion.div>
              <motion.div className="inv-family-group" {...textReveal(4.4, 0.46)}>
                <span className="inv-family-role">{labels.motherLabel}</span>
                {data.motherName ? <span className="inv-family-name">{data.motherName}</span> : null}
              </motion.div>
            </div>

            <div
              className={`inv-slot inv-slot--family-center ${hasCenterNames ? 'inv-slot--has-names' : ''}`}
              data-slot="family-paternal"
            >
              <motion.div className="inv-family-group" {...textReveal(4.54, 0.46)}>
                <span className="inv-family-role">{labels.grandfatherLabel}</span>
                {data.grandfatherName ? (
                  <span className="inv-family-name">{data.grandfatherName}</span>
                ) : null}
              </motion.div>
              <motion.div {...textReveal(4.62, 0.4)} aria-hidden="true">
                <MiniGoldDots />
              </motion.div>
              <motion.div className="inv-family-group" {...textReveal(4.7, 0.46)}>
                <span className="inv-family-role">{labels.grandmotherLabel}</span>
                {data.grandmotherName ? (
                  <span className="inv-family-name">{data.grandmotherName}</span>
                ) : null}
              </motion.div>
            </div>

            <div
              className={`inv-slot inv-slot--family-right ${hasRightNames ? 'inv-slot--has-names' : ''}`}
              data-slot="family-maternal"
            >
              <motion.div className="inv-family-group" {...textReveal(4.84, 0.46)}>
                <span className="inv-family-role">{labels.maternalGrandfatherLabel}</span>
                {data.maternalGrandfatherName ? (
                  <span className="inv-family-name">{data.maternalGrandfatherName}</span>
                ) : null}
              </motion.div>
              <motion.div {...textReveal(4.92, 0.4)} aria-hidden="true">
                <MiniGoldDots />
              </motion.div>
              <motion.div className="inv-family-group" {...textReveal(5.0, 0.46)}>
                <span className="inv-family-role">{labels.maternalGrandmotherLabel}</span>
                {data.maternalGrandmotherName ? (
                  <span className="inv-family-name">{data.maternalGrandmotherName}</span>
                ) : null}
              </motion.div>
            </div>

            {/* Area F — Large bottom blessing frame ("সাদর আমন্ত্রণ" + editable blessingMessage) */}
            <div
              className={`inv-slot inv-slot--blessing ${hasBlessing ? 'inv-slot--has-blessing' : ''}`}
              data-slot="blessing-message"
            >
              <motion.p className="inv-blessing-heading" {...textReveal(5.32, 0.54)}>
                {labels.blessingHeading}
              </motion.p>
              <motion.div className="inv-blessing-divider-wrap" {...textReveal(5.48, 0.46)} aria-hidden="true">
                <GoldFlourish className="inv-blessing-flourish" />
              </motion.div>
              {hasBlessing ? (
                <motion.p className="inv-blessing" {...textReveal(5.6, 0.56)}>
                  {data.blessingMessage}
                </motion.p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Discreet replay button to re-watch the full 5-phase card unfolding */}
        <motion.button
          type="button"
          className="invitation-replay"
          onClick={handleReplay}
          aria-label="নিমন্ত্রণপত্রটি আবার দেখুন"
          initial={shouldReduceMotion ? { opacity: 0.9 } : { opacity: 0, y: 8 }}
          animate={active ? { opacity: 0.9, y: 0 } : { opacity: 0, y: 8 }}
          whileHover={{ opacity: 1, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 5.95 }}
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
