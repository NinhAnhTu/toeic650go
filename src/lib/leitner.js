import { addDays, toKey } from './dates.js';

// Hộp Leitner 1–5. Nhớ thì lên hộp, quên thì về hộp 1.
// Khoảng cách ôn (ngày) theo hộp mới:
export const INTERVALS = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 14 };

export function isDue(card, today = toKey()) {
  return !card || !card.due || card.due <= today;
}

export function review(card, remembered, today = toKey()) {
  const box = remembered ? Math.min(5, (card?.box ?? 0) + 1) : 1;
  return {
    box,
    due: remembered ? addDays(today, INTERVALS[box]) : today,
    seen: (card?.seen ?? 0) + 1,
    last: today,
  };
}

export const vocabKey = (day, word) => `d${day}:${word.toLowerCase()}`;
