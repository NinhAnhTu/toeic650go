// Dùng chung cho app (Vite) và script kiểm tra (Node): không import gì đặc thù của Vite.
export const LETTERS = ['A', 'B', 'C', 'D'];

// Đánh số câu liên tục trong một bộ đề
export function flattenSet(set, day = set.day) {
  let n = 0;
  const flat = [];
  const groupNumbers = {};
  for (const group of set.groups) {
    groupNumbers[group.id] = [];
    for (const q of group.questions) {
      n += 1;
      flat.push({ q, group, set, day, number: n });
      groupNumbers[group.id].push(n);
    }
  }
  return { ...set, day, flat, groupNumbers, total: n };
}

// Lập chỉ mục mọi bộ đề và câu hỏi theo id
export function buildIndex(days) {
  const sets = {};
  const questions = {};
  for (const day of days) {
    for (const set of day.sets ?? []) {
      // Bước trong kế hoạch ngày mà bộ đề này hoàn thành, nếu kế hoạch chỉ rõ
      const step = day.plan?.find((p) => p.set === set.id)?.step;
      const indexed = flattenSet(step ? { ...set, step } : set, day.day);
      sets[set.id] = indexed;
      for (const entry of indexed.flat) questions[entry.q.id] = entry;
    }
  }
  return { sets, questions };
}
