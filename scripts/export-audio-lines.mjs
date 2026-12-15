// In ra JSON các nhóm câu nghe để scripts/make-audio.py tạo file âm thanh.
import { readdir } from 'node:fs/promises';
import { audioHash, audioLines } from '../src/lib/audioLines.js';

const dir = new URL('../src/content/days/', import.meta.url);
const out = [];
for (const f of (await readdir(dir)).filter((x) => /^day-\d{2}\.js$/.test(x)).sort()) {
  const day = (await import(new URL(f, dir).href)).default;
  for (const set of day.sets ?? [])
    for (const g of set.groups)
      if (g.part <= 4)
        out.push({
          id: g.id,
          part: g.part,
          hash: audioHash(g),
          lines: audioLines(g).map(({ s, a, t, letter }) => ({ s, a, t, letter })),
        });
}
process.stdout.write(JSON.stringify(out));
