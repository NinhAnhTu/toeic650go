/*
  Ngày 4 – Giới từ, Part 2 Yes/No, Part 4 và Part 6.
  Ngày 3 không còn câu sai. Giữ Part 4 và Part 6 vì là hai phần thấp nhất ở bài chẩn đoán.
  Toàn bộ câu hỏi do toeic650go tự soạn theo format TOEIC Listening & Reading hiện hành.
*/
export default {
  day: 4,
  title: 'Giới từ và câu hỏi Yes/No',
  focus: 'Part 5 · Part 2 · Part 4 · Part 6',
  summary:
    'Giới từ thời gian và nơi chốn, cách phân biệt by với until, despite với although. Nghe 12 câu Part 2 dạng Yes/No, lựa chọn và đề nghị. Thêm 2 bài nói Part 4 và 2 đoạn Part 6, hai phần thấp điểm nhất trong bài chẩn đoán.',
  plan: [
    { step: 'lesson', label: 'Bài học: giới từ, Part 2 Yes/No, Part 6', minutes: 30 },
    { step: 'practice', label: 'Luyện 20 câu giới từ', minutes: 15, set: 'd04-prep' },
    { step: 'listen', label: 'Nghe 12 câu Part 2 Yes/No, lựa chọn, đề nghị', minutes: 15, set: 'd04-part2' },
    { step: 'talks', label: 'Nghe 2 bài nói Part 4', minutes: 15, set: 'd04-part4' },
    { step: 'texts', label: 'Điền 2 đoạn văn Part 6', minutes: 15, set: 'd04-part6' },
    { step: 'vocab', label: '20 từ vựng chủ đề Mua hàng và giao hàng', minutes: 15 },
    { step: 'review', label: 'Chữa câu sai trong Sổ lỗi', minutes: 20 },
  ],

  lesson: {
    title: 'Giới từ, Part 2 Yes/No và Part 6',
    intro:
      'Câu giới từ có 4 đáp án đều là từ ngắn như at, on, by, until. Nhìn danh từ ngay sau chỗ trống trước: đó là giờ, ngày, tháng, một nơi hay một khoảng thời gian. Phần lớn câu giải được chỉ bằng danh từ đó.',
    sections: [
      {
        heading: 'At, on, in: từ điểm nhỏ tới khoảng lớn',
        paragraphs: [
          'Cùng một quy luật cho thời gian và nơi chốn: at là một điểm, on là một ngày hoặc một bề mặt, in là bên trong.',
        ],
        table: {
          head: ['Giới từ', 'Thời gian', 'Nơi chốn'],
          rows: [
            ['at', 'Giờ: at 9:30, at noon', 'Địa điểm cụ thể: at the station, at the front desk'],
            ['on', 'Ngày, thứ: on Tuesday, on March 3', 'Bề mặt, tầng, tên đường: on the shelf, on the third floor'],
            ['in', 'Tháng, năm, mùa: in May, in 2026', 'Bên trong, thành phố: in the drawer, in Chicago'],
          ],
        },
        note: 'Bẫy hay gặp: in the morning nhưng on Tuesday morning. Có thứ hoặc ngày đi kèm thì dùng on.',
      },
      {
        heading: 'Các cặp giới từ thời gian dễ nhầm',
        paragraphs: [
          'Các cặp này có nghĩa tiếng Việt gần giống nhau, nên đừng chọn theo bản dịch. Hãy nhìn động từ và danh từ phía sau.',
        ],
        table: {
          head: ['Giới từ', 'Dùng khi', 'Ví dụ'],
          rows: [
            ['by', 'Hạn chót, việc xong trước mốc đó', 'Return the form by Friday.'],
            ['until', 'Trạng thái kéo dài tới mốc đó', 'The store is open until 8 P.M.'],
            ['for', 'Độ dài: for + số lượng thời gian', 'for six years'],
            ['since', 'Mốc bắt đầu, đi với hiện tại hoàn thành', 'since 2019'],
            ['during', 'Trong lúc một sự kiện: during + danh từ', 'during the meeting'],
            ['within', 'Trong vòng: within + số lượng thời gian', 'within 30 days'],
          ],
        },
        note: 'Thử nhanh by và until: việc làm một lần là xong (return, submit, finish) thì dùng by. Việc kéo dài (stay, remain, be open) thì dùng until.',
      },
      {
        heading: 'Giới từ hay liên từ',
        paragraphs: [
          'Đáp án có cả despite và although thì đề đang hỏi phía sau là cụm danh từ hay một câu có chủ ngữ và động từ.',
        ],
        table: {
          head: ['Nghĩa', '+ Cụm danh từ', '+ Chủ ngữ và động từ'],
          rows: [
            ['Vì', 'because of, due to', 'because, since'],
            ['Mặc dù', 'despite, in spite of', 'although, even though'],
            ['Trong khi', 'during', 'while'],
          ],
        },
        examples: [
          {
            en: 'Despite the high price, the new tablet sold well.',
            vi: 'Dù giá cao, máy tính bảng mới vẫn bán chạy.',
            note: 'Phía sau là the high price, một cụm danh từ, nên dùng despite.',
          },
          {
            en: 'Although the price was high, the new tablet sold well.',
            vi: 'Dù giá cao, máy tính bảng mới vẫn bán chạy.',
            note: 'Phía sau là the price was, có chủ ngữ và động từ, nên dùng although.',
          },
        ],
        note: 'Cụm cố định nên thuộc: responsible for, available to, located on/in/at, across the street from, until further notice.',
      },
      {
        heading: 'Part 2: câu hỏi không có từ để hỏi',
        paragraphs: [
          'Câu Yes/No hiếm khi được trả lời bằng một chữ Yes gọn gàng. Hãy nghe cả ý, đừng chỉ chờ chữ Yes hoặc No.',
        ],
        table: {
          head: ['Dạng câu', 'Đáp án thường là', 'Bẫy hay gặp'],
          rows: [
            ['Has the…? Do you…?', 'Yes/No kèm thông tin, hoặc trả lời vòng', 'Yes kèm thông tin không liên quan'],
            [
              "Isn't…? Didn't…?",
              'Trả lời như câu hỏi thường: đúng là Yes, không đúng là No',
              'Dịch kiểu tiếng Việt rồi trả lời ngược',
            ],
            ["…, haven't you?", 'Giống câu phủ định ở trên', 'Từ nghe gần giống từ trong câu hỏi'],
            ['A or B?', 'Chọn một trong hai, hoặc cả hai, hoặc không cái nào', 'Trả lời Yes hoặc No'],
            [
              "Could you…? Why don't we…?",
              "Sure, That's a good idea, hoặc lý do từ chối",
              "Trả lời Because cho Why don't we",
            ],
          ],
        },
        note: "Why don't we là lời rủ, không phải câu hỏi lý do. Đáp án bắt đầu bằng Because gần như luôn sai.",
      },
      {
        heading: 'Part 6: đọc rộng hơn một câu',
        paragraphs: [
          'Mỗi đoạn Part 6 có 4 câu. Một số câu giải được như Part 5, số còn lại phải đọc câu đứng trước và sau chỗ trống.',
        ],
        list: [
          'Đọc câu đầu để biết ai viết cho ai và về việc gì',
          'Gặp câu giới từ, từ loại, đại từ: giải ngay như Part 5',
          'Gặp từ nối (As a result, However): hỏi câu sau là kết quả, trái ngược hay ví dụ của câu trước',
          'Gặp câu chia thì: tìm ngày tháng trong cả đoạn, không chỉ trong câu đó',
          'Câu chèn cả câu thì làm cuối. Đáp án đúng phải nối được với câu ngay trước, thường qua the, this, it hoặc one',
        ],
        note: 'Mục tiêu giờ làm: khoảng 2 phút rưỡi cho một đoạn 4 câu.',
      },
    ],
  },

  vocabTitle: 'Mua hàng và giao hàng',
  vocab: [
    {
      word: 'shipment',
      ipa: '/ˈʃɪpmənt/',
      pos: 'n',
      vi: 'lô hàng',
      example: 'The shipment arrived two days late.',
    },
    {
      word: 'supplier',
      ipa: '/səˈplaɪər/',
      pos: 'n',
      vi: 'nhà cung cấp',
      example: 'We ordered boxes from a new supplier.',
    },
    {
      word: 'warehouse',
      ipa: '/ˈwerhaʊs/',
      pos: 'n',
      vi: 'nhà kho',
      example: 'The goods are stored in our warehouse.',
    },
    {
      word: 'invoice',
      ipa: '/ˈɪnvɔɪs/',
      pos: 'n',
      vi: 'hóa đơn (yêu cầu thanh toán)',
      example: 'Please pay the invoice within 30 days.',
    },
    {
      word: 'receipt',
      ipa: '/rɪˈsiːt/',
      pos: 'n',
      vi: 'biên lai',
      example: 'Keep your receipt in case you need a refund.',
    },
    {
      word: 'refund',
      ipa: '/ˈriːfʌnd/',
      pos: 'n, v',
      vi: 'tiền hoàn lại; hoàn tiền',
      example: 'Customers may request a full refund.',
    },
    {
      word: 'purchase',
      ipa: '/ˈpɜːrtʃəs/',
      pos: 'n, v',
      vi: 'món hàng đã mua; mua',
      example: 'Delivery is free on any purchase over $100.',
    },
    {
      word: 'discount',
      ipa: '/ˈdɪskaʊnt/',
      pos: 'n',
      vi: 'giảm giá',
      example: 'Members receive a ten percent discount.',
    },
    {
      word: 'clearance',
      ipa: '/ˈklɪrəns/',
      pos: 'n',
      vi: 'sự xả hàng',
      example: 'Items bought on clearance cannot be returned.',
    },
    {
      word: 'merchandise',
      ipa: '/ˈmɜːrtʃəndaɪs/',
      pos: 'n',
      vi: 'hàng hóa (không đếm được)',
      example: 'All merchandise on this floor is on sale.',
    },
    {
      word: 'out of stock',
      ipa: '/ˌaʊt əv ˈstɑːk/',
      pos: 'phr',
      vi: 'hết hàng',
      example: 'The desk is temporarily out of stock.',
    },
    {
      word: 'available',
      ipa: '/əˈveɪləbl/',
      pos: 'adj',
      vi: 'có sẵn; rảnh',
      example: 'This size is not available in the store.',
    },
    { word: 'fragile', ipa: '/ˈfrædʒl/', pos: 'adj', vi: 'dễ vỡ', example: 'Fragile items must be packed with care.' },
    {
      word: 'damaged',
      ipa: '/ˈdæmɪdʒd/',
      pos: 'adj',
      vi: 'bị hư hỏng',
      example: 'The box was damaged during delivery.',
    },
    {
      word: 'packaging',
      ipa: '/ˈpækɪdʒɪŋ/',
      pos: 'n',
      vi: 'bao bì',
      example: 'Return the item in its original packaging.',
    },
    {
      word: 'delay',
      ipa: '/dɪˈleɪ/',
      pos: 'n, v',
      vi: 'sự chậm trễ; trì hoãn',
      example: 'We are sorry for the delay.',
    },
    {
      word: 'estimate',
      ipa: '/ˈestɪmət/',
      pos: 'n',
      vi: 'bản ước tính, báo giá',
      example: 'The supplier sent us a cost estimate.',
    },
    {
      word: 'temporary',
      ipa: '/ˈtempəreri/',
      pos: 'adj',
      vi: 'tạm thời',
      example: 'We hired three temporary workers.',
    },
    {
      word: 'complaint',
      ipa: '/kəmˈpleɪnt/',
      pos: 'n',
      vi: 'lời phàn nàn',
      example: 'The store received a complaint about the service.',
    },
    {
      word: 'policy',
      ipa: '/ˈpɑːləsi/',
      pos: 'n',
      vi: 'chính sách',
      example: 'The new return policy begins on March 1.',
    },
  ],

  sets: [
    {
      id: 'd04-prep',
      title: 'Giới từ thời gian và nơi chốn',
      kind: 'practice',
      minutes: 15,
      intro:
        '18 câu giới từ và 2 câu ôn lại Ngày 2–3. Nhìn danh từ ngay sau chỗ trống trước khi đọc cả câu. Mục tiêu dưới 30 giây mỗi câu.',
      groups: [
        {
          id: 'd04-pr-g01',
          part: 5,
          questions: [
            {
              id: 'd04-pr-01',
              stem: 'The staff meeting will begin ------- 9:30 A.M. in Conference Room B.',
              options: ['in', 'on', 'at', 'to'],
              answer: 2,
              tag: 'preposition',
              explain: 'Trước giờ cụ thể dùng "at": "at 9:30 A.M.".',
              vi: 'Cuộc họp nhân viên sẽ bắt đầu lúc 9 giờ 30 sáng ở Phòng họp B.',
            },
            {
              id: 'd04-pr-02',
              stem: 'The shipment is scheduled to arrive ------- Tuesday morning.',
              options: ['on', 'in', 'at', 'of'],
              answer: 0,
              tag: 'preposition',
              explain:
                'Có thứ trong tuần thì dùng "on", kể cả khi đi với morning: "on Tuesday morning". Chỉ "in the morning" mới dùng in.',
              vi: 'Lô hàng dự kiến tới vào sáng thứ Ba.',
            },
            {
              id: 'd04-pr-03',
              stem: 'All invoices must be paid ------- 30 days of the delivery date.',
              options: ['until', 'during', 'since', 'within'],
              answer: 3,
              tag: 'preposition',
              explain:
                '"within 30 days of" nghĩa là trong vòng 30 ngày kể từ. "until" và "since" cần một mốc thời gian, "during" cần tên một sự kiện hoặc giai đoạn.',
              vi: 'Mọi hóa đơn phải được thanh toán trong vòng 30 ngày kể từ ngày giao hàng.',
            },
            {
              id: 'd04-pr-04',
              stem: 'Please return the signed contract ------- Friday at the latest.',
              options: ['until', 'by', 'for', 'during'],
              answer: 1,
              tag: 'preposition',
              explain:
                '"at the latest" (muộn nhất) cho biết đây là hạn chót, và "return" là việc làm một lần là xong. Dùng "by". "until" chỉ đi với việc kéo dài.',
              vi: 'Vui lòng gửi lại hợp đồng đã ký muộn nhất là thứ Sáu.',
            },
            {
              id: 'd04-pr-05',
              stem: 'The customer service center is open ------- 8 P.M. on weekdays.',
              options: ['by', 'within', 'until', 'since'],
              answer: 2,
              tag: 'preposition',
              explain:
                '"is open" là trạng thái kéo dài tới 8 giờ tối, nên dùng "until". So với câu 4: "return by Friday" là việc làm một lần.',
              vi: 'Trung tâm chăm sóc khách hàng mở cửa tới 8 giờ tối các ngày trong tuần.',
            },
            {
              id: 'd04-pr-06',
              stem: 'Ms. Rahman has managed the warehouse ------- more than six years.',
              options: ['since', 'for', 'during', 'from'],
              answer: 1,
              tag: 'preposition',
              explain: '"more than six years" là độ dài nên dùng "for". "since" cần mốc bắt đầu, ví dụ "since 2020".',
              vi: 'Cô Rahman đã quản lý nhà kho hơn sáu năm.',
            },
            {
              id: 'd04-pr-07',
              stem: 'Customers reported several errors on the Web site ------- the holiday sale.',
              options: ['during', 'while', 'among', 'when'],
              answer: 0,
              tag: 'preposition',
              explain:
                '"the holiday sale" là cụm danh từ chỉ sự kiện nên dùng "during". "while" và "when" cần chủ ngữ và động từ phía sau.',
              vi: 'Khách hàng báo một số lỗi trên trang web trong đợt giảm giá dịp lễ.',
            },
            {
              id: 'd04-pr-08',
              stem: 'The pharmacy is located ------- the post office and the bank.',
              options: ['among', 'across', 'along', 'between'],
              answer: 3,
              tag: 'preposition',
              explain: 'Hai vật nối bằng "and" thì dùng "between A and B". "among" dùng cho một nhóm từ ba trở lên.',
              vi: 'Hiệu thuốc nằm giữa bưu điện và ngân hàng.',
            },
            {
              id: 'd04-pr-09',
              stem: 'The sales office is conveniently located ------- the third floor of the Weston Building.',
              options: ['in', 'at', 'on', 'to'],
              answer: 2,
              tag: 'preposition',
              explain: 'Tầng nhà luôn dùng "on": "on the third floor". Đừng để "Building" ở cuối câu kéo sang "in".',
              vi: 'Văn phòng bán hàng nằm ở vị trí thuận tiện trên tầng ba tòa nhà Weston.',
            },
            {
              id: 'd04-pr-10',
              stem: 'Orders placed ------- noon will be shipped the same day.',
              options: ['before', 'into', 'within', 'between'],
              answer: 0,
              tag: 'preposition',
              explain:
                '"noon" là một mốc giờ, "before noon" là trước 12 giờ trưa. "within" cần khoảng thời gian, "between" cần hai mốc.',
              vi: 'Đơn đặt trước 12 giờ trưa sẽ được gửi đi trong ngày.',
            },
            {
              id: 'd04-pr-11',
              stem: 'The café is directly ------- the street from the train station.',
              options: ['opposite', 'across', 'among', 'through'],
              answer: 1,
              tag: 'preposition',
              explain:
                'Cụm cố định "across the street from" nghĩa là ở bên kia đường so với. "opposite" đi thẳng với địa điểm: "opposite the train station".',
              vi: 'Quán cà phê nằm ngay bên kia đường, đối diện ga tàu.',
            },
            {
              id: 'd04-pr-12',
              stem: 'Mr. Doyle will be away from the office ------- March 3 to March 10.',
              options: ['since', 'by', 'at', 'from'],
              answer: 3,
              tag: 'preposition',
              explain: 'Thấy "to" nối hai ngày thì chọn "from": "from March 3 to March 10".',
              vi: 'Ông Doyle sẽ vắng mặt ở văn phòng từ ngày 3 tới ngày 10 tháng 3.',
            },
            {
              id: 'd04-pr-13',
              stem: 'The discount is available only ------- customers who shop online.',
              options: ['to', 'with', 'of', 'by'],
              answer: 0,
              tag: 'preposition',
              explain: '"available to" + người là dành cho ai đó. Chữ "only" chen giữa không làm đổi cụm này.',
              vi: 'Giảm giá chỉ dành cho khách mua hàng trực tuyến.',
            },
            {
              id: 'd04-pr-14',
              stem: 'The technician is responsible ------- maintaining the packaging machines.',
              options: ['of', 'to', 'for', 'with'],
              answer: 2,
              tag: 'preposition',
              explain: 'Cụm cố định "responsible for" + danh từ hoặc V-ing: chịu trách nhiệm về việc gì.',
              vi: 'Kỹ thuật viên chịu trách nhiệm bảo trì các máy đóng gói.',
            },
            {
              id: 'd04-pr-15',
              stem: '------- a delay at customs, the shipment arrived two days late.',
              options: ['Because', 'Although', 'In spite', 'Because of'],
              answer: 3,
              tag: 'preposition',
              explain:
                'Sau chỗ trống là cụm danh từ "a delay at customs" và nghĩa là nguyên nhân, nên dùng "Because of". "Because" và "Although" cần một câu đầy đủ, "In spite" thiếu "of".',
              vi: 'Do bị chậm ở hải quan, lô hàng tới trễ hai ngày.',
            },
            {
              id: 'd04-pr-16',
              stem: '------- the heavy rain, the driver delivered every package on time.',
              options: ['Although', 'Despite', 'Because', 'Even'],
              answer: 1,
              tag: 'preposition',
              explain:
                'Mưa to mà vẫn giao đúng giờ là hai ý trái ngược, và sau chỗ trống là cụm danh từ "the heavy rain". Dùng "Despite". "Although" đúng nghĩa nhưng cần chủ ngữ và động từ.',
              vi: 'Dù mưa to, tài xế vẫn giao mọi gói hàng đúng giờ.',
            },
            {
              id: 'd04-pr-17',
              stem: 'The east entrance will remain closed ------- further notice.',
              options: ['by', 'until', 'for', 'at'],
              answer: 1,
              tag: 'preposition',
              explain:
                'Cụm cố định "until further notice": cho tới khi có thông báo mới. "remain" là trạng thái kéo dài nên cũng hợp với "until".',
              vi: 'Lối vào phía đông sẽ đóng cho tới khi có thông báo mới.',
            },
            {
              id: 'd04-pr-18',
              stem: 'Please place the fragile items ------- the top shelf so that they are not damaged.',
              options: ['at', 'in', 'of', 'on'],
              answer: 3,
              tag: 'preposition',
              explain: 'Kệ là một bề mặt nên dùng "on": "on the top shelf".',
              vi: 'Vui lòng đặt đồ dễ vỡ lên kệ trên cùng để không bị hỏng.',
            },
            {
              id: 'd04-pr-19',
              stem: 'Customers ------- to keep their receipts for at least one year.',
              options: ['are advised', 'advise', 'advising', 'have advised'],
              answer: 0,
              tag: 'passive',
              explain:
                'Câu ôn lại: khách là người được khuyên và sau chỗ trống có "to keep", nên dùng bị động "are advised to". Cùng mẫu với "are required to".',
              vi: 'Khách hàng được khuyên giữ biên lai ít nhất một năm.',
            },
            {
              id: 'd04-pr-20',
              stem: 'The number of online orders ------- since the new Web site was launched.',
              options: ['have doubled', 'double', 'has doubled', 'doubling'],
              answer: 2,
              tag: 'sv-agreement',
              explain:
                'Câu ôn lại, kiểm tra hai điều cùng lúc: "The number of" đi với số ít, và "since" đi với hiện tại hoàn thành. Kết quả là "has doubled".',
              vi: 'Số đơn hàng trực tuyến đã tăng gấp đôi từ khi trang web mới ra mắt.',
            },
          ],
        },
      ],
    },

    {
      id: 'd04-part2',
      title: 'Part 2: Yes/No, lựa chọn, đề nghị',
      kind: 'practice',
      minutes: 15,
      intro:
        '12 câu không có từ để hỏi. Nghe cả ý của câu, đừng chỉ chờ chữ Yes hoặc No. Nhiều đáp án đúng là câu trả lời vòng.',
      groups: [
        {
          id: 'd04-p2-g01',
          part: 2,
          audio: [{ s: 'W', a: 'us', t: 'Has the shipment arrived yet?', vi: 'Lô hàng đã tới chưa?' }],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd04-p2-01',
              options: ['Yes, about an hour ago.', 'At the harbor.', 'Ship it on Friday.'],
              optionsVi: ['Rồi, khoảng một tiếng trước.', 'Ở bến cảng.', 'Gửi nó đi vào thứ Sáu.'],
              answer: 0,
              tag: 'p2-yesno',
              explain: 'Trả lời Yes kèm thời gian: "about an hour ago". (C) lặp âm "ship" với "shipment".',
            },
          ],
        },
        {
          id: 'd04-p2-g02',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Do you have this jacket in a larger size?',
              vi: 'Áo khoác này có cỡ lớn hơn không?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd04-p2-02',
              options: ["He's wearing a jacket.", 'Let me check the stockroom.', 'A large number of people.'],
              optionsVi: ['Anh ấy đang mặc áo khoác.', 'Để tôi xem trong kho.', 'Rất đông người.'],
              answer: 1,
              tag: 'p2-indirect',
              explain:
                'Người bán chưa biết nên đi kiểm tra: "Let me check". Đây là kiểu trả lời vòng rất hay đúng. (A) lặp "jacket", (C) lặp âm "large".',
            },
          ],
        },
        {
          id: 'd04-p2-g03',
          part: 2,
          audio: [{ s: 'W', a: 'au', t: "Isn't the store open on Sundays?", vi: 'Cửa hàng không mở cửa Chủ nhật à?' }],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd04-p2-03',
              options: ['Open the window, please.', 'Some new store managers.', 'No, only Monday through Saturday.'],
              optionsVi: ['Làm ơn mở cửa sổ.', 'Vài quản lý cửa hàng mới.', 'Không, chỉ từ thứ Hai tới thứ Bảy.'],
              answer: 2,
              tag: 'p2-yesno',
              explain:
                'Bỏ chữ not đi rồi trả lời như câu thường: cửa hàng không mở Chủ nhật thì nói No. (A) lặp "open", (B) lặp "store".',
            },
          ],
        },
        {
          id: 'd04-p2-g04',
          part: 2,
          audio: [
            { s: 'M', a: 'us', t: "You've sent the invoice, haven't you?", vi: 'Bạn gửi hóa đơn rồi đúng không?' },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd04-p2-04',
              options: ['She has a nice voice.', 'Yes, first thing this morning.', 'About seven cents.'],
              optionsVi: ['Cô ấy có giọng hay.', 'Rồi, ngay đầu giờ sáng nay.', 'Khoảng bảy xu.'],
              answer: 1,
              tag: 'p2-yesno',
              explain:
                'Câu hỏi đuôi trả lời như câu Yes/No thường: đã gửi thì nói Yes. (A) có "voice" nghe gần "invoice", (C) có "cents" nghe gần "sent".',
            },
          ],
        },
        {
          id: 'd04-p2-g05',
          part: 2,
          audio: [
            { s: 'W', a: 'gb', t: 'Would you like paper bags or plastic ones?', vi: 'Bạn muốn túi giấy hay túi nhựa?' },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd04-p2-05',
              options: ['Paper, please.', 'Yes, I would.', 'The newspaper is over there.'],
              optionsVi: ['Cho tôi túi giấy.', 'Vâng, tôi muốn.', 'Tờ báo ở đằng kia.'],
              answer: 0,
              tag: 'p2-choice',
              explain:
                'Câu hỏi có "or" thì phải chọn một bên: "Paper, please". Không trả lời Yes cho câu lựa chọn. (C) lặp âm "paper".',
            },
          ],
        },
        {
          id: 'd04-p2-g06',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: 'Could you help me move these boxes?',
              vi: 'Bạn giúp tôi chuyển mấy cái thùng này được không?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd04-p2-06',
              options: ['The movie was great.', 'Twelve boxes in total.', 'Sure, just give me a minute.'],
              optionsVi: ['Bộ phim rất hay.', 'Tổng cộng mười hai thùng.', 'Được, chờ tôi một phút.'],
              answer: 2,
              tag: 'p2-request',
              explain:
                'Lời nhờ "Could you" hay được trả lời bằng "Sure", "Of course" hoặc lý do từ chối. (A) có "movie" nghe gần "move", (B) lặp "boxes".',
            },
          ],
        },
        {
          id: 'd04-p2-g07',
          part: 2,
          audio: [
            { s: 'W', a: 'us', t: 'Should we order more printer paper?', vi: 'Mình có nên đặt thêm giấy in không?' },
          ],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd04-p2-07',
              options: [
                'In alphabetical order.',
                'There are still ten boxes in the closet.',
                "No, the printer's downstairs.",
              ],
              optionsVi: ['Theo thứ tự bảng chữ cái.', 'Trong tủ vẫn còn mười thùng.', 'Không, máy in ở tầng dưới.'],
              answer: 1,
              tag: 'p2-indirect',
              explain:
                'Còn mười thùng nghĩa là chưa cần đặt, dù không có chữ No. (C) bắt đầu bằng No nhưng phần sau nói về vị trí máy in, đây là bẫy.',
            },
          ],
        },
        {
          id: 'd04-p2-g08',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Did Mr. Ortega approve the refund?',
              vi: 'Ông Ortega đã duyệt khoản hoàn tiền chưa?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd04-p2-08',
              options: ["He's still reviewing the request.", 'The fund was set up last year.', 'At the front counter.'],
              optionsVi: ['Ông ấy vẫn đang xem xét yêu cầu.', 'Quỹ được lập năm ngoái.', 'Ở quầy phía trước.'],
              answer: 0,
              tag: 'p2-indirect',
              explain: '"still reviewing" nghĩa là chưa duyệt. (B) có "fund" nghe gần "refund", (C) trả lời nơi chốn.',
            },
          ],
        },
        {
          id: 'd04-p2-g09',
          part: 2,
          audio: [{ s: 'W', a: 'au', t: 'The delivery truck is going to be late.', vi: 'Xe giao hàng sắp tới trễ.' }],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd04-p2-09',
              options: ['She delivered a speech.', 'No, I already ate.', "I'll let the warehouse know."],
              optionsVi: ['Cô ấy đã phát biểu.', 'Không, tôi ăn rồi.', 'Tôi sẽ báo cho nhà kho.'],
              answer: 2,
              tag: 'p2-statement',
              explain:
                'Đây là câu trần thuật, không phải câu hỏi. Đáp án là phản ứng hợp lý: đi báo cho kho. (A) lặp âm "deliver", (B) có "ate" nghe gần "late".',
            },
          ],
        },
        {
          id: 'd04-p2-g10',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: "Why don't we offer free shipping this month?",
              vi: 'Hay tháng này mình miễn phí giao hàng nhé?',
            },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd04-p2-10',
              options: ["That's a good idea.", 'Because it was free.', 'The ship leaves at six.'],
              optionsVi: ['Ý hay đấy.', 'Vì nó miễn phí.', 'Tàu rời bến lúc sáu giờ.'],
              answer: 0,
              tag: 'p2-request',
              explain:
                '"Why don\'t we" là lời rủ, nghĩa là hay là mình. (B) bắt đầu bằng "Because" để bẫy người nghe tưởng đây là câu hỏi lý do.',
            },
          ],
        },
        {
          id: 'd04-p2-g11',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: 'Do you know where the receipts are kept?',
              vi: 'Bạn có biết biên lai cất ở đâu không?',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd04-p2-11',
              options: ['Yes, I received it.', 'In the top drawer.', 'Keep the change.'],
              optionsVi: ['Vâng, tôi nhận được rồi.', 'Trong ngăn kéo trên cùng.', 'Khỏi thối lại.'],
              answer: 1,
              tag: 'p2-yesno',
              explain:
                'Mở đầu bằng "Do you know" nhưng ý thật là "where", nên trả lời nơi chốn. (A) có "received" nghe gần "receipts", (C) lặp âm "keep / kept".',
            },
          ],
        },
        {
          id: 'd04-p2-g12',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: "Weren't these cups damaged when they arrived?",
              vi: 'Mấy cái cốc này lúc tới không bị hỏng à?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd04-p2-12',
              options: ['A cup of coffee, please.', "They'll arrive on Monday.", 'No, they were in perfect condition.'],
              optionsVi: ['Cho tôi một tách cà phê.', 'Chúng sẽ tới vào thứ Hai.', 'Không, chúng còn nguyên vẹn.'],
              answer: 2,
              tag: 'p2-yesno',
              explain:
                'Câu phủ định quá khứ. Cốc không hỏng nên nói No, kèm "in perfect condition". (B) dùng tương lai cho hàng đã tới.',
            },
          ],
        },
      ],
    },

    {
      id: 'd04-part4',
      title: 'Part 4: thông báo và cuộc họp',
      kind: 'practice',
      minutes: 15,
      intro:
        'Một thông báo trong cửa hàng và một đoạn họp. Đọc 3 câu hỏi và gạch từ khóa trước khi bấm Nghe, giống Ngày 3. Lần này đáp án đúng hay dùng từ khác với bài nói.',
      groups: [
        {
          id: 'd04-p4-g01',
          part: 4,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: "Attention, Harper's Home Store shoppers. Our annual clearance sale ends tonight, so this is your last chance to save on kitchen appliances, bedding, and furniture.",
              vi: "Xin mời quý khách của Harper's Home Store chú ý. Đợt xả hàng hằng năm kết thúc tối nay, nên đây là cơ hội cuối để mua đồ bếp, chăn ga và nội thất giá rẻ.",
            },
            {
              s: 'W',
              a: 'au',
              t: 'Everything on the second floor is forty percent off, and items with a red sticker are an extra ten percent off.',
              vi: 'Mọi mặt hàng ở tầng hai giảm 40%, riêng món có nhãn đỏ được giảm thêm 10%.',
            },
            {
              s: 'W',
              a: 'au',
              t: "If you join our rewards program today, we'll also deliver any purchase over one hundred dollars at no charge.",
              vi: 'Nếu đăng ký chương trình khách hàng thân thiết hôm nay, chúng tôi sẽ giao miễn phí mọi đơn trên 100 đô la.',
            },
            {
              s: 'W',
              a: 'au',
              t: 'To sign up, just speak with a staff member at the customer service desk near the main entrance.',
              vi: 'Để đăng ký, quý khách chỉ cần gặp nhân viên ở quầy chăm sóc khách hàng gần cửa chính.',
            },
            {
              s: 'W',
              a: 'au',
              t: "Please remember that the store will close at nine o'clock tonight. Thank you for shopping at Harper's.",
              vi: "Xin lưu ý cửa hàng sẽ đóng cửa lúc 9 giờ tối nay. Cảm ơn quý khách đã mua sắm tại Harper's.",
            },
          ],
          questions: [
            {
              id: 'd04-p4-01',
              stem: 'What is the announcement mainly about?',
              options: [
                'A new store location',
                'A sale that is about to end',
                'A change in business hours',
                'A product recall',
              ],
              answer: 1,
              tag: 'p4-gist',
              explain:
                'Ngay câu đầu: "Our annual clearance sale ends tonight". (C) là bẫy vì cuối bài có nhắc giờ đóng cửa, nhưng đó không phải ý chính.',
              vi: 'Thông báo chủ yếu nói về gì? – Một đợt giảm giá sắp kết thúc.',
            },
            {
              id: 'd04-p4-02',
              stem: 'What will customers receive if they join the rewards program today?',
              options: ['A gift card', 'A store catalog', 'A parking pass', 'Free delivery'],
              answer: 3,
              tag: 'p4-detail',
              explain:
                'Bài nói "deliver… at no charge", đáp án đổi thành "Free delivery". "at no charge" và "free" cùng nghĩa, rất hay gặp.',
              vi: 'Khách đăng ký chương trình hôm nay sẽ nhận được gì? – Giao hàng miễn phí.',
            },
            {
              id: 'd04-p4-03',
              stem: 'Where can the listeners sign up for the program?',
              options: [
                'At the customer service desk',
                'On the second floor',
                'On the Web site',
                'In the furniture department',
              ],
              answer: 0,
              tag: 'p4-detail',
              explain:
                '"speak with a staff member at the customer service desk". (B) và (D) đều được nhắc trong bài nhưng nói về hàng giảm giá.',
              vi: 'Người nghe đăng ký chương trình ở đâu? – Ở quầy chăm sóc khách hàng.',
            },
          ],
        },
        {
          id: 'd04-p4-g02',
          part: 4,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: 'Thanks for coming, everyone. I called this meeting because a lot of customers have told us that their orders arrived damaged.',
              vi: 'Cảm ơn mọi người đã tới. Tôi mở cuộc họp này vì nhiều khách báo rằng hàng của họ bị hỏng khi tới nơi.',
            },
            {
              s: 'M',
              a: 'us',
              t: "Most of the problems involve glass products that weren't packed properly before they left our warehouse.",
              vi: 'Phần lớn vấn đề nằm ở đồ thủy tinh không được đóng gói đúng cách trước khi rời kho.',
            },
            {
              s: 'M',
              a: 'us',
              t: "Starting next week, we'll switch to thicker boxes from a new supplier, and every fragile order will be checked twice before shipping.",
              vi: 'Từ tuần sau, chúng ta sẽ chuyển sang loại thùng dày hơn của nhà cung cấp mới, và mọi đơn hàng dễ vỡ sẽ được kiểm tra hai lần trước khi gửi.',
            },
            {
              s: 'M',
              a: 'us',
              t: "I know this will take a little more time, so we're hiring three temporary workers to help during the busy season.",
              vi: 'Tôi biết việc này sẽ tốn thêm chút thời gian, nên chúng ta đang tuyển ba nhân viên tạm thời để hỗ trợ trong mùa cao điểm.',
            },
            {
              s: 'M',
              a: 'us',
              t: 'Now, Elena is going to show you how to use the new packing materials. Please come up to the front table.',
              vi: 'Bây giờ Elena sẽ hướng dẫn mọi người cách dùng vật liệu đóng gói mới. Mời mọi người lên bàn phía trước.',
            },
          ],
          questions: [
            {
              id: 'd04-p4-04',
              stem: 'Why did the speaker call the meeting?',
              options: [
                'To introduce a new manager',
                'To celebrate a sales record',
                'To discuss customer complaints',
                'To plan a company event',
              ],
              answer: 2,
              tag: 'p4-purpose',
              explain:
                '"I called this meeting because" báo trước đáp án. Khách báo hàng bị hỏng được nói gọn lại thành "customer complaints", dù bài không dùng chữ complaint.',
              vi: 'Vì sao người nói mở cuộc họp? – Để bàn về phàn nàn của khách hàng.',
            },
            {
              id: 'd04-p4-05',
              stem: 'What will the company do next week?',
              options: [
                'Start using different boxes',
                'Move to a larger warehouse',
                'Raise its prices',
                'Stop selling glass products',
              ],
              answer: 0,
              tag: 'p4-detail',
              explain:
                'Nghe thấy "Starting next week" là tới đáp án: "switch to thicker boxes" được nói lại thành "Start using different boxes".',
              vi: 'Công ty sẽ làm gì vào tuần sau? – Bắt đầu dùng loại thùng khác.',
            },
            {
              id: 'd04-p4-06',
              stem: 'What will the listeners most likely do next?',
              options: ['Fill out a survey', 'Load a truck', 'Interview some workers', 'Watch a demonstration'],
              answer: 3,
              tag: 'p4-next',
              explain:
                'Câu cuối có "Now": "Elena is going to show you how to use…". Xem người khác hướng dẫn là "Watch a demonstration". (C) lấy từ chi tiết tuyển người, không phải việc tiếp theo.',
              vi: 'Người nghe nhiều khả năng sẽ làm gì tiếp theo? – Xem hướng dẫn mẫu.',
            },
          ],
        },
      ],
    },

    {
      id: 'd04-part6',
      title: 'Part 6: email và thông báo',
      kind: 'practice',
      minutes: 15,
      intro:
        '2 đoạn, mỗi đoạn 4 câu. Giải câu ngữ pháp trước, câu chèn cả câu làm cuối cùng. Cố gắng xong mỗi đoạn trong 2 phút rưỡi.',
      groups: [
        {
          id: 'd04-p6-g01',
          part: 6,
          passages: [
            {
              kind: 'email',
              meta: [
                ['To', 'Dana Whitfield'],
                ['From', 'Maple Street Furniture'],
                ['Subject', 'Your desk order'],
              ],
              body: 'Dear Ms. Whitfield,\n\nThank you for your recent order. Unfortunately, the desk you purchased is temporarily out of stock. {{1}}, your delivery will be delayed by about two weeks.\n\nWe expect to receive a new shipment {{2}} January 20. {{3}} If you would rather not wait, you may cancel the order and receive a full refund.\n\nWe are sorry for the {{4}} and hope to serve you again soon.\n\nSincerely,\nMaple Street Furniture',
              vi: 'Kính gửi bà Whitfield,\n\nCảm ơn bà đã đặt hàng. Rất tiếc, chiếc bàn bà mua hiện tạm hết hàng. (1) Vì vậy, đơn hàng sẽ giao chậm khoảng hai tuần.\n\nChúng tôi dự kiến nhận lô hàng mới (2) vào ngày 20 tháng 1. (3) Bàn của bà sẽ được gửi đi ngay hôm sau. Nếu không muốn chờ, bà có thể hủy đơn và được hoàn tiền đầy đủ.\n\nChúng tôi xin lỗi vì (4) sự chậm trễ và mong được phục vụ bà trong thời gian tới.\n\nTrân trọng,\nMaple Street Furniture',
            },
          ],
          questions: [
            {
              id: 'd04-p6-01',
              options: ['For example', 'As a result', 'Nevertheless', 'In contrast'],
              answer: 1,
              tag: 'p6-context',
              explain:
                'Hết hàng (nguyên nhân) dẫn tới giao chậm (kết quả), nên dùng "As a result". "Nevertheless" và "In contrast" chỉ ý trái ngược.',
            },
            {
              id: 'd04-p6-02',
              options: ['in', 'at', 'to', 'on'],
              answer: 3,
              tag: 'preposition',
              explain: 'Ngày cụ thể dùng "on": "on January 20". Chỉ có tháng thì mới dùng "in January".',
            },
            {
              id: 'd04-p6-03',
              options: [
                'Your desk will be sent to you the following day.',
                'We are now hiring drivers for our delivery team.',
                'We hope you are enjoying your new desk.',
                'Our store will be closed during the holidays.',
              ],
              answer: 0,
              tag: 'p6-sentence',
              explain:
                '"the following day" nối thẳng với ngày 20 tháng 1 ở câu trước. (C) mâu thuẫn vì khách chưa nhận bàn. (B) và (D) không liên quan tới đơn hàng.',
            },
            {
              id: 'd04-p6-04',
              options: ['delayed', 'to delay', 'delay', 'is delayed'],
              answer: 2,
              tag: 'word-form',
              explain:
                'Sau "the" và trước "and" cần danh từ: "sorry for the delay". Từ "delay" vừa là động từ vừa là danh từ.',
            },
          ],
        },
        {
          id: 'd04-p6-g02',
          part: 6,
          passages: [
            {
              kind: 'notice',
              heading: 'Northside Electronics: New Return Policy',
              body: 'Beginning next month, Northside Electronics {{1}} its return policy. Customers will have 60 days instead of 30 to return most items.\n\nAll returned items must be in {{2}} original packaging. Please bring your receipt as well. {{3}}\n\nThis policy does not apply to software or to items bought on clearance. {{4}} you have any questions, please speak with a member of our sales staff.',
              vi: 'Từ tháng sau, Northside Electronics (1) sẽ thay đổi chính sách trả hàng. Khách sẽ có 60 ngày thay vì 30 ngày để trả phần lớn mặt hàng.\n\nHàng trả lại phải còn (2) bao bì gốc của nó. Vui lòng mang theo cả biên lai. (3) Nếu không có biên lai, chúng tôi chỉ có thể đổi thành phiếu mua hàng.\n\nChính sách này không áp dụng cho phần mềm hoặc hàng mua lúc xả kho. (4) Nếu có thắc mắc, vui lòng hỏi nhân viên bán hàng.',
            },
          ],
          questions: [
            {
              id: 'd04-p6-05',
              options: ['changed', 'has changed', 'will change', 'changing'],
              answer: 2,
              tag: 'tense',
              explain: '"Beginning next month" là tương lai, và câu sau cũng dùng "will have". Chọn "will change".',
            },
            {
              id: 'd04-p6-06',
              options: ['their', 'them', 'they', 'theirs'],
              answer: 0,
              tag: 'pronoun',
              explain:
                'Trước cụm danh từ "original packaging" cần tính từ sở hữu. "their" thay cho "returned items". "theirs" đứng một mình, không đi với danh từ.',
            },
            {
              id: 'd04-p6-07',
              options: [
                'The store opened more than thirty years ago.',
                'Without one, we can offer store credit only.',
                'Software is located on the second floor.',
                'Most customers prefer to shop online.',
              ],
              answer: 1,
              tag: 'p6-sentence',
              explain:
                'Chữ "one" trong (B) thay cho "your receipt" ở câu ngay trước: không có biên lai thì sao. Các câu khác không nối với chuyện biên lai.',
            },
            {
              id: 'd04-p6-08',
              options: ['Unless', 'Although', 'Whether', 'If'],
              answer: 3,
              tag: 'conjunction',
              explain:
                'Câu chỉ điều kiện: nếu có thắc mắc thì hỏi nhân viên. "If you have any questions" xuất hiện trong rất nhiều email và thông báo. "Unless" là trừ khi, ngược nghĩa.',
            },
          ],
        },
      ],
    },
  ],
};
