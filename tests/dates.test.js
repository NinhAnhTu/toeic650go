import { describe, expect, it } from 'vitest';
import { addDays, dayNumber, diffDays, formatClock, formatDate, streak } from '../src/lib/dates.js';

describe('dates', () => {
  it('cộng ngày qua tháng và qua năm', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28');
  });

  it('đếm khoảng cách và số thứ tự ngày', () => {
    expect(diffDays('2026-12-01', '2026-12-31')).toBe(30);
    expect(dayNumber('2026-12-01', '2026-12-01')).toBe(1);
    expect(dayNumber('2026-12-01', '2027-01-01')).toBe(32);
  });

  it('định dạng ngày và đồng hồ', () => {
    expect(formatDate('2027-01-05')).toBe('05/01/2027');
    expect(formatClock(75)).toBe('01:15');
    expect(formatClock(3725)).toBe('1:02:05');
  });

  it('chuỗi ngày học tính cả khi hôm nay chưa học', () => {
    const log = { '2026-12-04': 1, '2026-12-05': 1, '2026-12-06': 1 };
    expect(streak(log, '2026-12-06')).toBe(3);
    expect(streak(log, '2026-12-07')).toBe(3);
    expect(streak(log, '2026-12-08')).toBe(0);
  });
});
