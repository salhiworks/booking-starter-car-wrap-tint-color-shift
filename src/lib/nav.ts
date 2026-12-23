/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#finish', label: 'Film' },
  { href: '#tint', label: 'Tint' },
  { href: '#prices', label: 'Prices' },
  { href: '#wrap', label: 'The wrap' },
  { href: '#care', label: 'Care' },
  { href: '#visit', label: 'Visit' },
];
