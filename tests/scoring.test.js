import { describe, expect, it } from 'vitest';
import { estimate, partOfNumber, scaleListening, scaleReading } from '../src/lib/scoring.js';

describe('scoring', () => {
  it('quy đổi ở hai đầu thang điểm', () => {
    expect(scaleListening(0, 100)).toBe(5);
    expect(scaleListening(100, 100)).toBe(495);
    expect(scaleReading(0, 100)).toBe(5);
    expect(scaleReading(100, 100)).toBe(495);
  });

  it('trả null khi phần đó không có câu nào', () => {
    expect(scaleListening(0, 0)).toBeNull();
    expect(estimate({ lc: 10, lt: 20 }).total).toBeNull();
  });

  it('nội suy và làm tròn tới 5', () => {
    expect(scaleListening(70, 100)).toBe(360);
    expect(scaleReading(65, 100)).toBe(300);
    expect(scaleListening(36, 52) % 5).toBe(0);
  });

  it('khoảng 70% Listening và 65% Reading là quanh mức 650', () => {
    const { l, r, total } = estimate({ lc: 70, lt: 100, rc: 65, rt: 100 });
    expect(l + r).toBe(total);
    expect(total).toBeGreaterThanOrEqual(650);
  });

  it('điểm tăng theo số câu đúng', () => {
    let prev = 0;
    for (let c = 0; c <= 100; c += 5) {
      const s = scaleReading(c, 100);
      expect(s).toBeGreaterThanOrEqual(prev);
      prev = s;
    }
  });

  it('đổi số câu ra part theo đề thật', () => {
    expect(partOfNumber(1)).toBe(1);
    expect(partOfNumber(31)).toBe(2);
    expect(partOfNumber(100)).toBe(4);
    expect(partOfNumber(146)).toBe(6);
    expect(partOfNumber(200)).toBe(7);
  });
});
