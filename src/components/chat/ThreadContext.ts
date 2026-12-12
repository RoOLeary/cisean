import { createContext, useContext } from 'react';

import type { ThreadId } from '@/store/types';

export const ThreadContext = createContext<ThreadId>('support');

export const useThreadId = () => useContext(ThreadContext);
