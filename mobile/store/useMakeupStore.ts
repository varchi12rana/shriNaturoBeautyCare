import { create } from 'zustand';

export type LookType = 'natural' | 'bridal' | 'indian' | 'party' | 'glam' | 'luxury' | null;

export interface GameState {
  activeLook: LookType;
  makeupProgress: number; // Used for "Transformation Score"
  
  applyLook: (look: LookType) => void;
  resetGame: () => void;
}

export const useMakeupStore = create<GameState>((set) => ({
  activeLook: null,
  makeupProgress: 0,

  applyLook: (look) => {
    let progress = 0;
    if (look === 'natural') progress = 85;
    if (look === 'bridal') progress = 92;
    if (look === 'indian') progress = 96;
    if (look === 'party') progress = 95;
    if (look === 'glam') progress = 98;
    if (look === 'luxury') progress = 100;

    set({ 
      activeLook: look,
      makeupProgress: progress
    });
  },

  resetGame: () => set({ 
    activeLook: null,
    makeupProgress: 0
  }),
}));
