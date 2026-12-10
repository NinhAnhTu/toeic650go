import { QUESTIONS, DAYS } from '../content/index.js';
import { TAGS, tagName, PART_NAMES } from '../content/tags.js';
import { LETTERS } from '../content/indexer.js';
import { dayNumber, formatDate, toKey } from './dates.js';
import { currentDay, totalDays } from './plan.js';
import { isDue, vocabKey } from './leitner.js';
import { TOEIC_PARTS, targetsOf } from './scoring.js';

// Các điểm có cả L và R: dùng cho biểu đồ "đường lên 650"
export function scorePoints(state) {
  const fromAttempts = state.attempts
    .filter((a) => a.est?.total)
    .map((a) => ({ date: a.date, total: a.est.total, l: a.est.l, r: a.est.r, label: a.title, source: 'web' }));
  const fromEts = state.ets
    .filter((e) => e.gradedAt && e.est?.total)
    .map((e) => ({ date: e.date, total: e.est.total, l: e.est.l, r: e.est.r, label: e.name, source: 'ets' }));
  return [...fromAttempts, ...fromEts]
    .map((p) => ({ ...p, day: dayNumber(state.startDate, p.date) }))
    .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? -1 : 1));
}

export function latestScore(state) {
  const pts = scorePoints(state);
  return pts[pts.length - 1] ?? null;
}

export function openMistakes(state) {
  return Object.values(state.mistakes).filter((m) => !m.mastered && QUESTIONS[m.qid]);
}

// Số lỗi theo chủ điểm, sắp xếp giảm dần
export function weakTags(state) {
  const counts = {};
  for (const m of openMistakes(state)) counts[m.tag] = (counts[m.tag] ?? 0) + 1;
  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, name: tagName(tag), count }))
    .sort((a, b) => b.count - a.count);
}

// Tỉ lệ đúng theo part, gộp mọi lần làm bài
export function partAccuracy(state) {
  const acc = {};
  for (const a of state.attempts) {
    for (const [part, v] of Object.entries(a.byPart ?? {})) {
      acc[part] = acc[part] ?? { correct: 0, total: 0 };
      acc[part].correct += v.correct;
      acc[part].total += v.total;
    }
  }
  return acc;
}

// Ngày đã làm xong mọi bước trong kế hoạch
export function isDayDone(state, day) {
  return Boolean(day?.plan?.length) && day.plan.every((p) => state.days[day.day]?.[p.step]);
}

// Ngày học gần nhất có ghi nhận bước nào đó (0 nếu chưa học gì)
export function lastStudiedDay(state) {
  return Object.entries(state.days)
    .filter(([, v]) => Object.entries(v ?? {}).some(([k, done]) => k !== 'opened' && done))
    .reduce((max, [d]) => Math.max(max, Number(d)), 0);
}

// Ngày đang học dở: ngày có nội dung gần nhất đã mở mà chưa xong, nếu không có thì ngày đã mở gần nhất
export function activeDay(state) {
  const opened = DAYS.filter((d) => state.days[d.day]?.opened);
  const unfinished = opened.filter((d) => !isDayDone(state, d));
  return (unfinished[unfinished.length - 1] ?? opened[opened.length - 1])?.day ?? null;
}

export function allVocab(state) {
  const opened = new Set(
    Object.keys(state.days)
      .filter((d) => state.days[d]?.opened)
      .map(Number)
  );
  const fromDays = DAYS.filter((d) => opened.has(d.day)).flatMap((d) =>
    (d.vocab ?? []).map((v) => ({ ...v, day: d.day, key: vocabKey(d.day, v.word) }))
  );
  // Từ người học tự lưu khi đọc bài
  const mine = Object.values(state.myWords ?? {})
    .sort((a, b) => a.at - b.at)
    .map((w) => ({ ...w, day: 'mine', mine: true }));
  return [...fromDays, ...mine];
}

export function dueVocab(state, today = toKey()) {
  return allVocab(state).filter((v) => isDue(state.vocab[v.key], today));
}

// Bản tóm tắt dạng văn bản để dán vào chat với gia sư
export function tutorReport(state) {
  const lines = [];
  const today = toKey();
  const latest = latestScore(state);
  lines.push(`TOEIC650GO – báo cáo cho gia sư (${formatDate(today)})`);
  lines.push(
    `Ngày học: ${currentDay(state, today)}/${totalDays(state)} · Ngày thi dự kiến: ${formatDate(state.examDate)}`
  );
  const target = targetsOf(state);
  lines.push(`Mục tiêu: ${target.total} (L ${target.l}, R ${target.r})`);
  if (latest) lines.push(`Điểm ước lượng gần nhất: ${latest.total} (L ${latest.l}, R ${latest.r}) – ${latest.label}`);

  const acc = partAccuracy(state);
  const accLine = Object.entries(acc)
    .map(([p, v]) => `P${p} ${Math.round((v.correct / v.total) * 100)}%`)
    .join(' · ');
  if (accLine) lines.push(`Tỉ lệ đúng theo part: ${accLine}`);

  const weak = weakTags(state).slice(0, 6);
  if (weak.length) lines.push(`Chủ điểm sai nhiều: ${weak.map((w) => `${w.name} (${w.count})`).join(', ')}`);

  const open = openMistakes(state).sort((a, b) => b.count - a.count);
  if (open.length) {
    lines.push('', `Câu sai chưa thuộc (${open.length}):`);
    open.slice(0, 25).forEach((m, i) => {
      const { q, group } = QUESTIONS[m.qid];
      const text =
        q.stem ?? (group.part === 2 ? group.audio?.[0]?.t : group.part === 1 ? 'Mô tả tranh' : `Câu điền đoạn văn`);
      const mine = m.lastChoice == null ? 'bỏ trống' : `(${LETTERS[m.lastChoice]}) ${q.options[m.lastChoice]}`;
      lines.push(
        `${i + 1}. [Part ${group.part} · ${tagName(m.tag)}] ${text}`,
        `   Mình chọn: ${mine} | Đáp án: (${LETTERS[q.answer]}) ${q.options[q.answer]}${m.count > 1 ? ` | sai ${m.count} lần` : ''}`
      );
    });
  }

  const graded = state.ets.filter((e) => e.gradedAt);
  if (graded.length) {
    lines.push('', 'Đề sách ETS đã chấm:');
    for (const e of graded.slice(-3)) {
      lines.push(`- ${e.name}: ${e.est?.total ?? '–'} (L ${e.est?.l ?? '–'}, R ${e.est?.r ?? '–'})`);
      const wrong = e.wrong ?? [];
      for (const p of TOEIC_PARTS) {
        const inPart = wrong.filter((n) => n >= p.from && n <= p.to);
        if (inPart.length) lines.push(`   Part ${p.part} sai: ${inPart.join(', ')}`);
      }
    }
  }

  lines.push('', 'Nhờ gia sư giảng lại các lỗi trên và gợi ý bài cho ngày mai.');
  return lines.join('\n');
}

export { TAGS, PART_NAMES };
