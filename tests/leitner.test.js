import { describe, expect, it } from 'vitest';
import { INTERVALS, isDue, review, vocabKey } from '../src/lib/leitner.js';

describe('leitner', () => {
  const today = '2026-12-07';

  it('thẻ mới luôn đến hạn', () => {
    expect(isDue(undefined, today)).toBe(true);
  });

  it('nhớ thì lên hộp và dời ngày ôn theo hộp', () => {
    const c1 = review(undefined, true, today);
    expect(c1).toMatchObject({ box: 1, due: '2026-12-08', seen: 1 });
    const c2 = review(c1, true, today);
    expect(c2.box).toBe(2);
    expect(c2.due).toBe('2026-12-09');
    expect(isDue(c2, today)).toBe(false);
  });

  it('không vượt quá hộp 5', () => {
    const card = review({ box: 5, seen: 9 }, true, today);
    expect(card.box).toBe(5);
    expect(card.due).toBe('2026-12-21');
    expect(INTERVALS[5]).toBe(14);
  });

  it('quên thì về hộp 1 và ôn lại ngay', () => {
    const card = review({ box: 4, seen: 3 }, false, today);
    expect(card).toMatchObject({ box: 1, due: today, seen: 4 });
    expect(isDue(card, today)).toBe(true);
  });

  it('khóa từ không phân biệt hoa thường', () => {
    expect(vocabKey(1, 'Agenda')).toBe('d1:agenda');
  });
});
