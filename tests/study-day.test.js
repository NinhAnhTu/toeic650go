import { beforeAll, describe, expect, it } from 'vitest';
import { studyNow, toKey } from '../src/lib/dates.js';
import { targetsOf } from '../src/lib/scoring.js';
import { restartAt } from '../src/lib/plan.js';
import { activeDay, isDayDone, lastStudiedDay } from '../src/lib/analytics.js';
import { getDay, getSet, loadContent } from '../src/content/index.js';
import { gradeSet } from '../src/lib/grade.js';

beforeAll(() => loadContent());

describe('ngày học kéo dài tới 4 giờ sáng', () => {
  it('0h32 vẫn tính cho hôm trước, 4h là ngày mới', () => {
    expect(toKey(studyNow(new Date(2026, 11, 8, 0, 32)))).toBe('2026-12-07');
    expect(toKey(studyNow(new Date(2026, 11, 8, 3, 59)))).toBe('2026-12-07');
    expect(toKey(studyNow(new Date(2026, 11, 8, 4, 0)))).toBe('2026-12-08');
  });
});

describe('mục tiêu tùy chọn', () => {
  it('mặc định 650 chia 350 và 300', () => {
    expect(targetsOf({ settings: {} })).toEqual({ total: 650, l: 350, r: 300 });
  });

  it('mục tiêu khác vẫn cộng đúng tổng', () => {
    for (const total of [500, 700, 800, 900]) {
      const t = targetsOf({ settings: { target: total } });
      expect(t.l + t.r).toBe(total);
      expect(t.l).toBeGreaterThanOrEqual(t.r);
      expect(t.l).toBeLessThanOrEqual(495);
    }
  });
});

describe('học tiếp sau khi nghỉ', () => {
  it('đặt hôm nay là Ngày 2 thì dời ngày bắt đầu và ngày thi cùng số ngày', () => {
    const state = { startDate: '2026-12-07', examDate: '2027-01-05' };
    expect(restartAt(state, 2, '2026-12-10')).toEqual({ startDate: '2026-12-09', examDate: '2027-01-07' });
  });

  it('nhận ra ngày học gần nhất và ngày đang dở', () => {
    const state = { days: { 1: { opened: true, test: true, lesson: true, practice: true, vocab: true } } };
    expect(lastStudiedDay(state)).toBe(1);
    expect(isDayDone(state, getDay(1))).toBe(false);
    expect(activeDay(state)).toBe(1);
    expect(lastStudiedDay({ days: { 2: { opened: true } } })).toBe(0);
  });
});

describe('bước trong kế hoạch gắn với bộ đề', () => {
  it('nộp bộ Part 1 của Ngày 2 thì đánh dấu bước listen', () => {
    const set = getSet('d02-part1');
    expect(set.step).toBe('listen');
    expect(gradeSet(set, {}).attempt.step).toBe('listen');
    expect(gradeSet(getSet('d02-tense'), {}).attempt.step).toBe('practice');
  });
});
