// Mỗi câu hỏi gắn một tag để thống kê điểm yếu theo chủ điểm.
export const TAGS = {
  // Ngữ pháp (Part 5–6)
  'word-form': 'Từ loại',
  'verb-form': 'Dạng động từ',
  tense: 'Thì động từ',
  'time-clause': 'Mệnh đề thời gian',
  'sv-agreement': 'Hòa hợp chủ vị',
  preposition: 'Giới từ',
  conjunction: 'Liên từ và giới từ nối',
  pronoun: 'Đại từ',
  relative: 'Mệnh đề quan hệ',
  comparison: 'So sánh',
  passive: 'Câu bị động',
  vocab: 'Từ vựng',
  // Part 1–4
  'p1-photo': 'Mô tả tranh',
  'p2-wh': 'Câu hỏi Wh-',
  'p2-yesno': 'Câu hỏi Yes/No',
  'p2-indirect': 'Trả lời gián tiếp',
  'p2-statement': 'Câu trần thuật',
  'p2-choice': 'Câu hỏi lựa chọn',
  'p2-request': 'Lời nhờ và lời rủ',
  'p3-gist': 'Ý chính hội thoại',
  'p3-detail': 'Chi tiết hội thoại',
  'p3-inference': 'Suy luận hội thoại',
  'p4-gist': 'Người nói, người nghe, chủ đề',
  'p4-purpose': 'Mục đích bài nói',
  'p4-detail': 'Chi tiết bài nói',
  'p4-next': 'Việc sắp xảy ra trong bài nói',
  // Part 6–7
  'p6-context': 'Từ nối theo ngữ cảnh',
  'p6-sentence': 'Chèn câu vào đoạn',
  'p7-purpose': 'Mục đích văn bản',
  'p7-detail': 'Chi tiết văn bản',
  'p7-inference': 'Suy luận văn bản',
  'p7-vocab': 'Từ đồng nghĩa',
  'p7-cross': 'Đối chiếu nhiều đoạn',
};

export const PART_NAMES = {
  1: 'Mô tả tranh',
  2: 'Hỏi – đáp',
  3: 'Hội thoại',
  4: 'Bài nói ngắn',
  5: 'Điền câu',
  6: 'Điền đoạn văn',
  7: 'Đọc hiểu',
};

export const tagName = (tag) => TAGS[tag] ?? tag;
