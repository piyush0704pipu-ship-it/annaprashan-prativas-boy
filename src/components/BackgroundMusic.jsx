import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './BackgroundMusic.css'

const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/ganesh-flute.mp3`
const TARGET_VOLUME = 0.4 // Gentle 40% background music level
const SILK_EASE = [0.22, 1, 0.36, 1]

/**
 * Persistent Background Devotional Flute Player (no welcome popup).
 *
 * Mounted outside <AnimatePresence> in App.jsx so the <audio> element stays
 * alive continuously while guests open the envelope, replay, or scroll through
 * every section. Playback starts immediately when the visitor clicks the red
 * envelope (via the exposed ref `start()` method).
 */
export function BackgroundMusic({ ref }) {
  const audioRef = useRef(null)
  const shouldPlayRef = useRef(false)
  const userPausedRef = useRef(false)
  const shouldReduceMotion = useReducedMotion()

  const [isPlaying, setIsPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)

  const applyVolume = (audio) => {
    try {
      audio.volume = TARGET_VOLUME
    } catch {
      // iOS Safari treats HTMLAudioElement.volume as read-only; ignore safely
    }
  }

  const attemptPlay = () => {
    const audio = audioRef.current
    if (!audio) return
    applyVolume(audio)
    if (hasError) {
      audio.load()
      setHasError(false)
    }
    const playPromise = audio.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true)
          setHasError(false)
        })
        .catch(() => {
          // Browser blocked playback or transient failure — retry silently on next gesture
          setIsPlaying(false)
        })
    } else if (!audio.paused) {
      setIsPlaying(true)
    }
  }

  // Expose synchronous `start()` method triggered directly from the envelope click handler
  useImperativeHandle(ref, () => ({
    start() {
      userPausedRef.current = false
      shouldPlayRef.current = true
      const audio = audioRef.current
      if (!audio) return
      if (!audio.paused && !audio.ended) return
      attemptPlay()
    },
  }))

  // Audio element lifecycle & silent retry on next user interaction if needed
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    applyVolume(audio)

    const onPlay = () => {
      setIsPlaying(true)
      setHasError(false)
    }
    const onPause = () => {
      setIsPlaying(false)
    }
    const onError = () => {
      setIsPlaying(false)
      setHasError(true)
    }
    const onLoadedMetadata = () => applyVolume(audio)

    const retryOnInteraction = (event) => {
      // Never auto-resume if the visitor explicitly paused or is tapping the toggle button
      if (!shouldPlayRef.current || userPausedRef.current) return
      if (event?.target?.closest?.('.music-fab')) return
      if (!audio.paused && !audio.ended) return
      applyVolume(audio)
      const p = audio.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => {})
      }
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    window.addEventListener('pointerdown', retryOnInteraction, { passive: true })
    window.addEventListener('keydown', retryOnInteraction, { passive: true })

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      window.removeEventListener('pointerdown', retryOnInteraction)
      window.removeEventListener('keydown', retryOnInteraction)
    }
  }, [])

  const handleToggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused && !audio.ended) {
      userPausedRef.current = true
      shouldPlayRef.current = false
      audio.pause()
      setIsPlaying(false)
    } else {
      userPausedRef.current = false
      shouldPlayRef.current = true
      attemptPlay()
    }
  }

  return (
    <>
      {/* Persistent HTML5 audio element — never remounted across sections */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Compact Floating Traditional Bengali Music Toggle Button */}
      <motion.div
        className="music-fab-wrap"
        lang="bn"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35, ease: SILK_EASE }}
      >
        <motion.button
          type="button"
          className={`music-fab ${isPlaying ? 'music-fab--playing' : 'music-fab--paused'} ${hasError ? 'music-fab--error' : ''}`}
          onClick={handleToggleMusic}
          aria-label={
            hasError
              ? 'সঙ্গীত পুনরায় চালু করতে চাপুন'
              : isPlaying
                ? 'সঙ্গীত বন্ধ করুন'
                : 'সঙ্গীত চালু করুন'
          }
          aria-pressed={isPlaying}
          title={
            hasError
              ? 'সঙ্গীত পাওয়া যায়নি — পুনরায় চেষ্টা করুন'
              : isPlaying
                ? 'সঙ্গীত বন্ধ করুন'
                : 'সঙ্গীত চালু করুন'
          }
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        >
          {isPlaying && !shouldReduceMotion && (
            <span className="music-fab__halo" aria-hidden="true" />
          )}
          <span className="music-fab__ring" aria-hidden="true" />
          <span
            className={`music-fab__icon-disc ${isPlaying ? 'music-fab__icon-disc--spinning' : ''}`}
            aria-hidden="true"
          >
            {isPlaying ? (
              /* Playing musical note icon */
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V6l11-2v12" />
                <circle cx="6.5" cy="18" r="2.5" fill="currentColor" fillOpacity="0.18" />
                <circle cx="17.5" cy="16" r="2.5" fill="currentColor" fillOpacity="0.18" />
              </svg>
            ) : (
              /* Muted/paused musical note icon */
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V6l11-2v12" opacity="0.65" />
                <circle cx="6.5" cy="18" r="2.5" opacity="0.65" />
                <circle cx="17.5" cy="16" r="2.5" opacity="0.65" />
                <line x1="3" y1="3" x2="21" y2="21" strokeWidth="2.1" />
              </svg>
            )}
          </span>
        </motion.button>
      </motion.div>
    </>
  )
}
