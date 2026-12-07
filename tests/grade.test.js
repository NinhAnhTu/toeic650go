import { beforeAll, describe, expect, it } from 'vitest';
import { getSet, loadContent } from '../src/content/index.js';
import { buildMistakeSet, gradeSet } from '../src/lib/grade.js';

beforeAll(() => loadContent());

describe('chấm bài', () => {
  it('đúng hết thì điểm tối đa của bộ đề', () => {
    const set = getSet('d01-diagnostic');
    const answers = Object.fromEntries(set.flat.map(({ q }) => [q.id, q.answer]));
    const { attempt, results } = gradeSet(set, answers);
    expect(attempt.correct).toBe(set.total);
    expect(results.every((r) => r.correct)).toBe(true);
    expect(attempt.est.total).toBe(990);
    expect(attempt.step).toBe('test');
    expect(attempt.listening.total + attempt.reading.total).toBe(set.total);
  });

  it('bỏ trống tính là sai và ghi theo part, chủ điểm', () => {
    const set = getSet('d01-wordform');
    const { attempt, results } = gradeSet(set, {});
    expect(attempt.correct).toBe(0);
    expect(results[0].choice).toBeNull();
    expect(attempt.byPart[5]).toEqual({ correct: 0, total: set.total });
    expect(attempt.est.total).toBeNull();
    expect(attempt.step).toBe('practice');
  });

  it('bộ ôn lỗi chỉ gồm câu sai chưa thuộc', () => {
    const set = getSet('d01-wordform');
    const [a, b] = set.flat.map(({ q }) => q.id);
    const review = buildMistakeSet({
      [a]: { qid: a, mastered: false },
      [b]: { qid: b, mastered: true },
      missing: { qid: 'khong-ton-tai', mastered: false },
    });
    expect(review.kind).toBe('review');
    expect(review.flat.map(({ q }) => q.id)).toEqual([a]);
    expect(gradeSet(review, {}).attempt.est).toBeNull();
  });
});
