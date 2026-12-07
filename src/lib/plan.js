import { addDays, dayNumber, diffDays, toKey } from './dates.js';

/*
  Lộ trình co giãn: số ngày học = từ ngày bắt đầu tới ngày thi, tối thiểu 30.
  Ngày 1–30 theo kế hoạch gốc. Từ ngày 31 là vòng tăng cường theo Sổ lỗi.
*/
export const CORE_DAYS = 30;

export function totalDays(state) {
  return Math.max(CORE_DAYS, diffDays(state.startDate, state.examDate) + 1);
}

// Ngày học hiện tại, không giới hạn ở 30
export function currentDay(state, today = toKey()) {
  return Math.max(1, dayNumber(state.startDate, today));
}

export function daysLeft(state, today = toKey()) {
  return diffDays(today, state.examDate);
}

export function dateOfDay(state, n) {
  return addDays(state.startDate, n - 1);
}

// Dời ngày thi thêm n ngày, tính từ ngày thi cũ hoặc từ hôm nay nếu ngày thi đã qua
export function extendedExamDate(state, n, today = toKey()) {
  const base = state.examDate < today ? today : state.examDate;
  return addDays(base, n);
}
