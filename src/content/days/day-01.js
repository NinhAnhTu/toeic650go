/*
  Ngày 1 – Test chẩn đoán và từ loại.
  Toàn bộ câu hỏi do toeic650go tự soạn theo format TOEIC Listening & Reading hiện hành.
*/
export default {
  day: 1,
  title: 'Test chẩn đoán và từ loại',
  summary:
    'Làm bài chẩn đoán 60 câu để biết mình đang ở đâu. Sau đó học cách giải câu từ loại ở Part 5, dạng chiếm khoảng 1/3 Part 5 và giải được trong 10 giây.',
  plan: [
    { step: 'test', label: 'Test chẩn đoán 60 câu', minutes: 45 },
    { step: 'lesson', label: 'Bài học: từ loại trong Part 5', minutes: 30 },
    { step: 'practice', label: 'Luyện 15 câu từ loại', minutes: 15 },
    { step: 'vocab', label: '20 từ vựng chủ đề Văn phòng', minutes: 15 },
    { step: 'review', label: 'Chữa câu sai trong Sổ lỗi', minutes: 30 },
  ],

  lesson: {
    title: 'Từ loại trong Part 5',
    intro:
      'Khi 4 đáp án là cùng một gốc từ (propose, proposal, proposed, proposing), đó là câu từ loại. Bạn không cần dịch cả câu. Chỉ cần nhìn 1–2 từ đứng ngay trước và sau chỗ trống.',
    sections: [
      {
        heading: 'Nhận diện từ loại qua hậu tố',
        paragraphs: ['Thuộc bảng này là đã loại được 2 đáp án trong hầu hết câu từ loại.'],
        table: {
          head: ['Từ loại', 'Hậu tố hay gặp', 'Ví dụ'],
          rows: [
            [
              'Danh từ (vật, việc)',
              '-tion, -sion, -ment, -ness, -ity, -ance, -ence, -al',
              'application, agreement, approval',
            ],
            ['Danh từ (người)', '-er, -or, -ee, -ant, -ist', 'employer, employee, applicant'],
            ['Động từ', '-ize, -ify, -en, -ate', 'organize, notify, widen, create'],
            ['Tính từ', '-ful, -less, -ous, -ive, -able, -ible, -al, -ic', 'useful, various, effective'],
            ['Trạng từ', '-ly (từ tính từ + ly)', 'carefully, significantly'],
          ],
        },
        note: 'Ngoại lệ hay bẫy: friendly, costly, timely, likely là tính từ dù có đuôi -ly.',
      },
      {
        heading: 'Sáu vị trí cần nhớ',
        paragraphs: ['Mỗi vị trí chỉ chấp nhận một loại từ. Xác định vị trí trước, rồi tìm đáp án có hậu tố khớp.'],
        table: {
          head: ['Vị trí chỗ trống', 'Cần', 'Ví dụ'],
          rows: [
            ['Sau a/an/the, my/its/their, giới từ', 'Danh từ', 'present its ___ (proposal)'],
            ['Trước danh từ', 'Tính từ', 'a very ___ presentation (informative)'],
            ['Sau be, become, seem, remain', 'Tính từ', 'is ___ for approving (responsible)'],
            ['Giữa trợ động từ và động từ chính', 'Trạng từ', 'has ___ increased (significantly)'],
            ['Sau động từ hoặc cuối câu', 'Trạng từ', 'complete the survey ___ (carefully)'],
            ['Sau chủ ngữ, câu chưa có động từ', 'Động từ chia thì', 'Customers can ___ (track)'],
          ],
        },
      },
      {
        heading: 'Hai bẫy hay mất điểm',
        examples: [
          {
            en: 'The manager was very satisfied with the results.',
            vi: 'Người quản lý rất hài lòng với kết quả.',
            note: 'Người cảm thấy thế nào thì dùng -ed (satisfied, interested). Vật gây ra cảm giác thì dùng -ing (satisfying, interesting).',
          },
          {
            en: 'We received several applications for the position.',
            vi: 'Chúng tôi nhận được một số hồ sơ ứng tuyển cho vị trí này.',
            note: 'Cùng là danh từ nhưng applicant là người, application là hồ sơ. Đọc nghĩa của động từ đi kèm để chọn.',
          },
        ],
      },
      {
        heading: 'Quy trình 3 bước, dưới 20 giây',
        list: [
          'Nhìn 4 đáp án. Cùng gốc từ thì đây là câu từ loại',
          'Nhìn 1–2 từ trước và sau chỗ trống, xác định vị trí theo bảng trên',
          'Chọn đáp án có hậu tố khớp. Chỉ dịch câu khi có 2 đáp án cùng loại từ',
        ],
      },
    ],
  },

  vocabTitle: 'Chủ đề văn phòng',
  vocab: [
    {
      word: 'agenda',
      ipa: '/əˈdʒendə/',
      pos: 'n',
      vi: 'chương trình họp',
      example: 'Please review the agenda before the meeting.',
    },
    {
      word: 'deadline',
      ipa: '/ˈdedlaɪn/',
      pos: 'n',
      vi: 'hạn chót',
      example: 'The deadline for the report is Friday.',
    },
    {
      word: 'colleague',
      ipa: '/ˈkɑːliːɡ/',
      pos: 'n',
      vi: 'đồng nghiệp',
      example: 'I discussed the plan with a colleague.',
    },
    {
      word: 'supervisor',
      ipa: '/ˈsuːpərvaɪzər/',
      pos: 'n',
      vi: 'người quản lý trực tiếp',
      example: 'Submit your timesheet to your supervisor.',
    },
    { word: 'submit', ipa: '/səbˈmɪt/', pos: 'v', vi: 'nộp', example: 'All applicants must submit a résumé.' },
    { word: 'approve', ipa: '/əˈpruːv/', pos: 'v', vi: 'phê duyệt', example: 'The director approved the new budget.' },
    { word: 'assign', ipa: '/əˈsaɪn/', pos: 'v', vi: 'giao (việc)', example: 'She was assigned to the sales team.' },
    {
      word: 'department',
      ipa: '/dɪˈpɑːrtmənt/',
      pos: 'n',
      vi: 'phòng ban',
      example: 'He works in the accounting department.',
    },
    {
      word: 'personnel',
      ipa: '/ˌpɜːrsəˈnel/',
      pos: 'n',
      vi: 'nhân sự',
      example: 'Only authorized personnel may enter.',
    },
    {
      word: 'schedule',
      ipa: '/ˈskedʒuːl/',
      pos: 'n, v',
      vi: 'lịch; lên lịch',
      example: 'The interview is scheduled for Monday.',
    },
    {
      word: 'postpone',
      ipa: '/poʊstˈpoʊn/',
      pos: 'v',
      vi: 'hoãn lại',
      example: 'The meeting was postponed until next week.',
    },
    {
      word: 'reimbursement',
      ipa: '/ˌriːɪmˈbɜːrsmənt/',
      pos: 'n',
      vi: 'khoản hoàn tiền (chi phí)',
      example: 'Keep your receipts for reimbursement.',
    },
    {
      word: 'complimentary',
      ipa: '/ˌkɑːmplɪˈmentri/',
      pos: 'adj',
      vi: 'miễn phí, tặng kèm',
      example: 'Guests receive a complimentary breakfast.',
    },
    {
      word: 'mandatory',
      ipa: '/ˈmændətɔːri/',
      pos: 'adj',
      vi: 'bắt buộc',
      example: 'Attendance at the safety training is mandatory.',
    },
    {
      word: 'promote',
      ipa: '/prəˈmoʊt/',
      pos: 'v',
      vi: 'thăng chức; quảng bá',
      example: 'She was promoted to sales manager.',
    },
    {
      word: 'attach',
      ipa: '/əˈtætʃ/',
      pos: 'v',
      vi: 'đính kèm',
      example: 'I have attached the contract to this e-mail.',
    },
    {
      word: 'conference',
      ipa: '/ˈkɑːnfərəns/',
      pos: 'n',
      vi: 'hội nghị',
      example: 'The annual conference will be held in Singapore.',
    },
    {
      word: 'inventory',
      ipa: '/ˈɪnvəntɔːri/',
      pos: 'n',
      vi: 'hàng tồn kho; kiểm kê',
      example: 'We check the inventory every Friday.',
    },
    {
      word: 'headquarters',
      ipa: '/ˈhedkwɔːrtərz/',
      pos: 'n',
      vi: 'trụ sở chính',
      example: 'The company headquarters is in Hanoi.',
    },
    {
      word: 'extension',
      ipa: '/ɪkˈstenʃn/',
      pos: 'n',
      vi: 'số máy lẻ; sự gia hạn',
      example: 'You can reach me at extension 204.',
    },
  ],

  sets: [
    {
      id: 'd01-diagnostic',
      title: 'Test chẩn đoán',
      kind: 'diagnostic',
      minutes: 45,
      intro:
        '60 câu, đủ 7 part theo tỉ lệ đề thật. Làm một mạch, không tra từ. Phần nghe chỉ phát một lần giống phòng thi; bạn có thể tắt chế độ này nếu máy đọc bị lỗi.',
      groups: [
        // ---------------- PART 1 ----------------
        {
          id: 'd01-dx-g01',
          part: 1,
          scene: 'desk',
          questions: [
            {
              id: 'd01-dx-01',
              options: [
                "She's putting on her glasses.",
                "She's typing on a keyboard.",
                "She's filing some documents.",
                "She's hanging a picture on the wall.",
              ],
              optionsVi: [
                'Cô ấy đang đeo kính vào.',
                'Cô ấy đang gõ bàn phím.',
                'Cô ấy đang sắp xếp hồ sơ.',
                'Cô ấy đang treo một bức tranh lên tường.',
              ],
              answer: 1,
              tag: 'p1-photo',
              explain:
                'Người phụ nữ đang gõ bàn phím. Bẫy (A): "putting on" là hành động đang đeo vào, còn trong tranh cô ấy đã đeo kính sẵn (wearing).',
            },
          ],
        },
        {
          id: 'd01-dx-g02',
          part: 1,
          scene: 'shelves',
          questions: [
            {
              id: 'd01-dx-02',
              options: [
                'Some workers are unloading a truck.',
                'Boxes have been stacked on shelves.',
                'A ladder is leaning against a wall.',
                'Shelves are being assembled.',
              ],
              optionsVi: [
                'Vài công nhân đang dỡ hàng khỏi xe tải.',
                'Các thùng hàng đã được xếp lên kệ.',
                'Một cái thang đang dựa vào tường.',
                'Các kệ đang được lắp ráp.',
              ],
              answer: 1,
              tag: 'p1-photo',
              explain:
                'Tranh không có người nên ưu tiên câu bị động hoàn thành "have been stacked" (đã được xếp). (D) "are being assembled" cần có người đang lắp, nên sai.',
            },
          ],
        },
        {
          id: 'd01-dx-g03',
          part: 1,
          scene: 'meeting',
          questions: [
            {
              id: 'd01-dx-03',
              options: [
                'The people are seated around a table.',
                'A man is closing a window.',
                'Some chairs are being moved.',
                'A woman is pouring coffee.',
              ],
              optionsVi: [
                'Mọi người đang ngồi quanh một cái bàn.',
                'Một người đàn ông đang đóng cửa sổ.',
                'Vài chiếc ghế đang được di chuyển.',
                'Một người phụ nữ đang rót cà phê.',
              ],
              answer: 0,
              tag: 'p1-photo',
              explain:
                'Mọi người đang ngồi quanh bàn họp. "are seated" là trạng thái đang ngồi. Không ai đang di chuyển ghế hay rót cà phê.',
            },
          ],
        },

        // ---------------- PART 2 ----------------
        {
          id: 'd01-dx-g04',
          part: 2,
          audio: [{ s: 'W', a: 'us', t: 'Where should I put these boxes?', vi: 'Tôi nên để mấy cái thùng này ở đâu?' }],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd01-dx-04',
              options: ['In the storage room, please.', 'Yes, I put them on.', 'About twenty boxes.'],
              optionsVi: ['Trong phòng kho nhé.', 'Vâng, tôi đã mặc chúng vào.', 'Khoảng hai mươi thùng.'],
              answer: 0,
              tag: 'p2-wh',
              explain:
                'Where hỏi nơi chốn nên chọn (A). (B) trả lời Yes cho câu Wh- và lặp từ "put", đây là bẫy. (C) trả lời số lượng.',
              vi: 'Tôi nên để mấy cái hộp này ở đâu? – Trong phòng kho nhé.',
            },
          ],
        },
        {
          id: 'd01-dx-g05',
          part: 2,
          audio: [{ s: 'M', a: 'au', t: 'When is the budget report due?', vi: 'Khi nào phải nộp báo cáo ngân sách?' }],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd01-dx-05',
              options: ["It's on the third floor.", 'By Friday afternoon.', "Yes, it's a good report."],
              optionsVi: ['Nó ở tầng ba.', 'Trước chiều thứ Sáu.', 'Vâng, đó là một bản báo cáo hay.'],
              answer: 1,
              tag: 'p2-wh',
              explain: 'When hỏi thời gian nên chọn "By Friday afternoon". "due" nghĩa là đến hạn.',
              vi: 'Khi nào phải nộp báo cáo ngân sách? – Trước chiều thứ Sáu.',
            },
          ],
        },
        {
          id: 'd01-dx-g06',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: "Who's leading the training session tomorrow?",
              vi: 'Ai sẽ phụ trách buổi đào tạo ngày mai?',
            },
          ],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd01-dx-06',
              options: ['It starts at nine.', 'I trained for a marathon.', 'Ms. Tanaka from Human Resources.'],
              optionsVi: [
                'Nó bắt đầu lúc 9 giờ.',
                'Tôi đã tập luyện để chạy marathon.',
                'Chị Tanaka bên phòng Nhân sự.',
              ],
              answer: 2,
              tag: 'p2-wh',
              explain: 'Who hỏi người nên chọn tên người. (B) lặp âm "train" là bẫy âm giống. (A) trả lời thời gian.',
              vi: 'Ai sẽ dẫn buổi đào tạo ngày mai? – Chị Tanaka bên phòng Nhân sự.',
            },
          ],
        },
        {
          id: 'd01-dx-g07',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: "Didn't you send the invoice to the client yesterday?",
              vi: 'Hôm qua anh chưa gửi hóa đơn cho khách hàng à?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd01-dx-07',
              options: ["I'll invoice you later.", 'Yes, right after lunch.', "She's a new client."],
              optionsVi: ['Tôi sẽ gửi hóa đơn cho anh sau.', 'Gửi rồi, ngay sau bữa trưa.', 'Cô ấy là khách hàng mới.'],
              answer: 1,
              tag: 'p2-yesno',
              explain:
                'Câu hỏi phủ định "Didn\'t you…?" vẫn trả lời như câu thường: đã gửi thì nói Yes. (A) và (C) lặp từ invoice, client.',
              vi: 'Hôm qua bạn chưa gửi hóa đơn cho khách à? – Có, ngay sau bữa trưa.',
            },
          ],
        },
        {
          id: 'd01-dx-g08',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: 'Would you like to join us for dinner tonight, or are you busy?',
              vi: 'Tối nay bạn đi ăn tối với bọn mình không, hay bạn bận?',
            },
          ],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd01-dx-08',
              options: [
                'Yes, the restaurant is downtown.',
                'Dinner was delicious.',
                'I have to finish a report, unfortunately.',
              ],
              optionsVi: [
                'Vâng, nhà hàng ở trung tâm.',
                'Bữa tối rất ngon.',
                'Tiếc quá, mình phải làm xong một bản báo cáo.',
              ],
              answer: 2,
              tag: 'p2-indirect',
              explain:
                'Câu hỏi lựa chọn (A hay B) không trả lời Yes/No. (C) từ chối gián tiếp: bận làm báo cáo nghĩa là "busy". Dạng trả lời gián tiếp rất hay là đáp án đúng.',
              vi: 'Tối nay đi ăn với bọn mình không, hay bạn bận? – Tiếc là mình phải làm xong báo cáo.',
            },
          ],
        },
        {
          id: 'd01-dx-g09',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Why was the meeting moved to Thursday?',
              vi: 'Sao cuộc họp bị dời sang thứ Năm vậy?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd01-dx-09',
              options: ['Room 302.', 'It lasted two hours.', 'Because the director is out of town.'],
              optionsVi: ['Phòng 302.', 'Nó kéo dài hai tiếng.', 'Vì giám đốc đi công tác.'],
              answer: 2,
              tag: 'p2-wh',
              explain: 'Why hỏi lý do, đáp án thường bắt đầu bằng Because hoặc To + V.',
              vi: 'Sao cuộc họp bị dời sang thứ Năm? – Vì giám đốc đi công tác.',
            },
          ],
        },
        {
          id: 'd01-dx-g10',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: "The printer on this floor isn't working again.",
              vi: 'Máy in ở tầng này lại hỏng nữa rồi.',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd01-dx-10',
              options: ['Print twenty copies.', "I'll call the technician.", 'Yes, I work on this floor.'],
              optionsVi: ['In hai mươi bản.', 'Để tôi gọi kỹ thuật viên.', 'Vâng, tôi làm việc ở tầng này.'],
              answer: 1,
              tag: 'p2-statement',
              explain:
                'Câu trần thuật nêu một vấn đề, nên đáp án là cách giải quyết. (A) lặp gốc "print", (C) lặp "floor", "work".',
              vi: 'Máy in tầng này lại hỏng rồi. – Để tôi gọi kỹ thuật.',
            },
          ],
        },
        {
          id: 'd01-dx-g11',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: 'How often do you check the inventory?',
              vi: 'Bạn kiểm tra hàng tồn kho bao lâu một lần?',
            },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd01-dx-11',
              options: ['About fifty items.', 'Once a week.', 'In the warehouse.'],
              optionsVi: ['Khoảng năm mươi món.', 'Mỗi tuần một lần.', 'Trong nhà kho.'],
              answer: 1,
              tag: 'p2-wh',
              explain: 'How often hỏi tần suất. Khác với How many (số lượng, đáp án A) và Where (nơi chốn, đáp án C).',
              vi: 'Bạn kiểm kho bao lâu một lần? – Mỗi tuần một lần.',
            },
          ],
        },

        // ---------------- PART 3 ----------------
        {
          id: 'd01-dx-g12',
          part: 3,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: "Hi, this is Laura from Brightline Design. We ordered twenty office chairs from your store last week, but they haven't arrived yet. They were supposed to be delivered on Monday.",
              vi: 'Chào anh, tôi là Laura bên Brightline Design. Tuần trước chúng tôi đặt hai mươi chiếc ghế văn phòng ở cửa hàng anh nhưng đến giờ vẫn chưa nhận được. Lẽ ra hàng phải giao vào thứ Hai.',
            },
            {
              s: 'M',
              a: 'us',
              t: "I'm sorry about that. Let me check your order. It looks like there was a problem with one of our delivery trucks. The chairs will arrive tomorrow morning.",
              vi: 'Tôi rất xin lỗi. Để tôi kiểm tra đơn hàng của chị. Có vẻ một xe giao hàng của chúng tôi bị trục trặc. Ghế sẽ đến vào sáng mai.',
            },
            {
              s: 'W',
              a: 'gb',
              t: "That's a relief. We're opening our new office on Thursday, so we really need them by then.",
              vi: 'Vậy thì may quá. Thứ Năm chúng tôi khai trương văn phòng mới nên thật sự cần ghế trước hôm đó.',
            },
            {
              s: 'M',
              a: 'us',
              t: "I understand. To apologize for the delay, we'll take fifteen percent off your order.",
              vi: 'Tôi hiểu. Để xin lỗi vì giao chậm, chúng tôi sẽ giảm 15% cho đơn hàng của chị.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-12',
              stem: 'Why is the woman calling?',
              options: [
                'To ask about a late delivery',
                'To place an order',
                'To cancel a purchase',
                'To request a catalog',
              ],
              answer: 0,
              tag: 'p3-gist',
              explain:
                'Ngay câu đầu: ghế đã đặt "haven\'t arrived yet", tức giao trễ. Câu hỏi mục đích nằm ở đầu hội thoại.',
            },
            {
              id: 'd01-dx-13',
              stem: 'What does the woman say will happen on Thursday?',
              options: [
                'A sale will begin.',
                'A new office will open.',
                'An interview will take place.',
                'A truck will be repaired.',
              ],
              answer: 1,
              tag: 'p3-detail',
              explain:
                '"We\'re opening our new office on Thursday." Bắt keyword Thursday trong câu hỏi rồi chờ nó xuất hiện.',
            },
            {
              id: 'd01-dx-14',
              stem: 'What does the man offer?',
              options: ['Free installation', 'A full refund', 'A discount', 'Express shipping'],
              answer: 2,
              tag: 'p3-detail',
              explain:
                '"take fifteen percent off" được paraphrase thành "A discount". Đáp án đúng ít khi lặp nguyên văn.',
            },
          ],
        },
        {
          id: 'd01-dx-g13',
          part: 3,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: 'Jenna, are you going to the workshop on the new accounting software this afternoon?',
              vi: 'Jenna, chiều nay chị có đi buổi hướng dẫn phần mềm kế toán mới không?',
            },
            {
              s: 'W',
              a: 'us',
              t: "I'd like to, but I have a client meeting at two. Do you know if there will be another session?",
              vi: 'Tôi muốn đi lắm, nhưng 2 giờ tôi có cuộc họp với khách hàng. Anh có biết sẽ có buổi khác không?',
            },
            {
              s: 'M',
              a: 'au',
              t: "I don't think so, but the IT department said they'd record it and post the video on the company intranet.",
              vi: 'Chắc là không, nhưng phòng IT nói họ sẽ quay lại và đăng video lên mạng nội bộ công ty.',
            },
            {
              s: 'W',
              a: 'us',
              t: "Great. Then I'll watch it this evening. By the way, do you know who's running the session?",
              vi: 'Tuyệt. Vậy tối nay tôi sẽ xem. À, anh có biết ai phụ trách buổi đó không?',
            },
            {
              s: 'M',
              a: 'au',
              t: 'Ken Morales. He helped choose the software, so he knows it really well.',
              vi: 'Ken Morales. Anh ấy tham gia chọn phần mềm nên hiểu nó rất rõ.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-15',
              stem: 'What are the speakers mainly discussing?',
              options: ['A client complaint', 'A job opening', 'A training workshop', 'A budget report'],
              answer: 2,
              tag: 'p3-gist',
              explain: '"the workshop on the new accounting software" là buổi đào tạo phần mềm mới.',
            },
            {
              id: 'd01-dx-16',
              stem: 'Why is the woman unable to attend?',
              options: [
                'She is on vacation.',
                'She has a client meeting.',
                'She is not feeling well.',
                'She has to train new staff.',
              ],
              answer: 1,
              tag: 'p3-detail',
              explain: '"I have a client meeting at two."',
            },
            {
              id: 'd01-dx-17',
              stem: 'What will the woman probably do this evening?',
              options: ['Watch a video', 'Call Ken Morales', 'Install some software', 'Write a report'],
              answer: 0,
              tag: 'p3-inference',
              explain: 'Bộ phận IT sẽ đăng video ghi hình, và cô ấy nói "I\'ll watch it this evening".',
            },
          ],
        },
        {
          id: 'd01-dx-g14',
          part: 3,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: "Hello, I'm calling from Kestrel Engineering. We're holding a retirement party for one of our managers next Friday, and we'd like to order catering for about forty people.",
              vi: 'Xin chào, tôi gọi từ Kestrel Engineering. Thứ Sáu tới chúng tôi tổ chức tiệc nghỉ hưu cho một quản lý và muốn đặt đồ ăn cho khoảng bốn mươi người.',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'Certainly. We have several lunch packages. Most of our customers choose the buffet, which includes salads, three main dishes, and dessert.',
              vi: 'Dạ được ạ. Chúng tôi có nhiều gói tiệc trưa. Phần lớn khách chọn buffet, gồm salad, ba món chính và tráng miệng.',
            },
            {
              s: 'W',
              a: 'au',
              t: 'That sounds good. One of our staff members is vegetarian, though. Is that a problem?',
              vi: 'Nghe ổn đấy. Nhưng có một nhân viên của chúng tôi ăn chay. Như vậy có sao không?',
            },
            {
              s: 'M',
              a: 'gb',
              t: "Not at all. I can add a vegetarian main dish at no extra charge. I'll e-mail you a menu and a price quote this afternoon.",
              vi: 'Không sao cả. Tôi có thể thêm một món chính chay mà không tính thêm tiền. Chiều nay tôi sẽ gửi email thực đơn và báo giá cho anh.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-18',
              stem: 'What event is the woman planning?',
              options: ['A product launch', 'A training day', 'A client visit', 'A retirement party'],
              answer: 3,
              tag: 'p3-gist',
              explain: '"We\'re holding a retirement party" là tiệc nghỉ hưu.',
            },
            {
              id: 'd01-dx-19',
              stem: 'What concern does the woman mention?',
              options: [
                'A staff member has a dietary restriction.',
                'The price is too high.',
                'The party room is too small.',
                'The date may change.',
              ],
              answer: 0,
              tag: 'p3-detail',
              explain:
                '"vegetarian" (ăn chay) được paraphrase thành "dietary restriction" (hạn chế ăn uống). Hãy nhớ cặp này.',
            },
            {
              id: 'd01-dx-20',
              stem: 'What will the man send the woman?',
              options: ['A contract', 'A menu and a price estimate', 'A discount coupon', 'Directions to the venue'],
              answer: 1,
              tag: 'p3-detail',
              explain: '"a menu and a price quote" được paraphrase thành "a menu and a price estimate".',
            },
          ],
        },

        // ---------------- PART 4 ----------------
        {
          id: 'd01-dx-g15',
          part: 4,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Hi, this is Daniel Kim from Parkview Dental Clinic, calling for Ms. Rivera.',
              vi: 'Xin chào, tôi là Daniel Kim từ Phòng khám nha khoa Parkview, gọi cho chị Rivera.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "I'm calling to remind you of your appointment with Dr. Lee tomorrow at ten thirty.",
              vi: 'Tôi gọi để nhắc chị lịch hẹn với bác sĩ Lee lúc 10 giờ 30 sáng mai.',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'Please note that our clinic has moved to a new location at 85 Harbor Street, just across from the city library.',
              vi: 'Xin lưu ý phòng khám đã chuyển đến địa chỉ mới ở số 85 đường Harbor, ngay đối diện thư viện thành phố.',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'Parking is available behind the building.',
              vi: 'Có chỗ đậu xe phía sau tòa nhà.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "If you need to reschedule, please call us at 555-0142 before five o'clock today. Thank you.",
              vi: 'Nếu cần đổi lịch, chị vui lòng gọi số 555-0142 trước 5 giờ chiều nay. Xin cảm ơn.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-21',
              stem: 'What is the purpose of the message?',
              options: [
                'To announce a new service',
                'To remind a patient of an appointment',
                'To request a payment',
                'To introduce a new dentist',
              ],
              answer: 1,
              tag: 'p4-purpose',
              explain: '"I\'m calling to remind you of your appointment". Mục đích nằm ở 1–2 câu đầu.',
            },
            {
              id: 'd01-dx-22',
              stem: 'What does the speaker say about the clinic?',
              options: [
                'It has moved to a new address.',
                'It is closed tomorrow.',
                'It has hired more staff.',
                'It offers free parking.',
              ],
              answer: 0,
              tag: 'p4-detail',
              explain:
                '"our clinic has moved to a new location". (D) là bẫy: bài chỉ nói có chỗ đậu xe, không nói miễn phí.',
            },
            {
              id: 'd01-dx-23',
              stem: 'How can the listener change the appointment?',
              options: [
                'By sending an e-mail',
                'By visiting the library',
                'By calling the clinic before 5 P.M.',
                'By going online',
              ],
              answer: 2,
              tag: 'p4-detail',
              explain: '"If you need to reschedule, please call us … before five o\'clock today."',
            },
          ],
        },
        {
          id: 'd01-dx-g16',
          part: 4,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: 'Good morning, everyone. Before we start, I have some good news.',
              vi: 'Chào buổi sáng mọi người. Trước khi bắt đầu, tôi có một tin vui.',
            },
            {
              s: 'W',
              a: 'us',
              t: "Our team's sales increased by twelve percent last quarter, mainly because of the new online ordering system.",
              vi: 'Doanh số của nhóm mình quý trước tăng 12%, chủ yếu nhờ hệ thống đặt hàng trực tuyến mới.',
            },
            {
              s: 'W',
              a: 'us',
              t: 'To celebrate, the company is giving everyone an extra day off next month.',
              vi: 'Để ăn mừng, công ty cho mọi người nghỉ thêm một ngày vào tháng sau.',
            },
            {
              s: 'W',
              a: 'us',
              t: 'Now, as you know, our office will be painted next week, so starting Monday, please work from the meeting rooms on the third floor.',
              vi: 'Còn như mọi người đã biết, tuần sau văn phòng sẽ được sơn lại, nên từ thứ Hai mọi người làm việc ở các phòng họp tầng ba nhé.',
            },
            {
              s: 'W',
              a: 'us',
              t: 'Maria will send you a seating chart today.',
              vi: 'Hôm nay Maria sẽ gửi sơ đồ chỗ ngồi cho mọi người.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-24',
              stem: 'According to the speaker, what caused the increase in sales?',
              options: [
                'Lower prices',
                'A television advertisement',
                'More sales staff',
                'A new online ordering system',
              ],
              answer: 3,
              tag: 'p4-detail',
              explain: '"mainly because of the new online ordering system".',
            },
            {
              id: 'd01-dx-25',
              stem: 'What will employees receive?',
              options: ['An additional holiday', 'A cash bonus', 'New laptops', 'A gift card'],
              answer: 0,
              tag: 'p4-detail',
              explain: '"an extra day off" được paraphrase thành "an additional holiday".',
            },
            {
              id: 'd01-dx-26',
              stem: 'Why will employees work in a different area next week?',
              options: [
                'New furniture is arriving.',
                'The office will be painted.',
                'A client is visiting.',
                'The elevator is broken.',
              ],
              answer: 1,
              tag: 'p4-detail',
              explain: '"our office will be painted next week, so … work from the meeting rooms".',
            },
          ],
        },

        // ---------------- PART 5 ----------------
        {
          id: 'd01-dx-g17',
          part: 5,
          questions: [
            {
              id: 'd01-dx-27',
              stem: "The marketing team will present its ------- for the new campaign at Monday's meeting.",
              options: ['propose', 'proposal', 'proposed', 'proposing'],
              answer: 1,
              tag: 'word-form',
              explain: 'Sau tính từ sở hữu "its" cần danh từ, nên chọn proposal (bản đề xuất).',
              vi: 'Nhóm marketing sẽ trình bày đề xuất cho chiến dịch mới tại cuộc họp thứ Hai.',
            },
            {
              id: 'd01-dx-28',
              stem: 'Ms. Chen ------- the quarterly report to her supervisor yesterday afternoon.',
              options: ['submits', 'will submit', 'submitted', 'has submitted'],
              answer: 2,
              tag: 'tense',
              explain:
                '"yesterday afternoon" là mốc quá khứ xác định nên dùng quá khứ đơn. Hiện tại hoàn thành không đi với mốc thời gian cụ thể.',
              vi: 'Chị Chen đã nộp báo cáo quý cho quản lý vào chiều hôm qua.',
            },
            {
              id: 'd01-dx-29',
              stem: 'All employees must wear their ID badges ------- they are in the building.',
              options: ['while', 'during', 'because of', 'despite'],
              answer: 0,
              tag: 'conjunction',
              explain:
                'Sau chỗ trống là mệnh đề (they are…) nên cần liên từ "while". During, because of, despite là giới từ, chỉ đi với danh từ.',
              vi: 'Mọi nhân viên phải đeo thẻ khi ở trong tòa nhà.',
            },
            {
              id: 'd01-dx-30',
              stem: 'The new software is ------- easier to use than the previous version.',
              options: ['very', 'more', 'most', 'much'],
              answer: 3,
              tag: 'comparison',
              explain:
                'Nhấn mạnh so sánh hơn (easier … than) dùng much, far, even. Không dùng "very" trước so sánh hơn.',
              vi: 'Phần mềm mới dễ dùng hơn nhiều so với phiên bản trước.',
            },
            {
              id: 'd01-dx-31',
              stem: 'Applicants should send a résumé and cover letter ------- Ms. Patel by March 15.',
              options: ['at', 'to', 'on', 'with'],
              answer: 1,
              tag: 'preposition',
              explain: 'send something to somebody: gửi cái gì cho ai.',
              vi: 'Ứng viên nên gửi CV và thư xin việc cho chị Patel trước ngày 15/3.',
            },
            {
              id: 'd01-dx-32',
              stem: 'The hotel offers ------- breakfast to all guests who stay more than two nights.',
              options: ['mandatory', 'eventual', 'previous', 'complimentary'],
              answer: 3,
              tag: 'vocab',
              explain:
                'complimentary là miễn phí, tặng kèm. Mandatory là bắt buộc, không hợp nghĩa. Từ này có trong bộ từ vựng hôm nay.',
              vi: 'Khách sạn tặng bữa sáng miễn phí cho khách ở từ ba đêm.',
            },
            {
              id: 'd01-dx-33',
              stem: 'Mr. Ito asked us to complete the survey -------.',
              options: ['careful', 'carefully', 'care', 'carefulness'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Câu đã đủ động từ (complete) và tân ngữ (the survey). Chỗ trống ở cuối câu bổ nghĩa cho động từ nên cần trạng từ.',
              vi: 'Anh Ito nhờ chúng tôi điền khảo sát cẩn thận.',
            },
            {
              id: 'd01-dx-34',
              stem: 'Each of the new interns ------- a laptop on the first day.',
              options: ['receive', 'receiving', 'receives', 'have received'],
              answer: 2,
              tag: 'sv-agreement',
              explain: '"Each of + danh từ số nhiều" vẫn đi với động từ số ít, nên chọn receives.',
              vi: 'Mỗi thực tập sinh mới nhận một máy tính xách tay vào ngày đầu.',
            },
            {
              id: 'd01-dx-35',
              stem: 'The conference room ------- by the cleaning staff every evening.',
              options: ['cleans', 'is cleaned', 'cleaning', 'has cleaning'],
              answer: 1,
              tag: 'passive',
              explain:
                'Phòng họp không tự dọn và phía sau có "by the cleaning staff", nên dùng bị động. "every evening" là thói quen, nên dùng hiện tại đơn: is cleaned.',
              vi: 'Phòng hội nghị được nhân viên vệ sinh dọn mỗi tối.',
            },
            {
              id: 'd01-dx-36',
              stem: 'Please contact Mr. Lopez, ------- is in charge of the event.',
              options: ['who', 'which', 'whom', 'whose'],
              answer: 0,
              tag: 'relative',
              explain:
                'Thay cho người (Mr. Lopez) và đứng làm chủ ngữ của "is" nên dùng who. Whom là tân ngữ, whose chỉ sở hữu.',
              vi: 'Vui lòng liên hệ anh Lopez, người phụ trách sự kiện.',
            },
            {
              id: 'd01-dx-37',
              stem: 'The factory has ------- increased its production since installing new machines.',
              options: ['significant', 'significance', 'significantly', 'signify'],
              answer: 2,
              tag: 'word-form',
              explain: 'Giữa trợ động từ "has" và động từ chính "increased" cần trạng từ.',
              vi: 'Nhà máy đã tăng sản lượng đáng kể từ khi lắp máy mới.',
            },
            {
              id: 'd01-dx-38',
              stem: 'If you have any questions about the new policy, please contact ------- directly.',
              options: ['I', 'me', 'my', 'mine'],
              answer: 1,
              tag: 'pronoun',
              explain: 'Sau động từ "contact" cần đại từ tân ngữ: me.',
              vi: 'Nếu có thắc mắc về chính sách mới, vui lòng liên hệ trực tiếp với tôi.',
            },
            {
              id: 'd01-dx-39',
              stem: 'The shipment was delayed ------- bad weather in the region.',
              options: ['because', 'although', 'due to', 'so that'],
              answer: 2,
              tag: 'conjunction',
              explain:
                '"bad weather" là cụm danh từ, không phải mệnh đề, nên cần giới từ due to. Because, although, so that phải đi với mệnh đề.',
              vi: 'Lô hàng bị chậm do thời tiết xấu trong khu vực.',
            },
            {
              id: 'd01-dx-40',
              stem: 'Our customer service representatives are available ------- 9 A.M. and 6 P.M. on weekdays.',
              options: ['from', 'between', 'during', 'within'],
              answer: 1,
              tag: 'preposition',
              explain: 'Cặp cố định: between … and …. Nếu dùng "from" thì phải đi với "to".',
              vi: 'Nhân viên chăm sóc khách hàng làm việc từ 9 giờ sáng đến 6 giờ chiều các ngày trong tuần.',
            },
            {
              id: 'd01-dx-41',
              stem: 'Sales of the new smartphone have been ------- than expected.',
              options: ['strong', 'strongly', 'stronger', 'strongest'],
              answer: 2,
              tag: 'comparison',
              explain: 'Có "than" thì dùng so sánh hơn: stronger.',
              vi: 'Doanh số điện thoại mới cao hơn dự kiến.',
            },
            {
              id: 'd01-dx-42',
              stem: 'The manager was very ------- with the results of the customer survey.',
              options: ['satisfy', 'satisfying', 'satisfaction', 'satisfied'],
              answer: 3,
              tag: 'word-form',
              explain: 'Sau "was very" cần tính từ. Người cảm thấy hài lòng thì dùng -ed: satisfied with.',
              vi: 'Người quản lý rất hài lòng với kết quả khảo sát khách hàng.',
            },
          ],
        },

        // ---------------- PART 6 ----------------
        {
          id: 'd01-dx-g18',
          part: 6,
          passages: [
            {
              kind: 'email',
              meta: [
                ['To', 'All staff'],
                ['From', 'Facilities Management'],
                ['Subject', 'Parking lot repairs'],
              ],
              body: 'Dear staff,\n\nPlease be aware that the north parking lot will be closed for repairs from June 3 to June 7. During this time, employees {{1}} in the south lot or on Grant Street.\n\nThe south lot has fewer spaces. {{2}}, we encourage you to share rides with coworkers whenever possible. {{3}}\n\nWe apologize for any {{4}} this may cause. Thank you for your patience.\n\nFacilities Management',
              vi: 'Gửi toàn thể nhân viên,\n\nXin lưu ý bãi đỗ xe phía bắc sẽ đóng cửa để sửa chữa từ ngày 3 đến ngày 7 tháng 6. Trong thời gian này, nhân viên (1) nên đỗ xe ở bãi phía nam hoặc trên đường Grant.\n\nBãi phía nam có ít chỗ hơn. (2) Vì vậy, chúng tôi khuyến khích mọi người đi chung xe với đồng nghiệp khi có thể. (3) Bảng đăng ký đi chung xe được dán ở phòng nghỉ.\n\nChúng tôi xin lỗi vì mọi (4) bất tiện có thể gây ra. Cảm ơn sự kiên nhẫn của các bạn.\n\nBan Quản lý cơ sở vật chất',
            },
          ],
          questions: [
            {
              id: 'd01-dx-43',
              options: ['park', 'parked', 'should park', 'parking'],
              answer: 2,
              tag: 'verb-form',
              explain:
                'Đây là lời hướng dẫn cho tương lai (bãi xe sẽ đóng), nên dùng "should park". "parked" là quá khứ, không hợp.',
            },
            {
              id: 'd01-dx-44',
              options: ['However', 'Therefore', 'Instead', 'Otherwise'],
              answer: 1,
              tag: 'p6-context',
              explain:
                'Ít chỗ đậu xe dẫn đến kết quả là khuyến khích đi chung xe. Đây là quan hệ nguyên nhân – kết quả nên dùng Therefore.',
            },
            {
              id: 'd01-dx-45',
              options: [
                'The repairs were completed ahead of schedule.',
                'A sign-up sheet for carpooling is posted in the break room.',
                'Grant Street will be closed to traffic.',
                'The north lot is the largest on campus.',
              ],
              answer: 1,
              tag: 'p6-sentence',
              explain:
                'Câu trước nói về đi chung xe (share rides), câu (B) nối tiếp ý đó: có bảng đăng ký đi chung xe. (A) mâu thuẫn vì việc sửa chưa diễn ra. (C) mâu thuẫn vì vừa bảo đậu xe ở Grant Street.',
            },
            {
              id: 'd01-dx-46',
              options: ['inconvenience', 'inconvenient', 'inconveniently', 'convenient'],
              answer: 0,
              tag: 'word-form',
              explain:
                'Sau "any" cần danh từ. "We apologize for any inconvenience" là câu xin lỗi cố định trong email công việc.',
            },
          ],
        },

        // ---------------- PART 7 ----------------
        {
          id: 'd01-dx-g19',
          part: 7,
          passages: [
            {
              kind: 'chat',
              messages: [
                {
                  name: 'Mai Nguyen',
                  time: '9:12 A.M.',
                  text: "Hi Tom, are you still at the printer's?",
                  vi: 'Chào Tom, anh vẫn đang ở tiệm in à?',
                },
                {
                  name: 'Tom Baker',
                  time: '9:14 A.M.',
                  text: 'Yes. They just finished the brochures, but the color on the cover looks darker than the sample.',
                  vi: 'Ừ. Họ vừa in xong tờ quảng cáo, nhưng màu ở trang bìa trông đậm hơn bản mẫu.',
                },
                {
                  name: 'Mai Nguyen',
                  time: '9:15 A.M.',
                  text: 'Hmm. Is it something the client would notice?',
                  vi: 'Hừm. Khách hàng có nhận ra không nhỉ?',
                },
                {
                  name: 'Tom Baker',
                  time: '9:16 A.M.',
                  text: "Probably not, but I'll send you a photo.",
                  vi: 'Chắc là không, nhưng tôi sẽ gửi ảnh cho chị.',
                },
                {
                  name: 'Mai Nguyen',
                  time: '9:17 A.M.',
                  text: 'Thanks. The client meeting is at 11, so we need to decide quickly.',
                  vi: 'Cảm ơn anh. 11 giờ có cuộc họp với khách nên mình phải quyết định nhanh.',
                },
              ],
            },
          ],
          questions: [
            {
              id: 'd01-dx-47',
              stem: 'Where most likely is Mr. Baker?',
              options: ['At a print shop', "At a client's office", 'At a photo studio', 'At an airport'],
              answer: 0,
              tag: 'p7-inference',
              explain: '"at the printer\'s" là ở tiệm in, và "They just finished the brochures" xác nhận điều đó.',
            },
            {
              id: 'd01-dx-48',
              stem: 'At 9:16 A.M., what does Mr. Baker most likely mean when he writes, "Probably not"?',
              options: [
                'He is not sure he can attend the meeting.',
                'He thinks the color difference is minor.',
                'He has not received the sample.',
                'He will not send a photo.',
              ],
              answer: 1,
              tag: 'p7-inference',
              explain:
                'Anh ấy trả lời câu "Is it something the client would notice?". "Probably not" nghĩa là khách chắc không nhận ra, tức chênh lệch màu không đáng kể.',
            },
          ],
        },
        {
          id: 'd01-dx-g20',
          part: 7,
          passages: [
            {
              kind: 'notice',
              heading: 'Riverside Public Library – Notice to Patrons',
              body: 'Beginning on May 1, the library will extend its weekday hours. The main building will open at 8:00 A.M. instead of 9:00 A.M., and it will close at 9:00 P.M. Weekend hours will not change.\n\nIn addition, patrons can now reserve study rooms online at www.riversidelib.org/rooms. Rooms may be reserved for up to three hours per day. Patrons who do not arrive within fifteen minutes of their reservation time may lose the room to another patron.\n\nFor questions, please speak with a staff member at the information desk.',
              vi: 'Bắt đầu từ ngày 1 tháng 5, thư viện sẽ kéo dài giờ mở cửa các ngày trong tuần. Tòa nhà chính mở cửa lúc 8 giờ sáng thay vì 9 giờ, và đóng cửa lúc 9 giờ tối. Giờ mở cửa cuối tuần không thay đổi.\n\nNgoài ra, bạn đọc giờ có thể đặt phòng tự học trực tuyến tại www.riversidelib.org/rooms. Mỗi ngày được đặt phòng tối đa ba giờ. Bạn đọc không có mặt trong vòng mười lăm phút kể từ giờ đã đặt có thể bị mất phòng cho người khác.\n\nNếu có thắc mắc, vui lòng hỏi nhân viên tại quầy thông tin.',
            },
          ],
          questions: [
            {
              id: 'd01-dx-49',
              stem: 'What is the purpose of the notice?',
              options: [
                'To announce changes in services',
                'To advertise a book sale',
                'To recruit volunteers',
                'To explain a closure',
              ],
              answer: 0,
              tag: 'p7-purpose',
              explain: 'Thông báo nói về giờ mở cửa dài hơn và đặt phòng online, tức là thay đổi dịch vụ.',
            },
            {
              id: 'd01-dx-50',
              stem: 'What is indicated about weekend hours?',
              options: [
                'They will be longer.',
                'They will remain the same.',
                'They start on May 1.',
                'They are listed online.',
              ],
              answer: 1,
              tag: 'p7-detail',
              explain: '"Weekend hours will not change" được paraphrase thành "remain the same".',
            },
            {
              id: 'd01-dx-51',
              stem: 'What may happen if a patron is more than fifteen minutes late for a reservation?',
              options: [
                'A fee will be charged.',
                'The reservation will be extended.',
                'The room may be given to someone else.',
                'A staff member will call them.',
              ],
              answer: 2,
              tag: 'p7-detail',
              explain: '"may lose the room to another patron" được paraphrase thành "may be given to someone else".',
            },
          ],
        },
        {
          id: 'd01-dx-g21',
          part: 7,
          passages: [
            {
              kind: 'email',
              meta: [
                ['To', 'Sandra Okafor <s.okafor@lumenmail.com>'],
                ['From', 'Victor Hale <vhale@northbridgetech.com>'],
                ['Date', 'April 8'],
                ['Subject', 'Your application'],
              ],
              body: 'Dear Ms. Okafor,\n\nThank you for applying for the position of junior software developer at Northbridge Technologies. We were impressed by your résumé, especially your experience building mobile applications during your internship at Pixel Harbor.\n\nWe would like to invite you to a first interview at our office on April 15 at 2:00 P.M. The interview will last about one hour and will include a short coding exercise. Please bring a copy of your university transcript and a valid photo ID.\n\nIf this time is not convenient, please reply to this e-mail by April 11 so that we can arrange another time. We look forward to meeting you.\n\nSincerely,\nVictor Hale\nRecruiting Coordinator, Northbridge Technologies',
              vi: 'Kính gửi chị Okafor,\n\nCảm ơn chị đã ứng tuyển vị trí lập trình viên phần mềm junior tại Northbridge Technologies. Chúng tôi rất ấn tượng với hồ sơ của chị, đặc biệt là kinh nghiệm xây dựng ứng dụng di động trong thời gian thực tập tại Pixel Harbor.\n\nChúng tôi xin mời chị tham dự vòng phỏng vấn đầu tiên tại văn phòng lúc 2 giờ chiều ngày 15 tháng 4. Buổi phỏng vấn kéo dài khoảng một tiếng và có một bài kiểm tra lập trình ngắn. Vui lòng mang theo bản sao bảng điểm đại học và giấy tờ tùy thân có ảnh còn hiệu lực.\n\nNếu thời gian này không thuận tiện, vui lòng trả lời email này trước ngày 11 tháng 4 để chúng tôi sắp xếp giờ khác. Chúng tôi rất mong được gặp chị.\n\nTrân trọng,\nVictor Hale\nĐiều phối viên tuyển dụng, Northbridge Technologies',
            },
          ],
          questions: [
            {
              id: 'd01-dx-52',
              stem: 'Why was the e-mail sent?',
              options: [
                'To arrange a job interview',
                'To offer a promotion',
                'To request references',
                'To announce a training course',
              ],
              answer: 0,
              tag: 'p7-purpose',
              explain: '"We would like to invite you to a first interview" là mời phỏng vấn.',
            },
            {
              id: 'd01-dx-53',
              stem: 'What is mentioned about Ms. Okafor?',
              options: [
                'She has worked at Northbridge Technologies.',
                'She has experience developing mobile apps.',
                'She recently moved to a new city.',
                'She completed a coding exercise.',
              ],
              answer: 1,
              tag: 'p7-detail',
              explain:
                '"your experience building mobile applications during your internship". (A) sai vì cô ấy thực tập ở Pixel Harbor. (D) sai vì bài code sẽ làm trong buổi phỏng vấn.',
            },
            {
              id: 'd01-dx-54',
              stem: 'What is Ms. Okafor asked to bring?',
              options: ['A laptop', 'A reference letter', 'Her academic records', 'A portfolio'],
              answer: 2,
              tag: 'p7-detail',
              explain: '"university transcript" (bảng điểm) được paraphrase thành "academic records".',
            },
            {
              id: 'd01-dx-55',
              stem: 'The word "convenient" in paragraph 3, line 1, is closest in meaning to',
              options: ['comfortable', 'nearby', 'affordable', 'suitable'],
              answer: 3,
              tag: 'p7-vocab',
              explain:
                '"If this time is not convenient" nghĩa là nếu giờ này không phù hợp, nên chọn suitable. Câu đồng nghĩa phải xét theo ngữ cảnh, không chọn nghĩa phổ biến nhất.',
            },
          ],
        },
        {
          id: 'd01-dx-g22',
          part: 7,
          passages: [
            {
              kind: 'ad',
              heading: 'Greenleaf Office Supplies – Spring Sale',
              body: 'March 20–31 only\n\n• 20% off all printer paper and ink\n• 30% off desk chairs and filing cabinets\n• Free delivery on orders over $150\n\nMembers of the Greenleaf Rewards program receive an additional 5% off every purchase. Sign up for free at any store or at greenleaf.com.',
              vi: 'Chỉ từ ngày 20 đến 31 tháng 3\n\n• Giảm 20% tất cả giấy in và mực in\n• Giảm 30% ghế làm việc và tủ hồ sơ\n• Miễn phí giao hàng cho đơn trên 150 đô la\n\nThành viên chương trình Greenleaf Rewards được giảm thêm 5% cho mọi lần mua. Đăng ký miễn phí tại bất kỳ cửa hàng nào hoặc tại greenleaf.com.',
            },
            {
              kind: 'email',
              meta: [
                ['To', 'customerservice@greenleaf.com'],
                ['From', 'Ahmed Rahimi'],
                ['Date', 'April 2'],
                ['Subject', 'Order #58213'],
              ],
              body: "Hello,\n\nI placed an order on March 29 for two desk chairs and three boxes of printer paper. The total came to $210. I am a Greenleaf Rewards member, but I don't think the extra member discount was applied to my order. Could you please check this and refund the difference to my credit card?\n\nAlso, the chairs arrived yesterday, but one of them is missing a wheel. Please let me know how I can get a replacement part.\n\nThank you,\nAhmed Rahimi",
              vi: 'Xin chào,\n\nTôi đặt hàng ngày 29 tháng 3 gồm hai ghế làm việc và ba thùng giấy in, tổng cộng 210 đô la. Tôi là thành viên Greenleaf Rewards nhưng hình như đơn hàng chưa được trừ phần giảm giá thêm cho thành viên. Anh chị vui lòng kiểm tra và hoàn phần chênh lệch vào thẻ tín dụng của tôi được không?\n\nNgoài ra, ghế đã giao tới hôm qua nhưng một chiếc bị thiếu bánh xe. Vui lòng cho tôi biết làm sao để nhận linh kiện thay thế.\n\nCảm ơn,\nAhmed Rahimi',
            },
          ],
          questions: [
            {
              id: 'd01-dx-56',
              stem: 'What is the advertisement mainly about?',
              options: ['A new store location', 'A limited-time sale', 'A new product line', 'Membership fees'],
              answer: 1,
              tag: 'p7-purpose',
              explain: '"Spring Sale – March 20–31 only" là đợt giảm giá có thời hạn.',
            },
            {
              id: 'd01-dx-57',
              stem: 'According to the advertisement, how can customers receive free delivery?',
              options: [
                'By joining a rewards program',
                'By ordering online',
                'By spending more than $150',
                'By shopping before March 20',
              ],
              answer: 2,
              tag: 'p7-detail',
              explain: '"Free delivery on orders over $150".',
            },
            {
              id: 'd01-dx-58',
              stem: "What is suggested about Mr. Rahimi's order?",
              options: [
                'It qualified for free delivery.',
                'It was placed after the sale ended.',
                'It was paid for in cash.',
                'It included filing cabinets.',
              ],
              answer: 0,
              tag: 'p7-cross',
              explain:
                'Đối chiếu hai văn bản: đơn $210 lớn hơn $150 (quảng cáo), nên được miễn phí giao. (B) sai vì 29/3 vẫn trong đợt sale. (C) sai vì anh ấy trả bằng thẻ tín dụng.',
            },
            {
              id: 'd01-dx-59',
              stem: 'What discount does Mr. Rahimi believe is missing from his order?',
              options: ['20 percent', '30 percent', '15 percent', '5 percent'],
              answer: 3,
              tag: 'p7-cross',
              explain:
                'Email nói "the extra member discount", còn quảng cáo cho biết thành viên được giảm thêm 5%. Phải ghép hai đoạn mới ra đáp án.',
            },
            {
              id: 'd01-dx-60',
              stem: 'What problem does Mr. Rahimi mention?',
              options: [
                'An item was delivered late.',
                'A chair is missing a part.',
                'He received the wrong paper.',
                'He was charged twice.',
              ],
              answer: 1,
              tag: 'p7-detail',
              explain: '"one of them is missing a wheel" được paraphrase thành "missing a part".',
            },
          ],
        },
      ],
    },

    {
      id: 'd01-wordform',
      title: 'Luyện từ loại',
      kind: 'practice',
      minutes: 8,
      intro: '15 câu Part 5 chỉ về từ loại. Áp dụng quy trình 3 bước, cố gắng dưới 20 giây mỗi câu.',
      groups: [
        {
          id: 'd01-wf-g01',
          part: 5,
          questions: [
            {
              id: 'd01-wf-01',
              stem: 'The ------- of the new branch office is scheduled for next month.',
              options: ['open', 'opening', 'opened', 'opens'],
              answer: 1,
              tag: 'word-form',
              explain: 'Giữa "The" và "of" cần danh từ: opening (lễ khai trương).',
              vi: 'Lễ khai trương văn phòng chi nhánh mới dự kiến vào tháng sau.',
            },
            {
              id: 'd01-wf-02',
              stem: 'Ms. Rossi gave a very ------- presentation on market trends.',
              options: ['inform', 'information', 'informative', 'informatively'],
              answer: 2,
              tag: 'word-form',
              explain: 'Trước danh từ "presentation" và sau "very" cần tính từ, có đuôi -ive.',
              vi: 'Chị Rossi có bài thuyết trình rất bổ ích về xu hướng thị trường.',
            },
            {
              id: 'd01-wf-03',
              stem: 'Customers can ------- their orders online 24 hours a day.',
              options: ['track', 'tracking', 'tracker', 'tracked'],
              answer: 0,
              tag: 'word-form',
              explain: 'Sau động từ khuyết thiếu "can" dùng động từ nguyên mẫu.',
              vi: 'Khách hàng có thể theo dõi đơn hàng trực tuyến 24 giờ mỗi ngày.',
            },
            {
              id: 'd01-wf-04',
              stem: "The company's profits rose ------- after the new product was launched.",
              options: ['sharp', 'sharpness', 'sharpen', 'sharply'],
              answer: 3,
              tag: 'word-form',
              explain: '"rose" là nội động từ (không có tân ngữ) nên theo sau là trạng từ: rose sharply (tăng mạnh).',
              vi: 'Lợi nhuận công ty tăng mạnh sau khi ra mắt sản phẩm mới.',
            },
            {
              id: 'd01-wf-05',
              stem: 'All ------- must complete the online safety course before starting work.',
              options: ['employ', 'employment', 'employees', 'employed'],
              answer: 2,
              tag: 'word-form',
              explain: 'Chủ ngữ là người phải làm khóa học, và "All" đi với danh từ số nhiều, nên chọn employees.',
              vi: 'Mọi nhân viên phải hoàn thành khóa an toàn trực tuyến trước khi bắt đầu làm việc.',
            },
            {
              id: 'd01-wf-06',
              stem: 'The director was ------- by the high quality of the proposals.',
              options: ['impressed', 'impress', 'impressive', 'impression'],
              answer: 0,
              tag: 'word-form',
              explain: 'Giám đốc là người bị gây ấn tượng ("by the quality…"), nên dùng -ed: impressed.',
              vi: 'Giám đốc ấn tượng với chất lượng cao của các đề xuất.',
            },
            {
              id: 'd01-wf-07',
              stem: 'Please make sure the documents are ------- signed before sending them.',
              options: ['proper', 'properly', 'property', 'propriety'],
              answer: 1,
              tag: 'word-form',
              explain: 'Giữa "are" và V3 "signed" cần trạng từ.',
              vi: 'Hãy chắc chắn tài liệu đã được ký đúng cách trước khi gửi.',
            },
            {
              id: 'd01-wf-08',
              stem: 'Our new website is more ------- than the old one.',
              options: ['use', 'user', 'useful', 'usefully'],
              answer: 2,
              tag: 'word-form',
              explain: 'Sau "is more … than" cần tính từ (so sánh hơn của tính từ dài).',
              vi: 'Trang web mới hữu ích hơn trang cũ.',
            },
            {
              id: 'd01-wf-09',
              stem: 'The hotel staff responded ------- to every guest request.',
              options: ['quick', 'quickness', 'quicken', 'quickly'],
              answer: 3,
              tag: 'word-form',
              explain: '"responded" là nội động từ, cần trạng từ bổ nghĩa.',
              vi: 'Nhân viên khách sạn phản hồi nhanh mọi yêu cầu của khách.',
            },
            {
              id: 'd01-wf-10',
              stem: 'We received several ------- for the marketing manager position.',
              options: ['apply', 'applicable', 'applications', 'applied'],
              answer: 2,
              tag: 'word-form',
              explain: 'Sau "several" cần danh từ số nhiều. Nhận được hồ sơ thì là applications.',
              vi: 'Chúng tôi nhận được một số hồ sơ cho vị trí trưởng phòng marketing.',
            },
            {
              id: 'd01-wf-11',
              stem: 'The training session was ------- useful for new staff.',
              options: ['extremely', 'extreme', 'extremity', 'extremes'],
              answer: 0,
              tag: 'word-form',
              explain: 'Đứng trước tính từ "useful" để bổ nghĩa cho nó, cần trạng từ.',
              vi: 'Buổi đào tạo cực kỳ hữu ích cho nhân viên mới.',
            },
            {
              id: 'd01-wf-12',
              stem: 'Mr. Grant is ------- for approving all travel expenses.',
              options: ['responsible', 'responsibility', 'responsibly', 'respond'],
              answer: 0,
              tag: 'word-form',
              explain: 'Sau "is" cần tính từ, và cụm cố định là "be responsible for".',
              vi: 'Anh Grant chịu trách nhiệm duyệt mọi chi phí công tác.',
            },
            {
              id: 'd01-wf-13',
              stem: 'The ------- between the two companies will create the largest retailer in the region.',
              options: ['merge', 'merger', 'merged', 'merging'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Giữa "The" và "between" cần danh từ. Khi có danh từ thật (merger) thì ưu tiên nó hơn dạng V-ing.',
              vi: 'Việc sáp nhập hai công ty sẽ tạo ra nhà bán lẻ lớn nhất khu vực.',
            },
            {
              id: 'd01-wf-14',
              stem: 'Due to ------- demand, the concert has added a second show.',
              options: ['increase', 'increasing', 'increasingly', 'increases'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Trước danh từ "demand" cần tính từ. V-ing được dùng như tính từ: increasing demand (nhu cầu ngày càng tăng).',
              vi: 'Do nhu cầu ngày càng tăng, buổi hòa nhạc đã thêm suất diễn thứ hai.',
            },
            {
              id: 'd01-wf-15',
              stem: 'Visitors are asked to speak ------- in the library.',
              options: ['quiet', 'quietness', 'quieten', 'quietly'],
              answer: 3,
              tag: 'word-form',
              explain: 'Bổ nghĩa cho động từ "speak" cần trạng từ.',
              vi: 'Khách được yêu cầu nói nhỏ trong thư viện.',
            },
          ],
        },
      ],
    },
  ],
};
