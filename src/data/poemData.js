/**
 * Editable Bengali Annaprashan Poem Configuration
 *
 * Edit lines, verses, signature, colours, spacing, or font size directly here —
 * BengaliPoemSection updates automatically without touching layout or animation code.
 */
export const POEM_CONFIG = {
  // Typography & colour styling (keep all Bengali glyphs as editable HTML text)
  style: {
    fontFamily: 'var(--font-calligraphy)', // Self-hosted 'Galada' calligraphy font
    textColor: '#8d1912',                  // Deep traditional vermilion-red ink
    signatureColor: '#7a1610',             // Warm deep reddish-brown signature
    fontSizeCqw: 2.82,                     // Fits comfortably between Ganesha & Baby
    signatureSizeCqw: 3.12,                // Slightly prominent signature
    lineHeight: 1.34,                      // Clear Bengali matras without vertical crowding
    stanzaGapEm: 0.46,                     // Balanced breathing space between verses
  },

  // Organized verses — exact wording, spelling, line order & punctuation preserved
  stanzas: [
    [
      'দুধ খেতে লাগেনা ভালো ',
      'ভাত খাব তাই',
      'আমার শুভ অন্নপ্রাশনে',
      'তোমাদের আসা চাই,',
    ],
    [
     '২৫ শে পৌষ শুভ দিনে',
      'আমাদের বাড়ী এসো,',
       'শুভাশীষ দিও আমারে ',
         'এই অনুরোধ রেখো।।',
    ],
  ],

  // Signature shown gracefully after the final verse
  signature: '—অনুভব ',
}

