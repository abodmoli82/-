/**
 * IRON DISCIPLINE SYSTEM (IDS) - Type Definitions
 */

import { Level } from './constants';

export interface Session {
  id: string;
  date: string;
  attended: boolean;
  late: boolean;
  performance: 'complete' | 'partial' | 'weak';
  bonuses: {
    cardio: boolean;
    abs: boolean;
    progress: boolean;
  };
  score: number;
  note?: string;
  punishmentApplied?: string | null;
}

export interface Player {
  id: string;
  name: string;
  points: number;
  streak: number;
  level: Level;
  history: Session[];
}

export interface SystemState {
  players: Record<string, Player>;
  wallet: number; // Total penalty pool
  lastUpdated: string;
}
