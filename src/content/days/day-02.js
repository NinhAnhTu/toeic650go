/*
  Ngày 2 – Thì động từ cơ bản và Part 1.
  Toàn bộ câu hỏi do toeic650go tự soạn theo format TOEIC Listening & Reading hiện hành.
*/
export default {
  day: 2,
  title: 'Thì động từ và mô tả tranh',
  focus: 'Part 5 · Part 1',
  summary:
    'Câu chia thì chiếm khoảng 4–5 câu Part 5 mỗi đề và giải được bằng một từ chỉ thời gian. Cùng ngữ pháp đó quyết định đáp án Part 1: đang làm, đang được làm hay đã được làm.',
  plan: [
    { step: 'lesson', label: 'Bài học: thì động từ và câu Part 1', minutes: 30 },
    { step: 'practice', label: 'Luyện 20 câu chia thì', minutes: 20, set: 'd02-tense' },
    { step: 'listen', label: 'Nghe 6 tranh Part 1', minutes: 15, set: 'd02-part1' },
    { step: 'recap', label: 'Ôn lại từ loại Ngày 1, 10 câu', minutes: 10, set: 'd02-recap' },
    { step: 'vocab', label: '20 từ vựng Part 1: động tác và đồ vật', minutes: 15 },
    { step: 'review', label: 'Chữa câu sai trong Sổ lỗi', minutes: 30 },
  ],

  lesson: {
    title: 'Thì động từ trong Part 5 và Part 1',
    intro:
      'Khi 4 đáp án là cùng một động từ ở các dạng khác nhau (present, presented, will present, has presented), đó là câu chia thì. Đừng dịch cả câu. Tìm từ chỉ thời gian trước, rồi kiểm tra chủ ngữ số ít hay số nhiều và câu chủ động hay bị động.',
    sections: [
      {
        heading: 'Dấu hiệu thời gian quyết định thì',
        paragraphs: ['Thuộc bảng này là giải được phần lớn câu chia thì trong 10 giây.'],
        table: {
          head: ['Thì', 'Dấu hiệu hay gặp', 'Ví dụ'],
          rows: [
            ['Hiện tại đơn', 'usually, often, every week, each month', 'The team meets every Monday.'],
            ['Hiện tại tiếp diễn', 'now, right now, at the moment, currently', 'She is making a call right now.'],
            ['Hiện tại hoàn thành', 'since, for, yet, already, so far, recently', 'He has worked here since 2019.'],
            ['Quá khứ đơn', 'yesterday, last week, ago, in 2023', 'The package arrived yesterday.'],
            ['Quá khứ tiếp diễn', 'while, when + quá khứ đơn', 'I was reading when he called.'],
            ['Quá khứ hoàn thành', 'by the time + quá khứ, before + quá khứ', 'It had started before we arrived.'],
            ['Tương lai đơn', 'tomorrow, next month, soon, as soon as', 'The office will open next month.'],
          ],
        },
        note: 'Bẫy hay gặp: "last Friday", "yesterday", "ago" đi với quá khứ đơn, không bao giờ đi với hiện tại hoàn thành.',
      },
      {
        heading: 'Ba bước kiểm tra',
        list: [
          'Tìm từ chỉ thời gian trong câu, gạch bỏ các thì không khớp',
          'Nhìn chủ ngữ: số ít đi với has, is, was, động từ thêm -s; số nhiều thì không',
          'Hỏi chủ ngữ tự làm hay được làm. Vật được làm thì dùng bị động be + V3',
        ],
        note: 'Each, every, the number of đi với động từ số ít. A number of đi với số nhiều.',
      },
      {
        heading: 'Thì trong câu Part 1',
        paragraphs: [
          'Part 1 dùng đúng 4 dạng động từ. Nhìn trong tranh có người hay không là loại được một nửa đáp án.',
        ],
        table: {
          head: ['Dạng', 'Nghĩa', 'Khi nào đúng'],
          rows: [
            ['is/are + V-ing', 'Người đang làm', 'Có người đang làm đúng hành động đó'],
            ['is/are being + V3', 'Vật đang được làm', 'Phải có người đang tác động lên vật'],
            ['has/have been + V3', 'Vật đã được làm xong', 'Tranh không người, vật ở trạng thái sẵn'],
            ['is/are + V3 (placed, stacked)', 'Trạng thái', 'Mô tả vị trí đồ vật'],
          ],
        },
        examples: [
          {
            en: 'Boxes have been stacked on the shelves.',
            vi: 'Các thùng đã được xếp lên kệ.',
            note: 'Tranh không có người: chọn bị động hoàn thành.',
          },
          {
            en: 'Shelves are being assembled.',
            vi: 'Các kệ đang được lắp ráp.',
            note: 'Chỉ đúng khi có người đang lắp. Tranh không người mà đáp án có "being" thì gần như chắc chắn sai.',
          },
        ],
      },
      {
        heading: 'Hai bẫy Part 1',
        examples: [
          {
            en: "She's wearing glasses. / She's putting on glasses.",
            vi: 'Cô ấy đang đeo kính (trạng thái). / Cô ấy đang đeo kính vào (hành động).',
            note: 'wearing là đang mặc, đang đeo sẵn. putting on là động tác đang mặc vào. Đề hay dùng putting on để bẫy.',
          },
          {
            en: 'He is using a photocopier. / He is repairing a photocopier.',
            vi: 'Anh ấy đang dùng máy photocopy. / Anh ấy đang sửa máy photocopy.',
            note: 'Đáp án sai thường nhắc đúng đồ vật trong tranh nhưng sai hành động. Nghe động từ, không chỉ nghe danh từ.',
          },
        ],
      },
    ],
  },

  vocabTitle: 'Part 1: động tác và đồ vật',
  vocab: [
    {
      word: 'stack',
      ipa: '/stæk/',
      pos: 'v, n',
      vi: 'xếp chồng; chồng (giấy, hộp)',
      example: 'Chairs have been stacked against the wall.',
    },
    { word: 'arrange', ipa: '/əˈreɪndʒ/', pos: 'v', vi: 'sắp xếp', example: 'Some flowers are arranged in a vase.' },
    {
      word: 'lean against',
      ipa: '/liːn əˈɡenst/',
      pos: 'phr v',
      vi: 'dựa vào',
      example: 'A ladder is leaning against the wall.',
    },
    { word: 'hang', ipa: '/hæŋ/', pos: 'v', vi: 'treo', example: 'A picture is hanging above the sofa.' },
    {
      word: 'pile',
      ipa: '/paɪl/',
      pos: 'n, v',
      vi: 'đống; chất thành đống',
      example: 'Papers are piled on the desk.',
    },
    { word: 'rack', ipa: '/ræk/', pos: 'n', vi: 'giá, kệ để đồ', example: 'Coats are hanging on a rack.' },
    { word: 'drawer', ipa: '/drɔːr/', pos: 'n', vi: 'ngăn kéo', example: 'She is opening a drawer.' },
    {
      word: 'cabinet',
      ipa: '/ˈkæbɪnət/',
      pos: 'n',
      vi: 'tủ (hồ sơ, đồ dùng)',
      example: 'The files are kept in a cabinet.',
    },
    {
      word: 'photocopier',
      ipa: '/ˈfoʊtoʊkɑːpiər/',
      pos: 'n',
      vi: 'máy photocopy',
      example: 'He is using the photocopier.',
    },
    { word: 'water', ipa: '/ˈwɔːtər/', pos: 'v', vi: 'tưới (cây)', example: 'A woman is watering some plants.' },
    { word: 'sweep', ipa: '/swiːp/', pos: 'v', vi: 'quét', example: 'A man is sweeping the floor.' },
    {
      word: 'load',
      ipa: '/loʊd/',
      pos: 'v',
      vi: 'chất (hàng) lên',
      example: 'Workers are loading boxes onto a truck.',
    },
    { word: 'unload', ipa: '/ʌnˈloʊd/', pos: 'v', vi: 'dỡ hàng xuống', example: 'They are unloading a van.' },
    {
      word: 'occupied',
      ipa: '/ˈɑːkjupaɪd/',
      pos: 'adj',
      vi: 'có người ngồi, đang được dùng',
      example: 'All the seats are occupied.',
    },
    { word: 'vacant', ipa: '/ˈveɪkənt/', pos: 'adj', vi: 'trống', example: 'Some tables are vacant.' },
    {
      word: 'line up',
      ipa: '/laɪn ʌp/',
      pos: 'phr v',
      vi: 'xếp hàng',
      example: 'Customers are lining up at the counter.',
    },
    { word: 'face', ipa: '/feɪs/', pos: 'v', vi: 'quay mặt về phía', example: 'The chairs are facing the screen.' },
    {
      word: 'adjust',
      ipa: '/əˈdʒʌst/',
      pos: 'v',
      vi: 'điều chỉnh',
      example: 'She is adjusting the height of her chair.',
    },
    {
      word: 'browse',
      ipa: '/braʊz/',
      pos: 'v',
      vi: 'xem lướt (hàng, sách)',
      example: 'A man is browsing in a bookstore.',
    },
    {
      word: 'park',
      ipa: '/pɑːrk/',
      pos: 'v',
      vi: 'đỗ (xe)',
      example: 'Some bicycles have been parked in a row.',
    },
  ],

  sets: [
    {
      id: 'd02-tense',
      title: 'Luyện chia thì',
      kind: 'practice',
      minutes: 20,
      intro: '20 câu Part 5 về thì, hòa hợp chủ vị và bị động. Tìm từ chỉ thời gian trước khi nhìn đáp án.',
      groups: [
        {
          id: 'd02-tn-g01',
          part: 5,
          questions: [
            {
              id: 'd02-tn-01',
              stem: 'Ms. Patel ------- the quarterly report to the board last Friday.',
              options: ['presents', 'presented', 'will present', 'has presented'],
              answer: 1,
              tag: 'tense',
              explain:
                '"last Friday" là thời điểm cụ thể trong quá khứ nên dùng quá khứ đơn. Hiện tại hoàn thành (D) không đi với mốc thời gian quá khứ.',
              vi: 'Cô Patel đã trình bày báo cáo quý cho hội đồng vào thứ Sáu tuần trước.',
            },
            {
              id: 'd02-tn-02',
              stem: 'The new branch office ------- next month, according to the company newsletter.',
              options: ['opened', 'has opened', 'will open', 'was opening'],
              answer: 2,
              tag: 'tense',
              explain: '"next month" chỉ tương lai nên chọn "will open".',
              vi: 'Theo bản tin công ty, văn phòng chi nhánh mới sẽ mở vào tháng sau.',
            },
            {
              id: 'd02-tn-03',
              stem: 'Mr. Lee ------- in the marketing department since 2019.',
              options: ['works', 'worked', 'has worked', 'is working'],
              answer: 2,
              tag: 'tense',
              explain:
                '"since 2019" là việc bắt đầu trong quá khứ và kéo dài tới nay, dùng hiện tại hoàn thành "has worked".',
              vi: 'Anh Lee làm ở phòng marketing từ năm 2019.',
            },
            {
              id: 'd02-tn-04',
              stem: 'Please keep your voice down; the director ------- an important call right now.',
              options: ['makes', 'is making', 'made', 'has made'],
              answer: 1,
              tag: 'tense',
              explain: '"right now" là đang diễn ra nên dùng hiện tại tiếp diễn "is making".',
              vi: 'Vui lòng nói nhỏ, giám đốc đang có cuộc gọi quan trọng.',
            },
            {
              id: 'd02-tn-05',
              stem: 'The shipping company usually ------- packages within three business days.',
              options: ['deliver', 'delivers', 'delivering', 'is delivered'],
              answer: 1,
              tag: 'tense',
              explain:
                '"usually" chỉ thói quen nên dùng hiện tại đơn. Chủ ngữ "The shipping company" số ít nên động từ thêm -s.',
              vi: 'Công ty vận chuyển thường giao hàng trong vòng ba ngày làm việc.',
            },
            {
              id: 'd02-tn-06',
              stem: 'By the time the conference started, most participants ------- their seats.',
              options: ['take', 'have taken', 'had taken', 'will take'],
              answer: 2,
              tag: 'tense',
              explain: '"By the time + quá khứ đơn" thì việc xảy ra trước đó dùng quá khứ hoàn thành "had taken".',
              vi: 'Lúc hội nghị bắt đầu, phần lớn người tham dự đã ngồi vào chỗ.',
            },
            {
              id: 'd02-tn-07',
              stem: 'The training manual ------- last week, so employees can download it now.',
              options: ['updated', 'was updated', 'updates', 'is updating'],
              answer: 1,
              tag: 'passive',
              explain:
                'Tài liệu không tự cập nhật mà "được cập nhật", nên dùng bị động. "last week" là quá khứ: "was updated".',
              vi: 'Tài liệu đào tạo đã được cập nhật tuần trước nên giờ nhân viên có thể tải về.',
            },
            {
              id: 'd02-tn-08',
              stem: 'We ------- the results of the customer survey yet.',
              options: ["don't receive", "didn't receive", "haven't received", "won't receive"],
              answer: 2,
              tag: 'tense',
              explain: '"yet" ở cuối câu phủ định đi với hiện tại hoàn thành: "haven\'t received".',
              vi: 'Chúng tôi vẫn chưa nhận được kết quả khảo sát khách hàng.',
            },
            {
              id: 'd02-tn-09',
              stem: 'Each of the applicants ------- a short interview with the hiring manager.',
              options: ['have', 'has', 'having', 'are having'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                '"Each of + danh từ số nhiều" vẫn là chủ ngữ số ít, nên chọn "has". Đây là bẫy hay gặp vì ngay trước chỗ trống là "applicants".',
              vi: 'Mỗi ứng viên có một buổi phỏng vấn ngắn với quản lý tuyển dụng.',
            },
            {
              id: 'd02-tn-10',
              stem: 'If the weather is good tomorrow, the company picnic ------- at Lakeside Park.',
              options: ['holds', 'held', 'will be held', 'has held'],
              answer: 2,
              tag: 'passive',
              explain:
                'Buổi dã ngoại "được tổ chức" nên dùng bị động, "tomorrow" là tương lai: "will be held". Mệnh đề If dùng hiện tại, mệnh đề chính dùng tương lai.',
              vi: 'Nếu mai trời đẹp, buổi dã ngoại của công ty sẽ được tổ chức ở công viên Lakeside.',
            },
            {
              id: 'd02-tn-11',
              stem: 'Ms. Garcia ------- to Tokyo twice so far this year for client meetings.',
              options: ['travels', 'has traveled', 'will travel', 'travel'],
              answer: 1,
              tag: 'tense',
              explain: '"so far" (tính tới giờ) là dấu hiệu của hiện tại hoàn thành: "has traveled".',
              vi: 'Từ đầu năm tới giờ cô Garcia đã đi Tokyo hai lần để gặp khách hàng.',
            },
            {
              id: 'd02-tn-12',
              stem: 'The maintenance team ------- the elevators every Monday morning.',
              options: ['inspect', 'inspects', 'inspecting', 'is inspected'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                '"every Monday" là thói quen nên dùng hiện tại đơn. "The maintenance team" là một nhóm, tính là số ít: "inspects". (D) là bị động, sai vì nhóm bảo trì tự kiểm tra.',
              vi: 'Nhóm bảo trì kiểm tra thang máy vào mỗi sáng thứ Hai.',
            },
            {
              id: 'd02-tn-13',
              stem: 'Sales of the new tablet ------- sharply since the price was reduced.',
              options: ['increase', 'increased', 'have increased', 'will increase'],
              answer: 2,
              tag: 'tense',
              explain: '"since + mốc quá khứ" đi với hiện tại hoàn thành. Chủ ngữ là "Sales" số nhiều nên dùng "have".',
              vi: 'Doanh số máy tính bảng mới tăng mạnh từ khi giảm giá.',
            },
            {
              id: 'd02-tn-14',
              stem: 'Mr. Kim was reviewing the contract when his manager ------- him.',
              options: ['calls', 'called', 'has called', 'is calling'],
              answer: 1,
              tag: 'tense',
              explain:
                'Một việc đang diễn ra (was reviewing) thì việc khác xen vào, việc xen vào dùng quá khứ đơn "called".',
              vi: 'Anh Kim đang xem lại hợp đồng thì quản lý gọi anh ấy.',
            },
            {
              id: 'd02-tn-15',
              stem: 'The board of directors ------- the proposal at its next meeting.',
              options: ['discussed', 'has discussed', 'will discuss', 'discussing'],
              answer: 2,
              tag: 'tense',
              explain: '"next meeting" là cuộc họp sắp tới nên dùng tương lai "will discuss".',
              vi: 'Hội đồng quản trị sẽ thảo luận đề xuất trong cuộc họp tới.',
            },
            {
              id: 'd02-tn-16',
              stem: 'All visitors ------- to sign in at the front desk.',
              options: ['require', 'requiring', 'are required', 'have required'],
              answer: 2,
              tag: 'passive',
              explain:
                'Khách "được yêu cầu" ký tên, không phải khách yêu cầu. Cấu trúc "be required to do" (bị yêu cầu làm gì) rất hay gặp.',
              vi: 'Mọi khách đến thăm phải ký tên ở quầy lễ tân.',
            },
            {
              id: 'd02-tn-17',
              stem: 'At the moment, our sales team ------- on a new advertising campaign.',
              options: ['works', 'is working', 'worked', 'has been worked'],
              answer: 1,
              tag: 'tense',
              explain:
                '"At the moment" là đang diễn ra nên dùng hiện tại tiếp diễn. (D) là bị động, sai vì "work on" không dùng bị động ở đây.',
              vi: 'Hiện giờ nhóm bán hàng của chúng tôi đang làm một chiến dịch quảng cáo mới.',
            },
            {
              id: 'd02-tn-18',
              stem: 'The package ------- yesterday, but no one was in the office to receive it.',
              options: ['arrives', 'arrived', 'has arrived', 'will arrive'],
              answer: 1,
              tag: 'tense',
              explain: '"yesterday" đi với quá khứ đơn "arrived". Vế sau "no one was" cũng ở quá khứ.',
              vi: 'Gói hàng đến hôm qua nhưng không có ai ở văn phòng để nhận.',
            },
            {
              id: 'd02-tn-19',
              stem: 'Ms. Wong ------- her presentation as soon as the projector is fixed.',
              options: ['started', 'has started', 'will start', 'was starting'],
              answer: 2,
              tag: 'tense',
              explain:
                'Sau "as soon as" dùng hiện tại (is fixed) nhưng nghĩa là tương lai, nên mệnh đề chính dùng "will start".',
              vi: 'Cô Wong sẽ bắt đầu thuyết trình ngay khi máy chiếu được sửa xong.',
            },
            {
              id: 'd02-tn-20',
              stem: 'The office supplies ------- by Brighton Stationers for over ten years.',
              options: ['provide', 'are providing', 'have been provided', 'were provide'],
              answer: 2,
              tag: 'passive',
              explain:
                'Văn phòng phẩm "được cung cấp" bởi Brighton Stationers (có "by") nên dùng bị động. "for over ten years" là kéo dài tới nay: hiện tại hoàn thành bị động "have been provided".',
              vi: 'Văn phòng phẩm do Brighton Stationers cung cấp đã hơn mười năm nay.',
            },
          ],
        },
      ],
    },

    {
      id: 'd02-part1',
      title: 'Part 1: mô tả tranh',
      kind: 'practice',
      minutes: 15,
      intro: '6 tranh: 3 tranh mới và 3 tranh của Ngày 1 với câu mô tả khác. Nghe động từ, không chỉ nghe danh từ.',
      groups: [
        {
          id: 'd02-p1-g01',
          part: 1,
          scene: 'plants',
          accent: 'us',
          questions: [
            {
              id: 'd02-p1-01',
              options: [
                "She's watering some plants.",
                "She's planting a tree in the yard.",
                "She's opening a window.",
                'Some flowers are being arranged in a vase.',
              ],
              optionsVi: [
                'Cô ấy đang tưới mấy chậu cây.',
                'Cô ấy đang trồng một cái cây ngoài sân.',
                'Cô ấy đang mở cửa sổ.',
                'Vài bông hoa đang được cắm vào bình.',
              ],
              answer: 0,
              tag: 'p1-photo',
              explain:
                'Cô ấy cầm bình tưới hướng vào chậu cây: "watering". (B) "planting" là trồng cây, sai hành động. (C) có cửa sổ nhưng cô ấy không mở. (D) không có bình hoa.',
            },
          ],
        },
        {
          id: 'd02-p1-g02',
          part: 1,
          scene: 'bikes',
          accent: 'gb',
          questions: [
            {
              id: 'd02-p1-02',
              options: [
                'A man is riding a bicycle.',
                'Some bicycles have been parked in a row.',
                'Bicycles are being repaired.',
                'Some bicycles are leaning against a tree.',
              ],
              optionsVi: [
                'Một người đàn ông đang đạp xe.',
                'Vài chiếc xe đạp đã được đỗ thành hàng.',
                'Xe đạp đang được sửa.',
                'Vài chiếc xe đạp đang dựa vào một cái cây.',
              ],
              answer: 1,
              tag: 'p1-photo',
              explain:
                'Tranh không có người nên loại (A) và (C) "are being repaired". Xe đỗ cạnh lan can, không dựa vào cây. Câu đúng dùng bị động hoàn thành "have been parked in a row".',
            },
          ],
        },
        {
          id: 'd02-p1-g03',
          part: 1,
          scene: 'copier',
          accent: 'au',
          questions: [
            {
              id: 'd02-p1-03',
              options: [
                "He's repairing a machine.",
                "He's carrying a box of paper.",
                "He's using a photocopier.",
                "He's reading a document.",
              ],
              optionsVi: [
                'Anh ấy đang sửa một cái máy.',
                'Anh ấy đang bê một thùng giấy.',
                'Anh ấy đang dùng máy photocopy.',
                'Anh ấy đang đọc một tài liệu.',
              ],
              answer: 2,
              tag: 'p1-photo',
              explain:
                'Anh ấy bấm bảng điều khiển của máy: "using a photocopier". (A) nhắc đúng cái máy nhưng sai hành động "repairing", đây là bẫy hay gặp.',
            },
          ],
        },
        {
          id: 'd02-p1-g04',
          part: 1,
          scene: 'desk',
          accent: 'us',
          questions: [
            {
              id: 'd02-p1-04',
              options: [
                'A woman is leaving the office.',
                'A woman is seated at a desk.',
                'A plant is being watered.',
                'Some windows are being cleaned.',
              ],
              optionsVi: [
                'Một người phụ nữ đang rời văn phòng.',
                'Một người phụ nữ đang ngồi ở bàn làm việc.',
                'Một chậu cây đang được tưới.',
                'Vài ô cửa sổ đang được lau.',
              ],
              answer: 1,
              tag: 'p1-photo',
              explain:
                '"is seated" là trạng thái đang ngồi. (C) và (D) dùng "being" nhưng không ai đang tưới cây hay lau cửa.',
            },
          ],
        },
        {
          id: 'd02-p1-g05',
          part: 1,
          scene: 'shelves',
          accent: 'au',
          questions: [
            {
              id: 'd02-p1-05',
              options: [
                'Some boxes are being carried.',
                'Some shelves are empty.',
                'Boxes have been placed on shelves.',
                'A worker is climbing a ladder.',
              ],
              optionsVi: [
                'Vài thùng hàng đang được bê đi.',
                'Vài kệ đang trống.',
                'Các thùng hàng đã được đặt lên kệ.',
                'Một công nhân đang leo thang.',
              ],
              answer: 2,
              tag: 'p1-photo',
              explain:
                'Không có người nên loại (A) và (D). Kệ nào cũng có thùng nên (B) sai. "have been placed" là đã được đặt sẵn.',
            },
          ],
        },
        {
          id: 'd02-p1-g06',
          part: 1,
          scene: 'meeting',
          accent: 'gb',
          questions: [
            {
              id: 'd02-p1-06',
              options: [
                'Some people are shaking hands.',
                'A projector is being turned off.',
                'A man is standing near a screen.',
                'Chairs are stacked in a corner.',
              ],
              optionsVi: [
                'Vài người đang bắt tay nhau.',
                'Một máy chiếu đang được tắt.',
                'Một người đàn ông đang đứng gần màn chiếu.',
                'Ghế được xếp chồng ở góc phòng.',
              ],
              answer: 2,
              tag: 'p1-photo',
              explain:
                'Người thuyết trình đứng cạnh màn chiếu có biểu đồ. Không ai bắt tay, và ghế đang có người ngồi chứ không xếp chồng.',
            },
          ],
        },
      ],
    },

    {
      id: 'd02-recap',
      title: 'Ôn lại từ loại',
      kind: 'practice',
      minutes: 10,
      intro: '10 câu từ loại để nhắc lại bài Ngày 1. Ôn cách quãng như vậy giúp nhớ lâu hơn học dồn.',
      groups: [
        {
          id: 'd02-rc-g01',
          part: 5,
          questions: [
            {
              id: 'd02-rc-01',
              stem: 'The company announced a ------- increase in profits.',
              options: ['significant', 'significantly', 'significance', 'signify'],
              answer: 0,
              tag: 'word-form',
              explain: 'Giữa "a" và danh từ "increase" cần tính từ: "significant".',
              vi: 'Công ty công bố lợi nhuận tăng đáng kể.',
            },
            {
              id: 'd02-rc-02',
              stem: 'Please read the instructions ------- before using the machine.',
              options: ['careful', 'carefully', 'care', 'caring'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Sau cụm động từ + tân ngữ "read the instructions" cần trạng từ bổ nghĩa cho động từ: "carefully".',
              vi: 'Vui lòng đọc kỹ hướng dẫn trước khi dùng máy.',
            },
            {
              id: 'd02-rc-03',
              stem: 'Mr. Chen is responsible for the ------- of new staff.',
              options: ['train', 'trained', 'training', 'trainer'],
              answer: 2,
              tag: 'word-form',
              explain:
                'Sau "the" và trước "of" cần danh từ. "trainer" là người huấn luyện, không hợp nghĩa. "the training of new staff" là việc đào tạo nhân viên mới.',
              vi: 'Anh Chen phụ trách việc đào tạo nhân viên mới.',
            },
            {
              id: 'd02-rc-04',
              stem: 'The hotel offers ------- rooms at reasonable prices.',
              options: ['comfort', 'comfortable', 'comfortably', 'comforts'],
              answer: 1,
              tag: 'word-form',
              explain: 'Trước danh từ "rooms" cần tính từ: "comfortable".',
              vi: 'Khách sạn có phòng thoải mái với giá hợp lý.',
            },
            {
              id: 'd02-rc-05',
              stem: 'Our ------- with the supplier will end in March.',
              options: ['agree', 'agreeable', 'agreement', 'agreed'],
              answer: 2,
              tag: 'word-form',
              explain: 'Sau tính từ sở hữu "Our" cần danh từ. Hậu tố -ment là danh từ: "agreement".',
              vi: 'Hợp đồng của chúng tôi với nhà cung cấp sẽ hết hạn vào tháng Ba.',
            },
            {
              id: 'd02-rc-06',
              stem: 'Sales have ------- improved since the new manager arrived.',
              options: ['steady', 'steadily', 'steadiness', 'steadied'],
              answer: 1,
              tag: 'word-form',
              explain: 'Giữa trợ động từ "have" và động từ chính "improved" cần trạng từ: "steadily".',
              vi: 'Doanh số cải thiện đều đặn từ khi quản lý mới về.',
            },
            {
              id: 'd02-rc-07',
              stem: 'All ------- must wear a visitor badge in the factory.',
              options: ['visit', 'visitors', 'visiting', 'visited'],
              answer: 1,
              tag: 'word-form',
              explain: 'Sau "All" và trước động từ "must wear" cần danh từ số nhiều chỉ người: "visitors".',
              vi: 'Mọi khách tham quan phải đeo thẻ khách trong nhà máy.',
            },
            {
              id: 'd02-rc-08',
              stem: 'The new scheduling software is very ------- for busy teams.',
              options: ['use', 'useful', 'usefully', 'usage'],
              answer: 1,
              tag: 'word-form',
              explain: 'Sau "is very" cần tính từ: "useful". Hậu tố -ful là tính từ.',
              vi: 'Phần mềm lên lịch mới rất hữu ích cho các nhóm bận rộn.',
            },
            {
              id: 'd02-rc-09',
              stem: 'The director gave a ------- presentation about the merger.',
              options: ['persuade', 'persuasion', 'persuasive', 'persuasively'],
              answer: 2,
              tag: 'word-form',
              explain: 'Giữa "a" và danh từ "presentation" cần tính từ. Hậu tố -ive là tính từ: "persuasive".',
              vi: 'Giám đốc có bài thuyết trình đầy sức thuyết phục về việc sáp nhập.',
            },
            {
              id: 'd02-rc-10',
              stem: 'Applicants should send their résumés ------- to the human resources manager.',
              options: ['direct', 'directly', 'direction', 'director'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Câu đã đủ chủ ngữ, động từ, tân ngữ. Chỗ trống bổ nghĩa cho động từ "send" nên cần trạng từ "directly".',
              vi: 'Ứng viên nên gửi hồ sơ trực tiếp cho trưởng phòng nhân sự.',
            },
          ],
        },
      ],
    },
  ],
};
