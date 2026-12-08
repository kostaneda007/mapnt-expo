import { create } from 'zustand';
import { ExhibitionStand } from '../types';
interface ExpoState {
  isStarted: boolean;
  selectedStand: ExhibitionStand | null;
  cameraMode: 'fps' | 'topdown';
  showMinimap: boolean;
  showCatalog: boolean;
  playerPosition: [number, number, number];
  playerRotation: number;
  startExpo: () => void;
  selectStand: (s: ExhibitionStand | null) => void;
  setCameraMode: (m: 'fps' | 'topdown') => void;
  toggleMinimap: () => void;
  toggleCatalog: () => void;
  updatePlayer: (p: [number, number, number], r: number) => void;
}
export const useExpoStore = create<ExpoState>((set) => ({
  isStarted: false,
  selectedStand: null,
  cameraMode: 'fps',
  showMinimap: true,
  showCatalog: false,
  playerPosition: [0, 1.7, 20],
  playerRotation: 0,
  startExpo: () => set({ isStarted: true }),
  selectStand: (s) => set({ selectedStand: s }),
  setCameraMode: (m) => set({ cameraMode: m }),
  toggleMinimap: () => set((st) => ({ showMinimap: !st.showMinimap })),
  toggleCatalog: () => set((st) => ({ showCatalog: !st.showCatalog })),
  updatePlayer: (p, r) => set({ playerPosition: p, playerRotation: r }),
}));
