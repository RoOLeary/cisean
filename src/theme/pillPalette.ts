import type { ColorPalette } from './appearance';

export type PillVariant = 'primary' | 'outline' | 'blueOutline' | 'ghostNavy';

export function pillPalette(c: ColorPalette): Record<PillVariant, { bg: string; fg: string; ring: string; pressed: string }> {
  return {
    primary: { bg: c.orange, fg: '#fafafa', ring: c.orange, pressed: c.orangeDark },
    outline: { bg: c.white, fg: c.navy, ring: c.line, pressed: c.tint },
    blueOutline: { bg: c.white, fg: c.blue, ring: c.blueRing, pressed: c.blueLight },
    ghostNavy: { bg: c.transparent, fg: c.navy, ring: c.navy, pressed: c.tint },
  };
}