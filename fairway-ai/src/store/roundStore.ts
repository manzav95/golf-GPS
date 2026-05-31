import { create } from 'zustand';
import { Round, HoleScore } from '../types/round';
import { mockRounds, mockActiveRound } from '../mock/rounds';

interface RoundState {
  rounds: Round[];
  activeRound: Round | null;
  currentHoleNumber: number;
  isRoundActive: boolean;
  startRound: (courseId: string, courseName: string, courseCity: string) => void;
  endRound: () => void;
  updateScore: (holeNumber: number, updates: Partial<HoleScore>) => void;
  goToHole: (holeNumber: number) => void;
  nextHole: () => void;
  prevHole: () => void;
}

export const useRoundStore = create<RoundState>((set, get) => ({
  rounds: mockRounds,
  activeRound: null,
  currentHoleNumber: 1,
  isRoundActive: false,

  startRound: (courseId, courseName, courseCity) => {
    const newRound: Round = {
      ...mockActiveRound,
      id: `round-${Date.now()}`,
      courseId,
      courseName,
      courseCity,
      startedAt: new Date().toISOString(),
    };
    set({ activeRound: newRound, currentHoleNumber: 1, isRoundActive: true });
  },

  endRound: () => {
    const { activeRound, rounds } = get();
    if (!activeRound) return;
    const completed: Round = {
      ...activeRound,
      completedAt: new Date().toISOString(),
      status: 'completed',
      totalScore: activeRound.scores.reduce((sum, s) => sum + (s.score ?? 0), 0),
      totalPutts: activeRound.scores.reduce((sum, s) => sum + (s.putts ?? 0), 0),
    };
    set({ rounds: [completed, ...rounds], activeRound: null, isRoundActive: false, currentHoleNumber: 1 });
  },

  updateScore: (holeNumber, updates) => {
    set((state) => {
      if (!state.activeRound) return state;
      const scores = state.activeRound.scores.map((s) =>
        s.holeNumber === holeNumber ? { ...s, ...updates } : s
      );
      return { activeRound: { ...state.activeRound, scores } };
    });
  },

  goToHole: (holeNumber) => {
    if (holeNumber >= 1 && holeNumber <= 18) {
      set({ currentHoleNumber: holeNumber });
    }
  },

  nextHole: () => {
    const { currentHoleNumber } = get();
    if (currentHoleNumber < 18) set({ currentHoleNumber: currentHoleNumber + 1 });
  },

  prevHole: () => {
    const { currentHoleNumber } = get();
    if (currentHoleNumber > 1) set({ currentHoleNumber: currentHoleNumber - 1 });
  },
}));
