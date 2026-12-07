import { describe, expect, it } from 'vitest';
import { currentDay, daysLeft, extendedExamDate, totalDays } from '../src/lib/plan.js';
import { ROADMAP, roadmapFor, weeksFor } from '../src/content/roadmap.js';

const plan = (startDate, examDate) => ({ startDate, examDate });

describe('lộ trình co giãn', () => {
  it('tối thiểu 30 ngày, dài ra khi ngày thi xa hơn', () => {
    expect(totalDays(plan('2026-12-01', '2026-12-20'))).toBe(30);
    expect(totalDays(plan('2026-12-01', '2026-12-30'))).toBe(30);
    expect(totalDays(plan('2026-12-01', '2027-01-14'))).toBe(45);
  });

  it('ngày hiện tại không bị chặn ở 30', () => {
    const s = plan('2026-11-01', '2026-11-30');
    expect(currentDay(s, '2026-12-05')).toBe(35);
    expect(daysLeft(s, '2026-12-05')).toBe(-5);
  });

  it('dời ngày thi tính từ hôm nay nếu ngày thi đã qua', () => {
    const s = plan('2026-11-01', '2026-11-30');
    expect(extendedExamDate(s, 14, '2026-12-05')).toBe('2026-12-19');
    expect(extendedExamDate(plan('2026-11-01', '2026-12-10'), 7, '2026-12-05')).toBe('2026-12-17');
  });

  it('lộ trình 30 ngày giữ nguyên kế hoạch gốc', () => {
    for (let n = 1; n <= 30; n += 1) expect(roadmapFor(n, 30)).toEqual(ROADMAP.find((r) => r.day === n));
    expect(roadmapFor(31, 30)).toBeNull();
    expect(weeksFor(30)).toHaveLength(4);
  });

  it('ngày 31 trở đi là vòng tăng cường lặp 7 ngày, ngày cuối là ngày thi', () => {
    const d31 = roadmapFor(31, 45);
    const d38 = roadmapFor(38, 45);
    expect(d31.boost).toBe(true);
    expect(d38.title).toBe(d31.title);
    expect(roadmapFor(36, 45).milestone).toBe(true);
    expect(roadmapFor(44, 45).title).toMatch(/Học nhẹ/);
    expect(roadmapFor(45, 45)).toMatchObject({ title: 'Ngày thi', milestone: true });
  });

  it('chia tuần phủ kín mọi ngày, không có tuần cụt', () => {
    for (const total of [31, 37, 38, 45, 60]) {
      const weeks = weeksFor(total);
      const days = weeks.flatMap((w) => Array.from({ length: w.to - w.from + 1 }, (_, i) => w.from + i));
      expect(days).toEqual(Array.from({ length: total }, (_, i) => i + 1));
      const last = weeks[weeks.length - 1];
      if (total > 30) expect(last.to - last.from + 1).toBeGreaterThanOrEqual(4);
    }
  });
});
