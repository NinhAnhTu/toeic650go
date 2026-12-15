// Kiểm tra nội dung trước khi build: id trùng, đáp án hợp lệ, tag có trong danh sách, chỗ trống Part 6 khớp.
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { TAGS } from '../src/content/tags.js';
import { buildIndex } from '../src/content/indexer.js';
import { SCENE_NAMES } from '../src/content/scenes.js';
import { audioHash, audioLines } from '../src/lib/audioLines.js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dir = path.join(root, 'src/content/days');
const files = (await readdir(dir)).filter((f) => /^day-\d{2}\.js$/.test(f)).sort();

const errors = [];
const days = [];
const seenDays = new Set();
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  const day = mod.default;
  const expected = Number(f.match(/\d+/)[0]);
  if (day.day !== expected) errors.push(`${f}: day = ${day.day}, tên file là ${expected}`);
  if (seenDays.has(day.day)) errors.push(`${f}: trùng ngày ${day.day}`);
  seenDays.add(day.day);
  days.push(day);
}

const ids = new Set();
const setIds = new Set();
let total = 0;
const partCount = {};
for (const day of days) {
  for (const v of day.vocab ?? []) {
    for (const k of ['word', 'ipa', 'pos', 'vi', 'example'])
      if (!v[k]) errors.push(`Ngày ${day.day}: từ "${v.word}" thiếu ${k}`);
  }
  for (const p of day.plan ?? []) {
    if (p.set && !(day.sets ?? []).some((s) => s.id === p.set))
      errors.push(`Ngày ${day.day}: bước ${p.step} trỏ tới bộ đề ${p.set} không tồn tại`);
  }
  for (const set of day.sets ?? []) {
    if (setIds.has(set.id)) errors.push(`Trùng set id ${set.id}`);
    setIds.add(set.id);
    for (const g of set.groups) {
      const where = `${set.id}/${g.id}`;
      if (!(g.part >= 1 && g.part <= 7)) errors.push(`${where}: part không hợp lệ`);
      if (g.part === 1 && !SCENE_NAMES.includes(g.scene)) errors.push(`${where}: Part 1 cần scene trong scenes.js`);
      if ([2, 3, 4].includes(g.part) && !g.audio?.length) errors.push(`${where}: thiếu audio`);
      if ([6, 7].includes(g.part) && !g.passages?.length) errors.push(`${where}: thiếu passages`);
      // Bản dịch: mỗi câu trong audio, mỗi đáp án Part 1–2 và từng đoạn văn
      for (const [i, l] of (g.audio ?? []).entries()) if (!l.vi) errors.push(`${where}: audio câu ${i + 1} thiếu vi`);
      if ([1, 2].includes(g.part))
        for (const q of g.questions)
          if (q.optionsVi?.length !== q.options?.length) errors.push(`${where}/${q.id}: thiếu optionsVi`);
      for (const [i, p] of (g.passages ?? []).entries()) {
        if (p.messages) {
          if (p.messages.some((m) => !m.vi)) errors.push(`${where}: tin nhắn trong đoạn ${i + 1} thiếu vi`);
        } else if (!p.vi) errors.push(`${where}: đoạn ${i + 1} thiếu vi`);
        else if (p.vi.split(/\n{2,}/).length !== (p.body ?? '').split(/\n{2,}/).length)
          errors.push(`${where}: đoạn ${i + 1} có số đoạn dịch khác số đoạn gốc`);
      }
      if (g.part === 6) {
        const text = g.passages.map((p) => p.body ?? '').join(' ');
        g.questions.forEach((_, i) => {
          if (!text.includes(`{{${i + 1}}}`)) errors.push(`${where}: thiếu chỗ trống {{${i + 1}}}`);
        });
      }
      for (const q of g.questions) {
        total += 1;
        partCount[g.part] = (partCount[g.part] ?? 0) + 1;
        const w = `${where}/${q.id}`;
        if (ids.has(q.id)) errors.push(`${w}: trùng id`);
        ids.add(q.id);
        const n = g.part === 2 ? 3 : 4;
        if (q.options?.length !== n) errors.push(`${w}: cần ${n} đáp án, có ${q.options?.length}`);
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options?.length ?? 0))
          errors.push(`${w}: answer không hợp lệ`);
        if (!TAGS[q.tag]) errors.push(`${w}: tag "${q.tag}" chưa khai báo trong tags.js`);
        if (!q.explain) errors.push(`${w}: thiếu explain`);
        if (g.part === 5 && !q.stem?.includes('-------')) errors.push(`${w}: Part 5 cần chỗ trống -------`);
        if ([3, 4, 7].includes(g.part) && !q.stem) errors.push(`${w}: thiếu stem`);
        if (new Set(q.options ?? []).size !== (q.options?.length ?? 0)) errors.push(`${w}: đáp án trùng nhau`);
      }
    }
  }
}

// Mỗi nhóm câu nghe phải có file âm thanh khớp với nội dung hiện tại
const audio = JSON.parse(await readFile(path.join(root, 'src/content/audio.json'), 'utf8'));
for (const g of days.flatMap((d) => (d.sets ?? []).flatMap((s) => s.groups)).filter((x) => x.part <= 4)) {
  const a = audio[g.id];
  if (!a || !existsSync(path.join(root, 'public/audio', `${g.id}.mp3`)))
    errors.push(`${g.id}: chưa có file âm thanh, chạy scripts/make-audio.py`);
  else if (a.hash !== audioHash(g) || a.at.length !== audioLines(g).length)
    errors.push(`${g.id}: file âm thanh cũ hơn nội dung, chạy lại scripts/make-audio.py`);
}

// Đáp án phải chia tương đối đều, nếu không người học đoán cũng trúng.
// Các bộ dưới đây đã được làm trước khi có bước kiểm tra này: giữ nguyên để bài làm cũ xem lại vẫn đúng.
const UNBALANCED_OK = new Set(['d01-diagnostic', 'd02-tense', 'd02-recap', 'd03-sv', 'd03-part2']);
for (const day of days) {
  for (const set of day.sets ?? []) {
    if (UNBALANCED_OK.has(set.id)) continue;
    const byChoices = {};
    for (const g of set.groups)
      for (const q of g.questions) {
        const n = q.options?.length ?? 0;
        byChoices[n] ??= Array(n).fill(0);
        byChoices[n][q.answer] += 1;
      }
    for (const [n, counts] of Object.entries(byChoices)) {
      const sum = counts.reduce((a, b) => a + b, 0);
      if (sum < 8) continue;
      const even = sum / Number(n);
      if (counts.some((c) => c < even * 0.5 || c > even * 1.6))
        errors.push(`${set.id}: đáp án lệch, số câu theo từng chữ cái là ${counts.join('/')}`);
    }
  }
}

buildIndex(days);

if (errors.length) {
  console.error(`✗ ${errors.length} lỗi nội dung:`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
const parts = Object.entries(partCount)
  .map(([p, c]) => `P${p}:${c}`)
  .join(' ');
console.log(`✓ ${days.length} ngày, ${setIds.size} bộ đề, ${total} câu hỏi (${parts})`);
