// Nguồn tài liệu hợp pháp và mẹo làm bài từng part.
export const SOURCES = [
  {
    group: 'Chính thức',
    items: [
      {
        name: 'ETS – TOEIC Listening & Reading',
        url: 'https://www.ets.org/toeic/test-takers/about/listening-reading.html',
        note: 'Trang chính thức của đơn vị ra đề: format đề, câu hỏi mẫu, bảng mô tả năng lực theo điểm',
      },
      {
        name: 'IIG Việt Nam',
        url: 'https://iigvietnam.com',
        note: 'Đơn vị tổ chức thi TOEIC tại Việt Nam: lịch thi, đăng ký, lệ phí, đề mẫu',
      },
    ],
  },
  {
    group: 'Sách đề (mua bản quyền)',
    items: [
      {
        name: 'ETS TOEIC Test (YBM) – các bản 2023, 2024 và bản mới hơn nếu đã phát hành',
        url: null,
        note: 'Đề sát đề thật nhất. Làm trên sách, rồi chấm ở trang Phiếu ETS của web này',
      },
      {
        name: 'Hackers TOEIC Vocabulary',
        url: null,
        note: 'Từ vựng theo chủ đề công sở, dùng song song với flashcard',
      },
    ],
  },
  {
    group: 'Luyện nghe miễn phí',
    items: [
      {
        name: 'BBC Learning English – 6 Minute English',
        url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
        note: 'Giọng Anh, 6 phút mỗi bài, có transcript',
      },
      {
        name: 'VOA Learning English',
        url: 'https://learningenglish.voanews.com',
        note: 'Giọng Mỹ, tốc độ chậm, hợp để nghe chép chính tả',
      },
    ],
  },
  {
    group: 'Từ điển',
    items: [
      {
        name: 'Cambridge Dictionary',
        url: 'https://dictionary.cambridge.org',
        note: 'Có phát âm Anh – Mỹ và nghĩa tiếng Việt',
      },
      {
        name: "Oxford Learner's Dictionaries",
        url: 'https://www.oxfordlearnersdictionaries.com',
        note: 'Ví dụ tốt, có collocation',
      },
    ],
  },
];

export const PART_TIPS = [
  {
    part: 1,
    name: 'Mô tả tranh',
    count: 6,
    tips: [
      'Trước khi nghe, nhìn tranh 3 giây: có người hay không, họ đang làm gì, đồ vật ở đâu',
      'Tranh không có người thì đáp án thường là bị động: "has been placed", "is stacked"',
      '"is being + V3" nghĩa là có người đang làm. Tranh không có người thì gần như loại',
      'Bẫy phổ biến: putting on (đang mặc vào) khác wearing (đang mặc sẵn)',
    ],
  },
  {
    part: 2,
    name: 'Hỏi – đáp',
    count: 25,
    tips: [
      'Tập trung tuyệt đối vào từ đầu tiên: Who, When, Where, Why, How',
      'Đáp án lặp lại từ hoặc có âm gần giống câu hỏi thường là bẫy',
      'Câu Wh- không trả lời bằng Yes/No',
      'Đáp án gián tiếp rất hay đúng: "Let me check", "I haven\'t decided yet"',
    ],
  },
  {
    part: 3,
    name: 'Hội thoại',
    count: 39,
    tips: [
      'Đọc trước 3 câu hỏi khi đoạn hướng dẫn đang phát, gạch keyword',
      'Câu 1 thường ở đầu hội thoại, câu 3 thường ở cuối',
      'Đáp án đúng hay diễn đạt lại (paraphrase) chứ không lặp nguyên văn',
      'Không chắc thì chọn nhanh rồi chuyển sang đọc câu hỏi tiếp theo',
    ],
  },
  {
    part: 4,
    name: 'Bài nói ngắn',
    count: 30,
    tips: [
      'Xác định loại bài: tin nhắn thoại, thông báo, quảng cáo, giới thiệu diễn giả',
      'Câu hỏi "What is the purpose" nằm ở 1–2 câu đầu',
      'Câu hỏi "What will the listener do next" nằm ở cuối bài',
    ],
  },
  {
    part: 5,
    name: 'Điền câu',
    count: 30,
    tips: [
      'Nhìn 4 đáp án trước để biết loại câu: từ loại, thì, giới từ hay từ vựng',
      'Câu từ loại: chỉ cần nhìn 1–2 từ quanh chỗ trống, không dịch cả câu',
      'Mục tiêu 20 giây mỗi câu để dành giờ cho Part 7',
    ],
  },
  {
    part: 6,
    name: 'Điền đoạn văn',
    count: 16,
    tips: [
      'Đọc cả câu trước và sau chỗ trống, đặc biệt với từ nối',
      'Câu chèn: chọn câu nối được ý câu trước và câu sau, có đại từ khớp',
      'Thì động từ phụ thuộc vào ngữ cảnh cả đoạn, không chỉ câu đó',
    ],
  },
  {
    part: 7,
    name: 'Đọc hiểu',
    count: 54,
    tips: [
      'Đọc câu hỏi trước, sau đó scan để tìm vị trí thông tin',
      'Câu NOT true: loại dần 3 đáp án có trong bài',
      'Đoạn kép, đoạn ba: luôn có ít nhất 1 câu phải đối chiếu hai văn bản',
      'Phân bổ: Part 5–6 trong 20 phút, còn 55 phút cho Part 7',
    ],
  },
];
