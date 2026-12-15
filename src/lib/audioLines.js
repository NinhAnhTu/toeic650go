// Dùng chung cho app và các script Node: không import gì đặc thù của Vite.
import { LETTERS } from '../content/indexer.js';

// Script nghe đầy đủ của một nhóm câu, gồm cả các đáp án được đọc ở Part 1–2.
// letter: chữ cái đọc trước đáp án, để file âm thanh nghỉ một nhịp sau chữ cái.
export function audioLines(group) {
  const option = (speaker) => (o, i) => ({
    ...speaker,
    t: `${LETTERS[i]}. ${o}`,
    letter: LETTERS[i],
    vi: group.questions[0].optionsVi?.[i],
  });
  if (group.part === 1) return group.questions[0].options.map(option({ s: 'N', a: group.accent ?? 'gb' }));
  if (group.part === 2)
    return [...group.audio, ...group.questions[0].options.map(option(group.responder ?? { s: 'M', a: 'us' }))];
  return group.audio ?? [];
}

// Mã của nội dung nghe. Sửa chữ hoặc đổi người đọc thì mã đổi, check:content sẽ nhắc tạo lại file.
export function audioHash(group) {
  const text = audioLines(group)
    .map((l) => `${l.s}|${l.a}|${l.t}`)
    .join('\n');
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}
