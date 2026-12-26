/**
 * Central Event Configuration
 *
 * Single source of truth for the confirmed Annaprashan event date, time,
 * timezone, and Google Maps destination. CountdownSection and LocationSection
 * both read from this file so dates and URLs are never duplicated.
 */
export const eventConfig = {
  eventName: 'শুভ অন্নপ্রাশন',
  // Confirmed: 10 January 2027, 1:00 PM Indian Standard Time (Asia/Kolkata, UTC+05:30)
  eventDate: '2027-01-10T13:00:00+05:30',
  timeZone: 'Asia/Kolkata',
  locationUrl: 'https://maps.app.goo.gl/FjFzfjncCU8ffnax6?g_st=ac',
  // Optional direct full Google Maps URL (https://www.google.com/maps/place/...)
  // Use this if maps.app.goo.gl times out on certain mobile networks/ISPs.
  directionsUrl: '',
  // Paste the official Google Maps "Share -> Embed a map" iframe src URL here
  // (e.g. "https://www.google.com/maps/embed?pb=...") to activate the live interactive map.
  locationEmbedUrl: '',
  countdownEnabled: true,

  // Optional editable venue details (leave empty until you add your own)
  venueName: '',
  venueAddress: '',
}

/** Convert ASCII digits 0–9 to Bengali numerals ০–৯ */
export function toBengaliNumerals(value) {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
  return String(value).replace(/[0-9]/g, (d) => digits[Number(d)])
}

/** Format confirmed event date in Bengali using Asia/Kolkata timezone */
export function formatEventDateBn(isoString = eventConfig.eventDate, timeZone = eventConfig.timeZone) {
  try {
    const date = new Date(isoString)
    if (Number.isNaN(date.getTime())) return ''
    return new Intl.DateTimeFormat('bn-IN', {
      timeZone,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  } catch {
    return ''
  }
}

/** Format confirmed event time in pure Bengali using Asia/Kolkata timezone */
export function formatEventTimeBn(isoString = eventConfig.eventDate, timeZone = eventConfig.timeZone) {
  try {
    const date = new Date(isoString)
    if (Number.isNaN(date.getTime())) return ''
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date)
    const hour24 = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24
    const minute = parts.find((p) => p.type === 'minute')?.value ?? '00'
    const period =
      hour24 < 4
        ? 'রাত'
        : hour24 < 12
          ? 'সকাল'
          : hour24 < 15
            ? 'দুপুর'
            : hour24 < 18
              ? 'বিকেল'
              : hour24 < 20
                ? 'সন্ধ্যা'
                : 'রাত'
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
    return `${period} ${toBengaliNumerals(hour12)}:${toBengaliNumerals(minute)}`
  } catch {
    return ''
  }
}
