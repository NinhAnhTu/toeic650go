import { flattenSet } from '../content/indexer.js';
import { QUESTIONS } from '../content/index.js';
import { estimate } from './scoring.js';
import { toKey } from './dates.js';

// Chấm một lần làm bài trên web
export function gradeSet(set, answers, { startedAt, plays } = {}) {
  const results = [];
  const byPart = {};
  const byTag = {};
  let lc = 0;
  let lt = 0;
  let rc = 0;
  let rt = 0;
  for (const { q, group } of set.flat) {
    const choice = answers[q.id];
    const correct = choice === q.answer;
    results.push({ qid: q.id, part: group.part, tag: q.tag, choice: choice ?? null, correct });
    byPart[group.part] = byPart[group.part] ?? { correct: 0, total: 0 };
    byPart[group.part].total += 1;
    byTag[q.tag] = byTag[q.tag] ?? { correct: 0, total: 0 };
    byTag[q.tag].total += 1;
    if (correct) {
      byPart[group.part].correct += 1;
      byTag[q.tag].correct += 1;
    }
    if (group.part <= 4) {
      lt += 1;
      if (correct) lc += 1;
    } else {
      rt += 1;
      if (correct) rc += 1;
    }
  }
  const est = set.kind === 'review' ? null : estimate({ lc, lt, rc, rt });
  const attempt = {
    id: `a${Date.now().toString(36)}`,
    setId: set.id,
    title: set.title,
    kind: set.kind,
    day: set.day ?? null,
    step:
      set.step ??
      (set.kind === 'diagnostic' || set.kind === 'mock' ? 'test' : set.kind === 'review' ? 'review' : 'practice'),
    at: Date.now(),
    date: toKey(),
    answers,
    correct: lc + rc,
    total: set.total,
    listening: { correct: lc, total: lt },
    reading: { correct: rc, total: rt },
    byPart,
    byTag,
    est,
    durationSec: startedAt ? Math.round((Date.now() - startedAt) / 1000) : null,
    plays: plays ?? {},
  };
  return { attempt, results };
}

// Bộ đề tạm từ các câu sai chưa thuộc. Giữ nguyên audio, đoạn văn của nhóm câu.
export function buildMistakeSet(mistakes) {
  const open = Object.values(mistakes).filter((m) => !m.mastered && QUESTIONS[m.qid]);
  const wanted = new Set(open.map((m) => m.qid));
  const groups = [];
  const seen = new Set();
  const entries = open.map((m) => QUESTIONS[m.qid]).sort((a, b) => a.group.part - b.group.part || a.number - b.number);
  for (const { group } of entries) {
    if (seen.has(group.id)) continue;
    seen.add(group.id);
    // Part 6 giữ đủ câu để số chỗ trống khớp với đoạn văn
    const questions = group.part === 6 ? group.questions : group.questions.filter((q) => wanted.has(q.id));
    groups.push({ ...group, questions });
  }
  return flattenSet(
    { id: 'on-loi', title: 'Làm lại câu sai', kind: 'review', minutes: Math.max(5, open.length), groups },
    null
  );
}
