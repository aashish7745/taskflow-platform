import { create } from 'zustand';
import { Id } from '../../convex/_generated/dataModel';

export type User = {
  _id: Id<'users'>;
  email: string;
  name: string;
  avatarUrl?: string;
  role: 'admin' | 'member' | 'viewer';
  createdAt: number;
  lastActiveAt: number;
};

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));

