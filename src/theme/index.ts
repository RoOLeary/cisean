export * from './appearance';
export { pillPalette, type PillVariant } from './pillPalette';
export {
  avatarSize,
  brand,
  card,
  font,
  icon,
  motion,
  radius,
  shadowCard,
  size,
  space,
  type,
} from './tokens';

/** Converts a `#rrggbb` token into an rgba string with the given alpha. */
export function withAlpha(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return hex;
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => parseInt(h ?? '0', 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
