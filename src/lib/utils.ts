import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for tailwind class merging
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Calculate Level based on points
 */
import { LEVEL_THRESHOLDS, Level } from '../constants';

export function getLevelFromPoints(points: number): Level {
  const threshold = LEVEL_THRESHOLDS.find(t => points >= t.min && points <= t.max);
  return threshold ? threshold.level : Level.BEGINNER;
}

/**
 * Format date for display
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
