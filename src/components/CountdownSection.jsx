import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  eventConfig,
  formatEventDateBn,
  formatEventTimeBn,
  toBengaliNumerals,
} from '../data/eventConfig'
import { AlpanaCorner, LotusCrest, ShankhaMotif } from './AlpanaMotifs'
import './CountdownSection.css'

const SILK_EASE = [0.22, 1, 0.36, 1]

function computeTimeLeft(targetMs) {
  if (!Number.isFinite(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true }
  }
  const diff = Math.max(0, targetMs - Date.now())
  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true }
  }
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  return { days, hours, minutes, seconds, isComplete: false }
}

function padBn(num) {
  return toBengaliNumerals(String(num).padStart(2, '0'))
}

/**
 * Live Bengali Annaprashan Countdown Section.
 * Reads exclusively from src/data/eventConfig.js (Asia/Kolkata IST).
 * Shows zero negative values and transitions cleanly to "আজ শুভ অন্নপ্রাশন!" when time arrives.
 */
export function CountdownSection({ config = eventConfig }) {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.14 })

  const targetMs = useMemo(() => new Date(config.eventDate).getTime(), [config.eventDate])
  const formattedDate = useMemo(
    () => formatEventDateBn(config.eventDate, config.timeZone),
    [config.eventDate, config.timeZone],
  )
  const formattedTime = useMemo(
    () => formatEventTimeBn(config.eventDate, config.timeZone),
    [config.eventDate, config.timeZone],
  )

  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetMs))

  useEffect(() => {
    if (!config.countdownEnabled) return undefined
    const sync = () => {
      const next = computeTimeLeft(targetMs)
      setTimeLeft((prev) =>
        prev.days === next.days &&
        prev.hours === next.hours &&
        prev.minutes === next.minutes &&
        prev.seconds === next.seconds &&
        prev.isComplete === next.isComplete
          ? prev
          : next,
      )
      return next.isComplete
    }

    if (sync()) return undefined
    const interval = setInterval(() => {
      if (sync()) clearInterval(interval)
    }, 1000)

    return () => clearInterval(interval)
  }, [config.countdownEnabled, targetMs])

  if (!config.countdownEnabled) return null

  const active = shouldReduceMotion || isInView

  const units = [
    { key: 'days', value: padBn(timeLeft.days), label: 'দিন', delay: 0.28 },
    { key: 'hours', value: padBn(timeLeft.hours), label: 'ঘণ্টা', delay: 0.36 },
    { key: 'minutes', value: padBn(timeLeft.minutes), label: 'মিনিট', delay: 0.44 },
    { key: 'seconds', value: padBn(timeLeft.seconds), label: 'সেকেন্ড', delay: 0.52 },
  ]

  return (
    <section
      ref={sectionRef}
      id="countdown-section"
      className="countdown-section"
      aria-label="শুভ অনুষ্ঠানের অপেক্ষায়"
    >
      <motion.div
        className="countdown-card"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.72, ease: SILK_EASE }}
      >
        <span className="countdown-card__border-outer" aria-hidden="true" />
        <span className="countdown-card__border-inner" aria-hidden="true" />

        <AlpanaCorner position="tl" className="countdown-card__corner countdown-card__corner--tl" />
        <AlpanaCorner position="tr" className="countdown-card__corner countdown-card__corner--tr" />
        <AlpanaCorner position="bl" className="countdown-card__corner countdown-card__corner--bl" />
        <AlpanaCorner position="br" className="countdown-card__corner countdown-card__corner--br" />

        <div className="countdown-content" lang="bn">
          {/* Top lotus & shankha crest */}
          <motion.div
            className="countdown-crest"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.62, delay: 0.1, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <ShankhaMotif
              className="countdown-crest__shankha"
              strokeColor="#b6872d"
              fillColor="rgba(255, 250, 240, 0.7)"
            />
            <LotusCrest
              variant="divider"
              className="countdown-crest__lotus"
              primaryColor="#c79a3b"
              accentColor="#b4261c"
              fillColor="#fffaf0"
            />
            <ShankhaMotif
              flipped
              className="countdown-crest__shankha"
              strokeColor="#b6872d"
              fillColor="rgba(255, 250, 240, 0.7)"
            />
          </motion.div>

          <motion.h2
            className="countdown-heading"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.66, delay: 0.16, ease: SILK_EASE }}
          >
            শুভ অনুষ্ঠানের অপেক্ষায়
          </motion.h2>

          <motion.p
            className="countdown-subheading"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.62, delay: 0.24, ease: SILK_EASE }}
          >
            আমাদের ছোট্ট সোনার শুভ অন্নপ্রাশন
          </motion.p>

          {(formattedDate || formattedTime) && (
            <motion.p
              className="countdown-date-badge"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.56, delay: 0.3, ease: SILK_EASE }}
            >
              <span>{formattedDate}</span>
              {formattedDate && formattedTime ? (
                <span className="countdown-date-dot" aria-hidden="true" />
              ) : null}
              {formattedTime ? <span>{formattedTime} (ভারতীয় সময়)</span> : null}
            </motion.p>
          )}

          {timeLeft.isComplete ? (
            <motion.div
              className="countdown-complete"
              role="status"
              aria-live="polite"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.68, ease: SILK_EASE }}
            >
              <span className="countdown-complete__text">আজ শুভ অন্নপ্রাশন!</span>
            </motion.div>
          ) : (
            <>
              <motion.p
                className="countdown-lead"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={active ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
              >
                আর মাত্র
              </motion.p>

              <div className="countdown-grid" role="timer" aria-live="off">
                {units.map(({ key, value, label, delay }) => (
                  <motion.div
                    key={key}
                    className="countdown-box"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.54, delay, ease: SILK_EASE }}
                  >
                    <span className="countdown-box__corner countdown-box__corner--tl" aria-hidden="true" />
                    <span className="countdown-box__corner countdown-box__corner--br" aria-hidden="true" />
                    <span className="countdown-value-wrap">
                      <motion.span
                        key={value}
                        className="countdown-value"
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.82, y: 2 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: SILK_EASE }}
                      >
                        {value}
                      </motion.span>
                    </span>
                    <span className="countdown-label">{label}</span>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {/* Subtle bottom rule */}
          <div className="countdown-rule" aria-hidden="true">
            <span className="countdown-rule__line" />
            <span className="countdown-rule__diamond" />
            <span className="countdown-rule__line countdown-rule__line--right" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
