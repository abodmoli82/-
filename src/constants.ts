/**
 * IRON DISCIPLINE SYSTEM (IDS) - Rules & Constants
 */

export enum Level {
  BEGINNER = 'مبتدئ',
  FIGHTER = 'مقاتل',
  PRO = 'محترف',
  BEAST = 'وحش',
  LEGEND = 'أسطورة',
}

export const LEVEL_THRESHOLDS = [
  { level: Level.BEGINNER, min: 0, max: 100 },
  { level: Level.FIGHTER, min: 101, max: 300 },
  { level: Level.PRO, min: 301, max: 600 },
  { level: Level.BEAST, min: 601, max: 1000 },
  { level: Level.LEGEND, min: 1001, max: Infinity },
];

export const POINTS_CONFIG = {
  ATTENDANCE: {
    ON_TIME: 10,
    LATE: 5,
    ABSENT: -15,
  },
  PERFORMANCE: {
    COMPLETE: 10,
    PARTIAL: 5,
    WEAK: 0,
  },
  BONUS: {
    CARDIO: 5,
    ABS: 5,
    PROGRESS: 10,
  },
  STREAK_BONUS: {
    5: 20,
    10: 50,
    20: 100,
  },
};

export const PUNISHMENTS = {
  PHYSICAL: [
    '100 Push-ups',
    '100 Squats',
    '1 min Plank x 3',
  ],
  FINANCIAL: 500, // Rial for the wallet
};
