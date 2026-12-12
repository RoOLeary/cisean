import { cannedAnswers, loadingLabels } from '@/data/mock';
import { motion } from '@/theme';
import type { ChatSlice, Message, SliceCreator, Thread, ThreadId } from '../types';

let seq = 0;
const nextId = () => `m${Date.now().toString(36)}${(seq++).toString(36)}`;

const clock = () => {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const emptyThread: Thread = { messages: [], draft: '', busy: false, loadingLabel: null };

export const createChatSlice: SliceCreator<ChatSlice> = (set, get) => {
  const epochs: Record<ThreadId, number> = { support: 0, knowledge: 0 };

  const patch = (id: ThreadId, update: (t: Thread) => Partial<Thread>, action: string) =>
    set(
      (s) => ({ threads: { ...s.threads, [id]: { ...s.threads[id], ...update(s.threads[id]) } } }),
      undefined,
      action,
    );

  return {
    threads: { support: emptyThread, knowledge: emptyThread },

    setDraft: (id, draft) => patch(id, () => ({ draft }), 'chat/setDraft'),

    send: async (id, raw) => {
      const text = raw.trim();
      if (!text || get().threads[id].busy) return;
      const myEpoch = epochs[id];
      const isFirst = !get().threads[id].messages.some((m) => m.role === 'user');

      const userMsg: Message = { id: nextId(), role: 'user', text, at: clock() };
      const intro: Message[] = isFirst ? [{ id: nextId(), role: 'system', text: 'Today' }] : [];
      patch(
        id,
        (t) => ({
          messages: [...t.messages, ...intro, userMsg],
          draft: '',
          busy: true,
          loadingLabel: loadingLabels[id],
        }),
        'chat/send',
      );

      await wait(motion.replyDelayMs);
      if (myEpoch !== epochs[id]) return;

      const answers = cannedAnswers[id];
      const answered = get().threads[id].messages.filter((m) => m.role === 'assistant').length;
      const answer = answers[answered % answers.length];
      if (!answer) return;
      patch(
        id,
        (t) => ({
          messages: [
            ...t.messages.map((m) => (m.id === userMsg.id && m.role === 'user' ? { ...m, approved: true } : m)),
            { id: nextId(), role: 'assistant', at: clock(), ...answer },
          ],
          busy: false,
          loadingLabel: null,
        }),
        'chat/reply',
      );
    },

    askQuestion: (id, text) => {
      get().reset(id);
      void get().send(id, text);
    },

    reset: (id) => {
      epochs[id] += 1;
      patch(id, () => emptyThread, 'chat/reset');
    },
  };
};