/**
 * Traditional Bengali Annaprashan Invitation Configuration
 *
 * Fixed Bengali headings/labels (INVITATION_LABELS) are kept separate from
 * editable personal information (INVITATION_DATA).
 *
 * Add your own Bengali (or English) Unicode text to any field inside
 * INVITATION_DATA below — the invitation card renders it automatically inside
 * the matching ornate frame with no animation or layout changes required.
 */

export const INVITATION_LABELS = {
  // Area A — Top central heading (between hanging lamps)
  topHeadingEyebrow: 'শুভ',
  topHeadingMain: ' অন্নপ্রাশনের',
  topSubheading: 'সাদর নিমন্ত্রণ',

  // Area B — Large ornate golden frame on the right
  babyFrameTop: 'আমাদের আদরের অনুভব',
  babyFrameBottom: 'অন্নপ্রাশন',

  // Area C — Crimson horizontal frame
  dateLabel: 'অনুষ্ঠানের তারিখ',


  // Area D — Small golden location frame
  locationLabel: 'অনুষ্ঠানের স্থান',

  // Area E — Three separate family-information boxes
  fatherLabel: 'বাবা',
  motherLabel: 'মা',
  grandfatherLabel: 'ঠাকুরদা',
  grandmotherLabel: 'ঠাকুমা',
  maternalGrandfatherLabel: 'দাদু',
  maternalGrandmotherLabel: 'দিদা',

  // Area F — Large bottom blessing frame heading
  blessingHeading: 'সাদর আমন্ত্রণ',
}

export const INVITATION_DATA = {
  // Optional short invitation note inside top central area (below heading)
  invitationMessage: 'এই আনন্দঘন শুভক্ষণে আপনাদের সাদর আমন্ত্রণ জানাই।।',

  // Area B — Prominent baby name between "আমাদের আদরের" and "অন্নপ্রাশন"
  babyName: 'অনুভব-এর',

  // Area C — Event date & day inside crimson horizontal frame
  eventDate: '২৫ শে পৌষ',
  eventDay: 'রবিবার',

  // Area D — Event venue/address inside small golden frame
  eventLocation: '"রাধেশ্যাম ভবন"',

  // Area E — Personal family member names (kept empty until added)
  fatherName: 'শ্রী বিভাস মাইতি',
  motherName: 'শ্রীমতি প্রতিভা মাইতি',
  grandfatherName: 'স্বর্গীয় শশাঙ্কশেখর মাইতি',
  grandmotherName: 'শ্রীমত্যা মালতী মাইতি',
  maternalGrandfatherName: 'শ্রী প্রবীর কুমার মাইতি',
  maternalGrandmotherName: 'শ্রীমতি কাবেরী মাইতি',

  // Area F — Main blessing message inside large bottom frame
  blessingMessage: 'মহাশয়/মহাশয়া, আগামী ১০ই জানুয়ারি, ২০২৭, রবিবার আমার পৌত্র অনুভব (নীল)-এর শুভ অন্নপ্রাশন উপলক্ষে আপনাকে/আপনাদের সপরিবারে সাদর আমন্ত্রণ জানাই।',


}

/**
 * Self-hosted Bengali typography & traditional ink palette
 * (@fontsource fonts bundled locally for reliable QR-code & Vercel loading).
 */
export const INVITATION_STYLE = {
  headingFont: 'var(--font-calligraphy)', // Self-hosted 'Galada'
  bodyFont: 'var(--font-display)',        // Self-hosted 'Noto Serif Bengali'
  uiFont: 'var(--font-ui)',               // Self-hosted 'Hind Siliguri'
  inkColor: '#6b140f',                    // Deep traditional maroon
  accentInkColor: '#871710',              // Rich vermilion-red accent
  goldAccentColor: '#a87b22',             // Antique gold flourish ink
  lightInkColor: '#fff4d4',               // Warm cream-gold text for red banner
}


