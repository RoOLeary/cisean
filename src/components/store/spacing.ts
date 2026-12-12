import { space } from '@/theme';

export const STORE_H_PAD = space.lg;

/** Gap between product tiles in grids and horizontal product carousels. */
export const STORE_ITEM_GAP = space.xs;

/** Vertical rhythm between store home blocks (header, promo, sections, carousels). */
export const STORE_BLOCK_GAP = space.lg;

export const PRODUCT_CAROUSEL_CARD_WIDTH = 156;

/** Pull quick-add control up/out so it sits on the tile corner, not inside the image. */
export const PRODUCT_TILE_CART_OFFSET = { top: -space.md, right: -space.md };

/** Keep quick-add above thumb, card chrome, and neighbouring tiles. */
export const PRODUCT_TILE_CART_Z_INDEX = 100;

/** Reserve space for negative cart offset (top bleed in grids / carousels). */
export const PRODUCT_TILE_CART_BLEED = space.md;