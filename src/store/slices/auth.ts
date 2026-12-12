import type { AuthSlice, AuthUser, SliceCreator } from '../types';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function nameFromEmail(email: string) {
  const local = email.split('@')[0]?.trim() || 'Member';
  return local.toLowerCase() === 'demo' ? 'Rónán' : local;
}

const demoUser = (email: string, name?: string): AuthUser => ({
  id: 'user_demo',
  email: email.trim().toLowerCase(),
  name: name?.trim() || nameFromEmail(email),
  role: 'Member',
  memberSince: '2026',
});

export const createAuthSlice: SliceCreator<AuthSlice> = (set, get) => ({
  session: null,
  authBusy: false,

  signIn: async (email, password) => {
    const e = email.trim();
    const p = password.trim();
    if (!e || !p) return { ok: false, error: 'Enter your email and password.' };
    if (p.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    set({ authBusy: true }, undefined, 'auth/signIn/start');
    await wait(900);
    const session = demoUser(e);
    if (e.includes('press')) session.role = 'Press';
    set({ session, authBusy: false }, undefined, 'auth/signIn/done');
    return { ok: true };
  },

  signUp: async (name, email, password) => {
    const e = email.trim();
    const p = password.trim();
    if (!name.trim()) return { ok: false, error: 'Add your name.' };
    if (!e || !p) return { ok: false, error: 'Enter email and password.' };
    if (p.length < 8) return { ok: false, error: 'Use at least 8 characters for a password.' };
    set({ authBusy: true }, undefined, 'auth/signUp/start');
    await wait(1100);
    const session = demoUser(e, name);
    if (e.includes('press')) session.role = 'Press';
    set({ session, authBusy: false }, undefined, 'auth/signUp/done');
    return { ok: true };
  },

  requestPasswordReset: async (email) => {
    const e = email.trim();
    if (!e) return { ok: false, error: 'Enter the email for your account.' };
    set({ authBusy: true }, undefined, 'auth/reset/start');
    await wait(800);
    set({ authBusy: false }, undefined, 'auth/reset/done');
    return { ok: true };
  },

  signOut: () => set({ session: null }, undefined, 'auth/signOut'),

  updateProfile: async ({ name, role }) => {
    const session = get().session;
    if (!session) return { ok: false, error: 'Sign in to edit your profile.' };
    const trimmed = name.trim();
    if (!trimmed) return { ok: false, error: 'Name is required.' };
    set({ authBusy: true }, undefined, 'auth/profile/start');
    await wait(650);
    set(
      {
        session: {
          ...session,
          name: trimmed,
          role: role?.trim() || session.role,
        },
        authBusy: false,
      },
      undefined,
      'auth/profile/done',
    );
    return { ok: true };
  },
});