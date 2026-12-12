import type { FeedbackSlice, SliceCreator, ThreadId } from '../types';

export const createFeedbackSlice: SliceCreator<FeedbackSlice> = (set) => ({
  usefulVotes: {},
  voteUseful: (thread: ThreadId, msgId: string) =>
    set(
      (s) => ({
        usefulVotes: { ...s.usefulVotes, [`${thread}:${msgId}`]: true },
      }),
      undefined,
      'feedback/voteUseful',
    ),
});