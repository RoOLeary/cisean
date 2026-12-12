import type { Confidence, ThreadId } from '@/store/types';

export type Suggestion = { text: string; votes: number };

export const knowledgeSuggestions: Suggestion[] = [
  { text: 'What is your return window?', votes: 24 },
  { text: 'Do you ship internationally?', votes: 18 },
  { text: 'How do member perks work?', votes: 11 },
];

export const supportSuggestions: Suggestion[] = [
  { text: 'Track my latest order', votes: 16 },
  { text: 'Change delivery address', votes: 9 },
  { text: 'Help with a damaged item', votes: 14 },
];

export type CannedAnswer = { title: string; text: string; confidence: Confidence; source?: string };

const knowledgeAnswers: CannedAnswer[] = [
  {
    title: '30-day returns',
    text: 'Most items can be returned within 30 days in unused condition. Start a return from your order detail screen and we’ll email a prepaid label where eligible.',
    confidence: 'high',
    source: 'Help centre · Returns policy',
  },
  {
    title: 'Shipping regions',
    text: 'We ship to the EU, UK, and US. Duties may apply outside the EU. Express options appear at checkout when your address is supported.',
    confidence: 'medium',
    source: 'Help centre · Shipping',
  },
];

const supportAnswers: CannedAnswer[] = [
  {
    title: 'Order #10482 is on the way',
    text: 'Your package left the warehouse yesterday and should arrive Thursday. You’ll get SMS updates once the carrier scans it in your city.',
    confidence: 'high',
  },
  {
    title: 'Address changes after dispatch',
    text: 'If the order has shipped we can’t change the address, but the carrier may offer a redirect link in your tracking email. I can resend that link now.',
    confidence: 'medium',
  },
];

export const cannedAnswers: Record<ThreadId, CannedAnswer[]> = {
  support: supportAnswers,
  knowledge: knowledgeAnswers,
};

export const loadingLabels: Record<ThreadId, string> = {
  support: 'Checking your orders…',
  knowledge: 'Searching the help library…',
};