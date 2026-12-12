import type { StateCreator } from 'zustand';

export type Confidence = 'high' | 'medium' | 'low';

export type UserMessage = { id: string; role: 'user'; text: string; at: string; approved?: boolean };
export type AssistantMessage = {
  id: string;
  role: 'assistant';
  title?: string;
  text: string;
  confidence?: Confidence;
  source?: string;
  at: string;
};
export type SystemMessage = { id: string; role: 'system'; text: string; success?: boolean };
export type Message = UserMessage | AssistantMessage | SystemMessage;

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  categoryId: string;
  badge?: string;
  rating: number;
  /** Remote image URL when catalog media is available. */
  imageUrl?: string;
};

export type Category = { id: string; label: string; emoji: string };

export type PromoSlide = { id: string; title: string; subtitle: string; cta: string; tone: 'ink' | 'accent' };

export type CatalogSlice = {
  categories: Category[];
  products: Product[];
  promos: PromoSlide[];
  selectedCategoryId: string | null;
  setCategory: (id: string | null) => void;
  cartCount: number;
  /** Items in the bag keyed by product id. */
  cartLines: Record<string, number>;
  /** Browse surfaces — add line at qty 1 or remove the line entirely. */
  toggleCartItem: (productId: string) => void;
  /** Cart screen — increment quantity for an existing line. */
  addToCart: (productId: string) => void;
  setCartLineQty: (productId: string, qty: number) => void;
  clearCart: () => void;
};

export type ThreadId = 'support' | 'knowledge';

export type Thread = {
  messages: Message[];
  draft: string;
  busy: boolean;
  loadingLabel: string | null;
};

export type ChatSlice = {
  threads: Record<ThreadId, Thread>;
  setDraft: (thread: ThreadId, text: string) => void;
  send: (thread: ThreadId, text: string) => Promise<void>;
  askQuestion: (thread: ThreadId, text: string) => void;
  reset: (thread: ThreadId) => void;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  memberSince: string;
};

export type AuthSlice = {
  session: AuthUser | null;
  authBusy: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => void;
  updateProfile: (patch: { name: string; role?: string }) => Promise<{ ok: boolean; error?: string }>;
};

export type PrefsSlice = {
  notifyAnswers: boolean;
  notifyPromos: boolean;
  darkMode: boolean;
  reduceMotion: boolean;
  setPref: (key: BooleanPref, value: boolean) => void;
};

export type BooleanPref = 'notifyAnswers' | 'notifyPromos' | 'darkMode' | 'reduceMotion';

export type FeedbackSlice = {
  usefulVotes: Record<string, boolean>;
  voteUseful: (thread: ThreadId, msgId: string) => void;
};

export type StoreState = CatalogSlice & ChatSlice & AuthSlice & PrefsSlice & FeedbackSlice;

export type SliceCreator<T> = StateCreator<
  StoreState,
  [['zustand/devtools', never], ['zustand/persist', unknown]],
  [],
  T
>;