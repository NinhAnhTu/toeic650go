import { ROADMAP } from './roadmap.js';
import { buildIndex } from './indexer.js';

// Mỗi file ./days/day-NN.js là một ngày học. Thêm file mới là ngày đó tự mở.
const modules = import.meta.glob('./days/day-*.js', { eager: true });

export const DAYS = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.day - b.day);

export const DAY_MAP = Object.fromEntries(DAYS.map((d) => [d.day, d]));

const index = buildIndex(DAYS);
export const SETS = index.sets;
export const QUESTIONS = index.questions;

export const getDay = (n) => DAY_MAP[n] ?? null;
export const getSet = (id) => SETS[id] ?? null;
export const roadmapOf = (n) => ROADMAP.find((r) => r.day === n);
export const availableDays = () => DAYS.map((d) => d.day);
