import React from 'react';
import { TONES } from '../../utils/tones';

/**
 * The one icon-tile format used across the site: a 44px rounded square with a soft tinted
 * background and the two-tone icon in that tone's colour. It does not change on hover or when
 * selected. Pick the colour with `tone` (a key of TONES: primary, blue, green, yellow, red, teal,
 * orange, pink, grey). `children` are drawn on top (e.g. a small status badge in a corner).
 */
export default function IconTile({ icon: Icon, tone = 'primary', className = '', children }) {
  return (
    <span
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${(TONES[tone] || TONES.primary).icon} ${className}`}
    >
      <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
      {children}
    </span>
  );
}
