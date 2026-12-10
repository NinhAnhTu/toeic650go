/*
  Quy đổi điểm TOEIC Listening & Reading (ƯỚC LƯỢNG).
  ETS quy đổi bằng phương pháp equating riêng cho từng đề, nên không có bảng cố định.
  Bảng dưới đây là mức trung bình tham khảo từ nhiều đề luyện, đủ để theo dõi tiến bộ.
  Đầu vào: % câu đúng (0–100). Đầu ra: điểm 5–495, làm tròn tới 5.
*/
// prettier-ignore
const LISTENING = [
  [0, 5], [10, 30], [20, 80], [30, 140], [40, 195], [50, 250], [60, 305],
  [65, 335], [70, 360], [75, 390], [80, 415], [85, 440], [90, 465], [95, 490],
  [100, 495],
];

// prettier-ignore
const READING = [
  [0, 5], [10, 20], [20, 55], [30, 105], [40, 160], [50, 215], [60, 270],
  [65, 300], [70, 325], [75, 355], [80, 385], [85, 415], [90, 445], [95, 475],
  [100, 495],
];

function interpolate(table, pct) {
  const p = Math.max(0, Math.min(100, pct));
  for (let i = 1; i < table.length; i += 1) {
    const [x1, y1] = table[i];
    if (p <= x1) {
      const [x0, y0] = table[i - 1];
      const y = y0 + ((p - x0) / (x1 - x0)) * (y1 - y0);
      return Math.max(5, Math.min(495, Math.round(y / 5) * 5));
    }
  }
  return 495;
}

export function scaleListening(correct, total) {
  return total ? interpolate(LISTENING, (correct / total) * 100) : null;
}

export function scaleReading(correct, total) {
  return total ? interpolate(READING, (correct / total) * 100) : null;
}

// Tổng chỉ có nghĩa khi bài có cả hai phần
export function estimate({ lc = 0, lt = 0, rc = 0, rt = 0 }) {
  const l = scaleListening(lc, lt);
  const r = scaleReading(rc, rt);
  return { l, r, total: l !== null && r !== null ? l + r : null };
}

// Mục tiêu do người học chọn trong Cài đặt. Listening thường dễ hơn nên chia khoảng 54/46.
export const DEFAULT_TARGET = 650;
export const TARGET_OPTIONS = [500, 550, 600, 650, 700, 750, 800, 850, 900];

export function targetsOf(state) {
  const total = state?.settings?.target ?? DEFAULT_TARGET;
  const l = Math.min(495, Math.round((total * 0.54) / 5) * 5);
  return { total, l, r: total - l };
}

// Cấu trúc đề thật: số câu theo từng part
export const TOEIC_PARTS = [
  { part: 1, from: 1, to: 6, choices: 4, name: 'Mô tả tranh' },
  { part: 2, from: 7, to: 31, choices: 3, name: 'Hỏi – đáp' },
  { part: 3, from: 32, to: 70, choices: 4, name: 'Hội thoại' },
  { part: 4, from: 71, to: 100, choices: 4, name: 'Bài nói ngắn' },
  { part: 5, from: 101, to: 130, choices: 4, name: 'Điền câu' },
  { part: 6, from: 131, to: 146, choices: 4, name: 'Điền đoạn văn' },
  { part: 7, from: 147, to: 200, choices: 4, name: 'Đọc hiểu' },
];

export function partOfNumber(n) {
  return TOEIC_PARTS.find((p) => n >= p.from && n <= p.to)?.part ?? 7;
}

export const isListening = (part) => part <= 4;
