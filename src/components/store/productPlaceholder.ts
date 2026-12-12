/** Neutral / red fills until real product media is wired. */
const PASTELS = [
  '#fef2f2',
  '#fee2e2',
  '#f5f5f5',
  '#e5e5e5',
  '#fecaca',
  '#fafafa',
  '#d4d4d4',
  '#fff1f2',
] as const;

const CATEGORY_PASTEL: Record<string, string> = {
  new: '#fee2e2',
  essentials: '#f5f5f5',
  gifts: '#fecaca',
  sale: '#fecaca',
};

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function productPlaceholderColor(productId: string, categoryId?: string): string {
  if (categoryId) {
    const byCategory = CATEGORY_PASTEL[categoryId];
    if (byCategory) return byCategory;
  }
  return PASTELS[hashId(productId) % PASTELS.length] ?? PASTELS[0];
}
