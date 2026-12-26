import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { eventConfig } from '../data/eventConfig'
import { AlpanaCorner, LotusCrest, ShankhaMotif } from './AlpanaMotifs'
import './LocationSection.css'

const SILK_EASE = [0.22, 1, 0.36, 1]

/** Validate that any configured iframe URL uses an official embeddable HTTPS Google Maps origin */
function isValidGoogleMapsEmbedUrl(url) {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'https:') return false
    const hostOk =
      parsed.hostname === 'www.google.com' ||
      parsed.hostname === 'maps.google.com' ||
      parsed.hostname === 'google.com'
    if (!hostOk) return false
    return (
      parsed.pathname.startsWith('/maps/embed') ||
      (parsed.pathname.startsWith('/maps') && parsed.searchParams.get('output') === 'embed')
    )
  } catch {
    return false
  }
}

/** Copy text with Clipboard API plus safe textarea fallback for older mobile WebViews */
async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea copy (e.g. non-secure context or denied permission)
    }
  }

  if (typeof document === 'undefined') return false
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.left = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

/**
 * Fixed Google Maps Event Location Section.
 * Uses the permanent destination in src/data/eventConfig.js for every visitor.
 * Zero dynamic geolocation or browser location prompts.
 */
export function LocationSection({ config = eventConfig }) {
  const sectionRef = useRef(null)
  const feedbackTimerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: true, amount: 0.14 })
  const [copyStatus, setCopyStatus] = useState('idle') // 'idle' | 'copied' | 'error'
  const [embedFailed, setEmbedFailed] = useState(false)

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
    }
  }, [])

  const active = shouldReduceMotion || isInView
  const destinationUrl = config.locationUrl
  const directionsUrl = config.directionsUrl || destinationUrl
  const embedUrl =
    !embedFailed && isValidGoogleMapsEmbedUrl(config.locationEmbedUrl)
      ? config.locationEmbedUrl
      : ''
  const hasVenue = Boolean(config.venueName || config.venueAddress)

  const handleCopyLink = async () => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
    const ok = await copyTextToClipboard(destinationUrl)
    setCopyStatus(ok ? 'copied' : 'error')
    feedbackTimerRef.current = setTimeout(() => {
      setCopyStatus('idle')
    }, 4200)
  }

  return (
    <section
      ref={sectionRef}
      id="location-section"
      className="location-section"
      aria-label="অনুষ্ঠানের স্থান"
    >
      <motion.div
        className="location-card"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.72, ease: SILK_EASE }}
      >
        <span className="location-card__border-outer" aria-hidden="true" />
        <span className="location-card__border-inner" aria-hidden="true" />

        <AlpanaCorner position="tl" className="location-card__corner location-card__corner--tl" />
        <AlpanaCorner position="tr" className="location-card__corner location-card__corner--tr" />
        <AlpanaCorner position="bl" className="location-card__corner location-card__corner--bl" />
        <AlpanaCorner position="br" className="location-card__corner location-card__corner--br" />

        <div className="location-content">
          {/* Decorative antique-gold medallion with vector map pin */}
          <motion.div
            className="location-pin-badge"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.58, delay: 0.1, ease: SILK_EASE }}
            aria-hidden="true"
          >
            <svg
              className="location-pin-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s-7-6.2-7-11.2a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.8" r="2.6" />
            </svg>
          </motion.div>

          <motion.h2
            className="location-heading"
            lang="bn"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: 0.18, ease: SILK_EASE }}
          >
            অনুষ্ঠানের স্থান
          </motion.h2>

          <motion.p
            className="location-support"
            lang="bn"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.6, delay: 0.25, ease: SILK_EASE }}
          >
            আপনাদের উপস্থিতিতে আমাদের আনন্দ আরও পূর্ণতা পাবে।
          </motion.p>

          {/* Optional editable venue details from src/data/eventConfig.js */}
          {hasVenue && (
            <motion.div
              className="location-venue"
              lang="bn"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.56, delay: 0.3, ease: SILK_EASE }}
            >
              {config.venueName ? (
                <p className="location-venue__name">{config.venueName}</p>
              ) : null}
              {config.venueAddress ? (
                <p className="location-venue__address">{config.venueAddress}</p>
              ) : null}
            </motion.div>
          )}

          {/* Fixed Map Container — renders official interactive Google Maps iframe when verified embed URL is configured */}
          <motion.div
            className="location-map-frame"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.72, delay: 0.32, ease: SILK_EASE }}
          >
            {embedUrl ? (
              <iframe
                className="location-map-iframe"
                src={embedUrl}
                title="গুগল ম্যাপে অনুষ্ঠানের স্থান"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                onError={() => setEmbedFailed(true)}
              />
            ) : (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-map-preview"
                aria-label="গুগল ম্যাপে অনুষ্ঠানের চিহ্নিত স্থানটি খুলুন"
              >
                <svg
                  className="location-map-preview__grid"
                  viewBox="0 0 480 280"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="inv-map-grid"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="rgba(182, 135, 45, 0.16)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="480" height="280" fill="#fbf0d9" />
                  <rect width="480" height="280" fill="url(#inv-map-grid)" />
                  <path
                    d="M-10 218 C 80 185, 165 205, 240 146 C 315 86, 390 105, 495 58"
                    fill="none"
                    stroke="rgba(255, 250, 238, 0.92)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-10 218 C 80 185, 165 205, 240 146 C 315 86, 390 105, 495 58"
                    fill="none"
                    stroke="rgba(199, 154, 59, 0.34)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M95 -10 C 115 80, 178 120, 240 146 C 300 172, 338 220, 365 290"
                    fill="none"
                    stroke="rgba(255, 250, 238, 0.85)"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M180 290 C 195 235, 215 190, 240 146"
                    fill="none"
                    stroke="rgba(255, 250, 238, 0.7)"
                    strokeWidth="6"
                  />
                  <circle cx="240" cy="146" r="34" fill="rgba(180, 38, 28, 0.08)" />
                  <circle cx="240" cy="146" r="18" fill="rgba(180, 38, 28, 0.14)" />
                </svg>

                <span className="location-map-preview__marker" aria-hidden="true">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="#b4261c"
                    stroke="#fffaf0"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s-7-6.2-7-11.2a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
                    <circle cx="12" cy="9.8" r="2.6" fill="#fffaf0" stroke="none" />
                  </svg>
                </span>

                <span className="location-map-preview__badge" lang="bn">
                  <span>গুগল ম্যাপে স্থান দেখুন</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            )}
          </motion.div>

          {/* Visible, readable, clickable Google Maps URL directly below the map */}
          <motion.div
            className="location-url-box"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.56, delay: 0.38, ease: SILK_EASE }}
          >
            <a
              href={destinationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-url-link"
            >
              {destinationUrl}
            </a>
          </motion.div>

          {/* Primary action row: পথনির্দেশ দেখুন + লোকেশন লিংক কপি করুন */}
          <motion.div
            className="location-actions"
            lang="bn"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.44, ease: SILK_EASE }}
          >
            <motion.a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-button location-button--primary"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span>পথনির্দেশ দেখুন</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyLink}
              className="location-button location-button--secondary"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              {copyStatus === 'copied' ? (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
              <span>লোকেশন লিংক কপি করুন</span>
            </motion.button>
          </motion.div>

          {/* Accessible clipboard feedback message */}
          <div className="location-feedback-slot" lang="bn" role="status" aria-live="polite">
            <AnimatePresence mode="wait">
              {copyStatus === 'copied' && (
                <motion.p
                  key="copied"
                  className="location-feedback location-feedback--success"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.24, ease: SILK_EASE }}
                >
                  লোকেশন লিংক সফলভাবে কপি হয়েছে!
                </motion.p>
              )}
              {copyStatus === 'error' && (
                <motion.p
                  key="error"
                  className="location-feedback location-feedback--error"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.24, ease: SILK_EASE }}
                >
                  স্বয়ংক্রিয়ভাবে কপি করা যায়নি। অনুগ্রহ করে উপরের লিংকটি নির্বাচন করে কপি করুন।
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Delicate traditional closing ornament */}
      <footer className="invitation-closing" aria-hidden="true">
        <ShankhaMotif
          className="invitation-closing__shankha"
          strokeColor="#b6872d"
          fillColor="rgba(255, 250, 240, 0.55)"
        />
        <span className="invitation-closing__line" />
        <LotusCrest
          variant="divider"
          className="invitation-closing__lotus"
          primaryColor="#c79a3b"
          accentColor="#b4261c"
          fillColor="#fffaf0"
        />
        <span className="invitation-closing__line" />
        <ShankhaMotif
          flipped
          className="invitation-closing__shankha"
          strokeColor="#b6872d"
          fillColor="rgba(255, 250, 240, 0.55)"
        />
      </footer>
    </section>
  )
}
