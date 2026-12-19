<div align="center">

# toeic650go

**Ôn TOEIC Listening & Reading trong 30 ngày, từ 400–500 lên 650**

Bài học tiếng Việt · đề theo format mới · sổ lỗi sai · flashcard · phiếu chấm đề sách ETS

[![Deploy](https://github.com/NinhAnhTu/toeic650go/actions/workflows/deploy.yml/badge.svg)](https://github.com/NinhAnhTu/toeic650go/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-18-101935?logo=react&logoColor=61dafb)
![Vite](https://img.shields.io/badge/Vite-5-101935?logo=vite&logoColor=ffd62e)
![License](https://img.shields.io/badge/license-MIT-2448d8)

[**Mở web**](https://ninhanhtu.github.io/toeic650go/) · [Lộ trình](#lộ-trình-30-ngày) · [Học quá 30 ngày](#học-quá-30-ngày) · [Chạy trên máy](#chạy-trên-máy) · [Thêm một ngày học](#thêm-một-ngày-học)

<img src="docs/screenshots/today.png" alt="Trang Hôm nay: biểu đồ đường lên 650, thống kê và kế hoạch ngày" width="100%">

</div>

## Mục tiêu

|           | Hiện tại | Mục tiêu | Hạn     |
| --------- | -------- | -------- | ------- |
| Tổng điểm | 400–500  | **650**  | 30 ngày |
| Listening | –        | 350      |         |
| Reading   | –        | 300      |         |

Đây là repo học tập cá nhân. Mỗi ngày học xong, người học bấm **Copy cho gia sư** và gửi Sổ lỗi. Bài của ngày hôm sau được soạn dựa trên đúng những lỗi đó và đẩy lên repo bằng một commit `feat(day-NN)`.

## Tính năng

- **Bài học theo ngày.** Mỗi ngày gồm một chủ điểm ngữ pháp hoặc kỹ năng, giải thích bằng tiếng Việt, kèm bảng, ví dụ và quy trình làm bài.
- **Đề theo format TOEIC hiện hành.** Đủ 7 part. Part 1 có tranh vẽ, Part 1–4 có file âm thanh thu sẵn giọng Mỹ và Anh, đọc ở tốc độ tự nhiên như đề thi. Part 6–7 có email, thông báo, chuỗi tin nhắn và đoạn kép.
- **Phiếu trả lời OMR.** Tô đáp án ngay trên phiếu bên cạnh đề, có đồng hồ và lưu nháp tự động. Bài test chẩn đoán và thi thử chỉ cho nghe một lần, giống phòng thi.
- **Chấm và quy đổi điểm.** Có điểm ước lượng Listening và Reading, tỉ lệ đúng theo part và chủ điểm cần ôn nhất. Mỗi câu có giải thích và bản dịch.
- **Transcript và bản dịch.** Sau khi nộp bài, mỗi câu trong transcript có bản dịch và nút nghe lại riêng. Đoạn văn Part 6–7 có bản dịch theo từng đoạn.
- **Đọc và lưu từ ngay trong bài.** Bôi đen chữ để tô sáng, ghi chú, tra từ điển Cambridge Anh–Việt hoặc lưu vào bộ thẻ Từ của tôi kèm câu ví dụ lấy từ bài.
- **Sổ lỗi.** Câu sai tự được ghi vào sổ, lọc theo Nghe/Đọc và chủ điểm, có nút làm lại riêng các câu sai. Làm đúng 2 lần liên tiếp thì câu đó chuyển sang Đã thuộc.
- **Flashcard Leitner.** Ôn từ theo 5 hộp, khoảng cách 1, 2, 4, 7 và 14 ngày. Ôn tự do bất cứ lúc nào theo ngày, từ khó hoặc từ tự lưu, có chiều Việt → Anh. Có phím tắt `Space` để lật thẻ, `1` và `2` để chấm nhớ.
- **Phiếu ETS.** Làm đề trên sách ETS bản quyền, gõ `A` `B` `C` `D` để tô nhanh 200 câu rồi dán chuỗi đáp án từ answer key. Web chấm, quy đổi điểm và liệt kê câu sai theo part.
- **Đường lên mục tiêu.** Biểu đồ điểm qua từng bài test, so với kế hoạch và mục tiêu tự chọn (mặc định 650).
- **Lộ trình co giãn.** Chưa đạt 650 khi hết 30 ngày thì dời ngày thi, lộ trình tự thêm Ngày 31, 32… theo vòng tăng cường.
- **Báo cáo cho gia sư.** Một nút copy toàn bộ điểm, chủ điểm yếu và câu sai thành văn bản để dán vào chat.
- **Dữ liệu ở máy bạn.** Mọi thứ lưu trong `localStorage`. Có thể xuất hoặc nhập file backup JSON để học trên nhiều máy.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/result.png" alt="Kết quả bài test chẩn đoán"></td>
<td width="50%"><img src="docs/screenshots/mistakes.png" alt="Sổ lỗi"></td>
</tr>
<tr>
<td align="center">Kết quả và chủ điểm cần ôn</td>
<td align="center">Sổ lỗi có giải thích tiếng Việt</td>
</tr>
</table>

## Lộ trình 30 ngày

| Tuần               | Trọng tâm                                                                                    | Mốc                      |
| ------------------ | -------------------------------------------------------------------------------------------- | ------------------------ |
| 1 · Nền móng       | Test chẩn đoán. Part 5: từ loại, thì, hòa hợp chủ vị, giới từ, đại từ, liên từ. Mẹo Part 1–2 | Ngày 7: mini test        |
| 2 · Nghe hội thoại | Part 3–4: đọc trước câu hỏi, bắt keyword. Part 6. Mệnh đề quan hệ, so sánh, bị động          | Ngày 14: thi thử 100 câu |
| 3 · Đọc hiểu       | Part 7: scan, paraphrase, đoạn kép và đoạn ba, quản lý 75 phút                               | Ngày 21: thi thử 100 câu |
| 4 · Về đích        | Full test 200 câu, chữa lỗi, từ vựng công sở, mẹo phòng thi                                  | Ngày 24 và 27: full test |

**Một ngày học (khoảng 2,5 giờ):** 20 từ vựng (15′) → bài học (30′) → 40–60 câu luyện (60′) → chữa Sổ lỗi (30′) → ôn flashcard (15′).

### Tiến độ nội dung

- [x] Ngày 1: Test chẩn đoán 60 câu, từ loại, 15 câu luyện, 20 từ văn phòng
- [x] Ngày 2: Thì động từ, 6 tranh Part 1, ôn lại từ loại, 20 từ Part 1
- [x] Ngày 3: Hòa hợp chủ vị, chữa lỗi bị động và mệnh đề thời gian, 12 câu Part 2 Wh-, 2 bài Part 4
- [x] Ngày 4: Giới từ, 12 câu Part 2 Yes/No, 2 bài Part 4, 2 đoạn Part 6
- [x] Ngày 5: Đại từ, 4 đoạn Part 3 đọc trước câu hỏi, 8 câu Part 2 ôn tập
- [ ] Ngày 6–30: mở dần theo Sổ lỗi

## Học quá 30 ngày

Một ngày học kết thúc lúc 4 giờ sáng, nên học qua nửa đêm vẫn tính cho hôm trước. Nghỉ vài hôm thì trang Hôm nay đề nghị học tiếp đúng ngày kế tiếp và dời ngày thi theo.

Số ngày học bằng khoảng cách từ ngày bắt đầu tới ngày thi, tối thiểu 30. Hết 30 ngày mà điểm ước lượng chưa tới 650, hoặc còn 7 ngày mà vẫn thiếu điểm, trang Hôm nay hiện nút **Dời thêm 7 ngày** và **Dời thêm 14 ngày**. Cũng có thể đổi ngày thi bất kỳ trong Cài đặt.

Từ Ngày 31, lộ trình chạy **vòng tăng cường** 7 ngày, lặp lại tới ngày thi:

| Ngày trong vòng | Việc                             |
| --------------- | -------------------------------- |
| 1               | Ôn chủ điểm yếu nhất theo Sổ lỗi |
| 2               | Part 3–4 tốc độ                  |
| 3               | Part 5–6 tốc độ                  |
| 4               | Part 7 đoạn kép, đoạn ba         |
| 5               | Từ vựng và Sổ lỗi                |
| 6               | Thi thử tăng cường               |
| 7               | Chữa bài thi thử                 |

Ngày sát ngày thi luôn là học nhẹ và mẹo phòng thi. Nếu phần dư sau Ngày 30 ngắn hơn 4 ngày, các ngày đó được gộp vào tuần về đích thay vì tách thành một tuần riêng.

## Chạy trên máy

Cần Node.js 18 trở lên. Nên dùng Chrome hoặc Edge để có giọng đọc tiếng Anh.

```bash
git clone https://github.com/NinhAnhTu/toeic650go.git
cd toeic650go
npm install
npm run dev            # http://localhost:5175/toeic650go/
```

| Lệnh                    | Việc                                                              |
| ----------------------- | ----------------------------------------------------------------- |
| `npm run dev`           | Chạy bản phát triển                                               |
| `npm run check:content` | Kiểm tra nội dung: id trùng, đáp án hợp lệ, tag, chỗ trống Part 6 |
| `npm test`              | Chạy test Vitest cho quy đổi điểm, Leitner, lộ trình, chấm bài    |
| `npm run lint`          | ESLint                                                            |
| `npm run format`        | Định dạng code bằng Prettier                                      |
| `npm run check`         | Chạy hết các bước kiểm tra như trên CI                            |
| `npm run build`         | Build ra `dist/`                                                  |
| `npm run preview`       | Xem thử bản build                                                 |

Mỗi lần push lên `main`, GitHub Actions kiểm tra nội dung, chạy lint, Prettier và test, build rồi deploy lên GitHub Pages. Lần đầu cần vào **Settings → Pages → Source** và chọn **GitHub Actions**.

<img src="docs/screenshots/mobile.png" alt="Giao diện trên điện thoại" width="260" align="right">

## Cấu trúc

```
src/
├── content/              # Nội dung học, tách khỏi giao diện
│   ├── days/day-01.js    # Mỗi ngày một file, tải riêng khi cần
│   ├── roadmap.js        # Lộ trình 30 ngày và vòng tăng cường
│   ├── tags.js           # Chủ điểm để thống kê lỗi
│   └── resources.js      # Nguồn tài liệu và mẹo từng part
├── components/           # Layout, phiếu OMR, nhóm câu hỏi, tranh Part 1, biểu đồ…
├── pages/                # Hôm nay, Lộ trình, Ngày, Làm bài, Sổ lỗi, Từ vựng, Phiếu ETS…
├── store/                # Tiến độ học lưu trong localStorage
├── hooks/                # useSpeech (giọng đọc), useTimer, useLocalStorage…
├── lib/                  # Chấm điểm, quy đổi điểm, Leitner, lộ trình co giãn, báo cáo
└── styles/               # tokens.css, base.css, pages.css
tests/                    # Vitest
scripts/check-content.mjs # Kiểm tra nội dung trước khi build
```

<br clear="right">

## Thêm một ngày học

Chỉ cần tạo file `src/content/days/day-NN.js`. Ngày đó sẽ tự mở trên Lộ trình, không cần sửa code.

```js
export default {
  day: 3,
  title: 'Hòa hợp chủ vị',
  summary: 'Một đoạn ngắn mô tả mục tiêu của ngày',
  plan: [
    { step: 'lesson', label: 'Bài học: hòa hợp chủ vị', minutes: 30 },
    { step: 'practice', label: 'Luyện 20 câu', minutes: 20, set: 'd03-sv' }, // set: nộp bài là tự đánh dấu
  ],
  lesson: { title: '…', intro: '…', sections: [{ heading: '…', paragraphs: [], table: { head: [], rows: [] } }] },
  vocabTitle: 'Chủ đề nhân sự',
  vocab: [{ word: 'invoice', ipa: '/ˈɪnvɔɪs/', pos: 'n', vi: 'hóa đơn', example: '…' }],
  sets: [
    {
      id: 'd03-sv',
      title: 'Luyện hòa hợp chủ vị',
      kind: 'practice', // diagnostic | practice | mock
      minutes: 10,
      groups: [
        {
          id: 'd03-g01',
          part: 5,
          questions: [
            {
              id: 'd03-01',
              stem: 'Each of the managers ------- a monthly report.',
              options: ['submit', 'submits', 'submitting', 'have submitted'],
              answer: 1, // chỉ số 0–3
              tag: 'sv-agreement', // khai báo trong tags.js
              explain: 'Giải thích tiếng Việt',
              vi: 'Bản dịch (không bắt buộc)',
            },
          ],
        },
      ],
    },
  ],
};
```

Mỗi part có thêm vài trường riêng:

- Part 1 dùng `scene` (tên tranh trong [scenes.js](src/content/scenes.js)) và `optionsVi`.
- Part 2 dùng `audio`, `responder` và `optionsVi`.
- Part 3–4 dùng `audio` gồm các lượt nói `{ s: 'M' | 'W', a: 'us' | 'gb' | 'au', t, vi }`.
- Part 6–7 dùng `passages` có `vi` tách đoạn giống `body`. Ở Part 6, chỗ trống đánh dấu bằng `{{1}}`, `{{2}}`…

Bản dịch là bắt buộc: `check:content` báo lỗi nếu câu nghe, đáp án Part 1–2 hay đoạn văn nào thiếu `vi`. Câu nghe cần file âm thanh: chạy `python scripts/make-audio.py <thư mục model>` sau khi viết xong nội dung, cách cài ghi ở đầu file. File [day-01.js](src/content/days/day-01.js) có đủ ví dụ cho cả 7 part. Chạy `npm run check:content` trước khi commit.

## Nội dung và bản quyền

- Toàn bộ câu hỏi, bài học và tranh trong repo được **tự soạn** theo format TOEIC Listening & Reading. Đây không phải đề thi thật.
- Sách ETS (YBM ETS TOEIC Test 2023, 2024…) có bản quyền nên repo **không chứa đề, audio hay answer key** của sách. Hãy mua sách và dùng trang Phiếu ETS để chấm.
- Điểm quy đổi là **ước lượng** theo bảng trung bình. ETS dùng phương pháp equating riêng cho từng đề, nên điểm thật có thể lệch.
- Nguồn tham khảo chính thức: [ETS TOEIC](https://www.ets.org/toeic) và [IIG Việt Nam](https://iigvietnam.com).

## Công nghệ

React 18, Vite 5 và React Router 6 (HashRouter cho GitHub Pages), CSS thuần, Lucide icons. Bài nghe tạo sẵn bằng [Kokoro](https://github.com/hexgrad/kokoro) (Apache 2.0), từ vựng đọc bằng Web Speech API. Font Be Vietnam Pro và JetBrains Mono được tự host qua Fontsource.

Thiết kế lấy cảm hứng từ tờ đề và phiếu trả lời trắc nghiệm được chấm bằng nhiều loại bút. Mỗi màu có một nghĩa cố định:

- **Xanh mực in** cho phần in sẵn trên phiếu, nút chính và Listening.
- **Cam** cho Reading và các mốc thi thử.
- **Vàng dạ quang** cho mục đang chọn, vạch 650 và từ khóa trong lời giải.
- **Đỏ** cho câu sai, **xanh lá** cho câu đúng, **chì** cho ô đã tô.

Lịch sử thay đổi xem ở [CHANGELOG.md](CHANGELOG.md).

## Giấy phép

Mã nguồn phát hành theo giấy phép [MIT](LICENSE).
