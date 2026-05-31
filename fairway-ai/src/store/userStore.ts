import { create } from 'zustand';
import { Club } from '../types/user';
import { mockClubs, mockUser, mockHandicapHistory, mockUserStats } from '../mock/user';

interface UserState {
  handicapIndex: number;
  clubs: Club[];
  handicapHistory: Array<{ date: string; handicap: number }>;
  stats: typeof mockUserStats;
  setHandicap: (handicap: number) => void;
  updateClub: (club: Club) => void;
  addClub: (club: Club) => void;
  removeClub: (clubId: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  handicapIndex: mockUser.handicapIndex,
  clubs: mockClubs,
  handicapHistory: mockHandicapHistory,
  stats: mockUserStats,

  setHandicap: (handicap) => set({ handicapIndex: handicap }),

  updateClub: (updated) =>
    set((state) => ({
      clubs: state.clubs.map((c) => (c.id === updated.id ? updated : c)),
    })),

  addClub: (club) =>
    set((state) => ({ clubs: [...state.clubs, club] })),

  removeClub: (clubId) =>
    set((state) => ({ clubs: state.clubs.filter((c) => c.id !== clubId) })),
}));
