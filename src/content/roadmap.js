// Lộ trình gốc 30 ngày. Ngày nào có file trong ./days thì mở được.
// Học quá 30 ngày (dời ngày thi) thì dùng roadmapFor/weeksFor ở cuối file.
export const WEEKS = [
  { week: 1, from: 1, to: 7, title: 'Nền móng', note: 'Chẩn đoán, ngữ pháp lõi Part 5, mẹo Part 1–2' },
  { week: 2, from: 8, to: 14, title: 'Nghe hội thoại', note: 'Part 3–4, Part 6, các cấu trúc hay gặp' },
  { week: 3, from: 15, to: 21, title: 'Đọc hiểu', note: 'Part 7, paraphrase, quản lý 75 phút' },
  { week: 4, from: 22, to: 30, title: 'Thi thử và về đích', note: 'Full test, chữa lỗi, giữ phong độ' },
];

export const ROADMAP = [
  { day: 1, title: 'Test chẩn đoán và từ loại', focus: 'Part 5 · Từ loại' },
  { day: 2, title: 'Thì động từ cơ bản', focus: 'Part 5 · Part 1' },
  { day: 3, title: 'Hòa hợp chủ vị', focus: 'Part 5 · Part 2 câu hỏi Wh-' },
  { day: 4, title: 'Giới từ thời gian và nơi chốn', focus: 'Part 5 · Part 2 Yes/No' },
  { day: 5, title: 'Đại từ và đọc trước câu hỏi', focus: 'Part 5 · Part 3' },
  { day: 6, title: 'Liên từ hay giới từ', focus: 'Part 5 · Part 4' },
  { day: 7, title: 'Mini test 1', focus: 'Ôn tuần 1', milestone: true },
  { day: 8, title: 'Mệnh đề quan hệ', focus: 'Part 5 · Part 3 ý định người nói' },
  { day: 9, title: 'So sánh', focus: 'Part 5 · Part 6' },
  { day: 10, title: 'Câu bị động', focus: 'Part 5 · Part 3 có biểu đồ' },
  { day: 11, title: 'V-ing hay to V', focus: 'Part 5 · Part 4 có biểu đồ' },
  { day: 12, title: 'Chèn câu vào đoạn văn', focus: 'Part 6 · Từ vựng hợp đồng' },
  { day: 13, title: 'Chữa lỗi tuần 2', focus: 'Sổ lỗi' },
  { day: 14, title: 'Thi thử 1 · 100 câu', focus: 'Thi thử', milestone: true },
  { day: 15, title: 'Part 7: đọc câu hỏi trước', focus: 'Part 7 · Scan' },
  { day: 16, title: 'Paraphrase và từ đồng nghĩa', focus: 'Part 7' },
  { day: 17, title: 'Câu điều kiện · Email và thư', focus: 'Part 5 · Part 7' },
  { day: 18, title: 'Đoạn kép', focus: 'Part 7' },
  { day: 19, title: 'Đoạn ba và quản lý giờ', focus: 'Part 7 · 75 phút' },
  { day: 20, title: 'Chữa lỗi tuần 3', focus: 'Sổ lỗi' },
  { day: 21, title: 'Thi thử 2 · 100 câu', focus: 'Thi thử', milestone: true },
  { day: 22, title: 'Part 5 tốc độ', focus: 'Từ vựng tài chính, nhân sự' },
  { day: 23, title: 'Bẫy Part 3–4', focus: 'Listening tăng tốc' },
  { day: 24, title: 'Full test 1 · 200 câu', focus: 'Thi thử', milestone: true },
  { day: 25, title: 'Chữa full test 1', focus: 'Sổ lỗi' },
  { day: 26, title: 'Ôn chủ điểm yếu nhất', focus: 'Theo Sổ lỗi' },
  { day: 27, title: 'Full test 2 · 200 câu', focus: 'Thi thử', milestone: true },
  { day: 28, title: 'Chữa full test 2', focus: 'Từ vựng tổng hợp' },
  { day: 29, title: 'Học nhẹ, mẹo phòng thi', focus: 'Sổ lỗi' },
  { day: 30, title: 'Ngày thi', focus: 'Nghỉ ngơi', milestone: true },
];

// Vòng tăng cường lặp lại mỗi 7 ngày sau ngày 30
const BOOST_CYCLE = [
  { title: 'Ôn chủ điểm yếu nhất', focus: 'Theo Sổ lỗi' },
  { title: 'Part 3–4 tốc độ', focus: 'Listening' },
  { title: 'Part 5–6 tốc độ', focus: 'Reading' },
  { title: 'Part 7 đoạn kép, đoạn ba', focus: 'Reading' },
  { title: 'Từ vựng và Sổ lỗi', focus: 'Ôn tập' },
  { title: 'Thi thử tăng cường', focus: 'Thi thử', milestone: true },
  { title: 'Chữa bài thi thử', focus: 'Sổ lỗi' },
];

// Kế hoạch của ngày n khi lộ trình dài `total` ngày
export function roadmapFor(n, total = 30) {
  if (n < 1 || n > total) return null;
  if (n === total) return { day: n, title: 'Ngày thi', focus: 'Nghỉ ngơi', milestone: true };
  if (total > 30) {
    if (n === total - 1) return { day: n, title: 'Học nhẹ, mẹo phòng thi', focus: 'Sổ lỗi' };
    if (n === 29) return { day: n, title: 'Ôn chủ điểm yếu nhất', focus: 'Theo Sổ lỗi' };
    if (n === 30) return { day: n, title: 'Tổng kết 30 ngày', focus: 'Đánh giá, vào vòng tăng cường' };
    if (n > 30) return { day: n, ...BOOST_CYCLE[(n - 31) % BOOST_CYCLE.length], boost: true };
  }
  return ROADMAP.find((r) => r.day === n) ?? null;
}

export function weeksFor(total = 30) {
  const weeks = [...WEEKS];
  // Dư dưới 4 ngày sau ngày 30 thì kéo dài tuần về đích thay vì mở tuần mới
  if (total > 30 && total - 30 < 4) {
    weeks[3] = { ...weeks[3], to: total };
    return weeks;
  }
  for (let from = 31, w = 5; from <= total; from += 7, w += 1) {
    // Phần lẻ dưới 4 ngày ở cuối gộp vào tuần trước cho khỏi thành một tuần cụt
    const to = total - (from + 6) < 4 ? total : from + 6;
    weeks.push({
      week: w,
      from,
      to,
      title: 'Vòng tăng cường',
      note: 'Ôn đúng chủ điểm còn sai, thi thử mỗi tuần',
      boost: true,
    });
    if (to === total) break;
  }
  return weeks;
}
