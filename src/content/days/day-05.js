/*
  Ngày 5 – Đại từ, Part 3 đọc trước câu hỏi, ôn Part 2 ở tốc độ thật.
  Part 3 mới chỉ có trong bài chẩn đoán (khoảng 70%), nên hôm nay luyện riêng cách đọc trước câu hỏi.
  Toàn bộ câu hỏi do toeic650go tự soạn theo format TOEIC Listening & Reading hiện hành.
*/
export default {
  day: 5,
  title: 'Đại từ và đọc trước câu hỏi',
  focus: 'Part 5 · Part 3 · Part 2',
  summary:
    'Chọn đúng đại từ chỉ bằng vị trí chỗ trống: trước động từ, sau động từ, trước danh từ hay đứng một mình. Thêm another, the other, those who. Phần nghe luyện cách đọc trước 3 câu hỏi Part 3 với 4 đoạn hội thoại, một đoạn có 3 người nói, và 8 câu Part 2 ôn lại ở tốc độ đề thật.',
  plan: [
    { step: 'lesson', label: 'Bài học: đại từ và cách đọc trước câu hỏi Part 3', minutes: 30 },
    { step: 'practice', label: 'Luyện 20 câu đại từ', minutes: 15, set: 'd05-pronoun' },
    { step: 'listen', label: 'Nghe 4 đoạn hội thoại Part 3', minutes: 20, set: 'd05-part3' },
    { step: 'recap', label: 'Ôn 8 câu Part 2 ở tốc độ đề thật', minutes: 10, set: 'd05-part2' },
    { step: 'vocab', label: '20 từ vựng chủ đề Đi công tác và việc văn phòng', minutes: 15 },
    { step: 'review', label: 'Chữa câu sai trong Sổ lỗi', minutes: 20 },
  ],

  lesson: {
    title: 'Đại từ và đọc trước câu hỏi Part 3',
    intro:
      'Câu đại từ có 4 đáp án cùng một người, ví dụ he, him, his, himself. Nghĩa giống nhau nên đừng dịch. Chỉ cần nhìn chỗ trống đứng ở đâu trong câu là chọn được, thường dưới 15 giây.',
    sections: [
      {
        heading: 'Năm dạng của một đại từ',
        paragraphs: ['Học theo hàng ngang: cùng một người, năm vị trí khác nhau trong câu.'],
        table: {
          head: ['Chủ ngữ', 'Tân ngữ', 'Tính từ sở hữu', 'Đại từ sở hữu', 'Phản thân'],
          rows: [
            ['I', 'me', 'my', 'mine', 'myself'],
            ['you', 'you', 'your', 'yours', 'yourself'],
            ['he', 'him', 'his', 'his', 'himself'],
            ['she', 'her', 'her', 'hers', 'herself'],
            ['it', 'it', 'its', '(không dùng)', 'itself'],
            ['we', 'us', 'our', 'ours', 'ourselves'],
            ['they', 'them', 'their', 'theirs', 'themselves'],
          ],
        },
        note: 'its là của nó, không có dấu nháy. it’s là it is. Công ty, sản phẩm, bộ phận đều dùng it và its: "The company values its customers."',
      },
      {
        heading: 'Nhìn chỗ trống, không dịch',
        paragraphs: ['Mỗi vị trí trong câu chỉ nhận một dạng. Xác định vị trí trước, rồi mới nhìn đáp án.'],
        table: {
          head: ['Chỗ trống đứng', 'Chọn', 'Ví dụ'],
          rows: [
            ['Trước động từ', 'Chủ ngữ', '------- will lead the workshop. → He'],
            ['Sau động từ hoặc giới từ', 'Tân ngữ', 'Please let ------- know. → us'],
            ['Trước một danh từ', 'Tính từ sở hữu', 'She asked ------- assistant. → her'],
            [
              'Đứng một mình, thay cho "của ai + danh từ"',
              'Đại từ sở hữu',
              'Her report is clearer than -------. → ours',
            ],
            ['Chủ ngữ tự làm cho chính mình, hoặc sau by', 'Phản thân', 'He designed it by -------. → himself'],
          ],
        },
        examples: [
          {
            en: 'The interns introduced themselves to the team.',
            vi: 'Các thực tập sinh tự giới thiệu mình với cả nhóm.',
            note: 'Người giới thiệu và người được giới thiệu là một, nên dùng phản thân. "introduced them" là giới thiệu người khác.',
          },
          {
            en: 'The marketing team and I will meet the clients.',
            vi: 'Nhóm marketing và tôi sẽ gặp khách hàng.',
            note: 'Bỏ "The marketing team and" đi thì còn "___ will meet": cần chủ ngữ I. Cách bỏ bớt này dùng được cho mọi câu có "and".',
          },
        ],
        note: 'Bẫy hay gặp: thấy danh từ phía sau mà chọn đại từ sở hữu (theirs badges). Đại từ sở hữu không bao giờ đứng trước danh từ.',
      },
      {
        heading: 'Another, other, the other, others và those who',
        paragraphs: [
          'Nhóm này hỏi bạn đang nói về một cái bất kỳ, cái còn lại cuối cùng, hay một nhóm. Đếm số lượng trong câu trước khi chọn.',
        ],
        table: {
          head: ['Từ', 'Nghĩa', 'Ví dụ'],
          rows: [
            ['another + danh từ số ít', 'Một cái khác, bất kỳ', 'Is there another copier I can use?'],
            ['other + danh từ số nhiều', 'Những cái khác', 'other departments'],
            ['the other', 'Cái còn lại khi chỉ có hai', 'One printer is broken, but the other works.'],
            ['others', 'Những người khác, đứng một mình', 'Some prefer tea, others prefer coffee.'],
            ['those who + động từ', 'Những ai', 'Those who wish to attend should register.'],
            ['each other', 'Lẫn nhau', 'The two teams help each other.'],
          ],
        },
        note: 'Thấy "Some ... , ------- ..." thì gần như chắc chắn là others. Thấy "two" ở câu trước thì nghĩ tới the other.',
      },
      {
        heading: 'Part 3: đọc trước 3 câu hỏi',
        paragraphs: [
          'Trong đề thật, mỗi đoạn hội thoại có 3 câu hỏi in sẵn. Người đọc đọc từng câu hỏi xong thì có 8 giây để chọn. Dùng khoảng thời gian đó để đọc trước câu hỏi của đoạn tiếp theo.',
        ],
        list: [
          'Chọn nhanh đáp án đoạn vừa nghe, không ngồi nghĩ lại. Chưa chắc thì đoán rồi chuyển',
          'Đọc 3 câu hỏi của đoạn sau, chưa cần đọc đáp án. Gạch ai được hỏi (man, woman) và từ khóa (Thursday, offer, problem)',
          'Câu hỏi đi theo thứ tự hội thoại: câu 1 nằm ở đầu, câu 2 ở giữa, câu 3 ở cuối',
          'Câu hỏi về người phụ nữ thì đáp án thường do chính người phụ nữ nói ra',
          'Đáp án đúng hay nói lại bằng từ khác: order boxes thành contact a supplier, free thành at no charge',
        ],
        table: {
          head: ['Dạng câu hỏi', 'Đáp án nằm ở'],
          rows: [
            ['What are the speakers discussing? Why is the woman calling?', 'Một hai câu đầu tiên'],
            ['What problem does the man mention?', 'Thường ở lượt nói thứ hai, sau But, Unfortunately'],
            ['What does the woman suggest? What does the man offer?', 'Sau Why don’t you, You could, I can, I’ll'],
            ['What will the man probably do next?', 'Câu cuối cùng của hội thoại'],
          ],
        },
        note: 'Có đoạn 3 người nói: hai giọng nam hoặc hai giọng nữ. Nghe tên gọi nhau (Tom, Ravi) để biết ai nói câu nào.',
      },
    ],
  },

  vocabTitle: 'Đi công tác và việc văn phòng',
  vocab: [
    {
      word: 'itinerary',
      ipa: '/aɪˈtɪnəreri/',
      pos: 'n',
      vi: 'lịch trình chuyến đi',
      example: 'The travel agent sent me my itinerary.',
    },
    {
      word: 'reservation',
      ipa: '/ˌrezərˈveɪʃn/',
      pos: 'n',
      vi: 'sự đặt chỗ trước',
      example: 'I have a reservation for three nights.',
    },
    {
      word: 'accommodation',
      ipa: '/əˌkɑːməˈdeɪʃn/',
      pos: 'n',
      vi: 'chỗ ở',
      example: 'The company will pay for your accommodation.',
    },
    {
      word: 'check out',
      ipa: '/ˌtʃek ˈaʊt/',
      pos: 'v',
      vi: 'trả phòng',
      example: 'Guests must check out by noon.',
    },
    {
      word: 'departure',
      ipa: '/dɪˈpɑːrtʃər/',
      pos: 'n',
      vi: 'sự khởi hành',
      example: 'The departure time has changed to 6:15.',
    },
    {
      word: 'boarding pass',
      ipa: '/ˈbɔːrdɪŋ pæs/',
      pos: 'n',
      vi: 'thẻ lên máy bay',
      example: 'Please show your boarding pass at the gate.',
    },
    {
      word: 'luggage',
      ipa: '/ˈlʌɡɪdʒ/',
      pos: 'n',
      vi: 'hành lý (không đếm được)',
      example: 'You may leave your luggage at the front desk.',
    },
    { word: 'fare', ipa: '/fer/', pos: 'n', vi: 'giá vé (xe, tàu, máy bay)', example: 'The train fare is $40.' },
    {
      word: 'round-trip',
      ipa: '/ˌraʊnd ˈtrɪp/',
      pos: 'adj',
      vi: 'khứ hồi',
      example: 'I booked a round-trip ticket to Denver.',
    },
    {
      word: 'shuttle',
      ipa: '/ˈʃʌtl/',
      pos: 'n',
      vi: 'xe đưa đón',
      example: 'A free shuttle runs to the airport every hour.',
    },
    {
      word: 'venue',
      ipa: '/ˈvenjuː/',
      pos: 'n',
      vi: 'địa điểm tổ chức',
      example: 'The venue for the awards dinner is the Grand Hotel.',
    },
    {
      word: 'extend',
      ipa: '/ɪkˈstend/',
      pos: 'v',
      vi: 'kéo dài, gia hạn',
      example: 'Can I extend my stay by one night?',
    },
    {
      word: 'relocate',
      ipa: '/ˌriːˈloʊkeɪt/',
      pos: 'v',
      vi: 'chuyển chỗ làm việc',
      example: 'Our department will relocate to the fifth floor.',
    },
    {
      word: 'expense',
      ipa: '/ɪkˈspens/',
      pos: 'n',
      vi: 'khoản chi phí',
      example: 'Keep your receipts for all travel expenses.',
    },
    {
      word: 'destination',
      ipa: '/ˌdestɪˈneɪʃn/',
      pos: 'n',
      vi: 'điểm đến',
      example: 'Tokyo is a popular destination for business travelers.',
    },
    {
      word: 'register',
      ipa: '/ˈredʒɪstər/',
      pos: 'v',
      vi: 'đăng ký',
      example: 'Those who wish to attend should register online.',
    },
    {
      word: 'directions',
      ipa: '/dəˈrekʃnz/',
      pos: 'n',
      vi: 'chỉ đường',
      example: 'Could you give me directions to the convention center?',
    },
    {
      word: 'handout',
      ipa: '/ˈhændaʊt/',
      pos: 'n',
      vi: 'tài liệu phát tay',
      example: 'I need forty copies of this handout.',
    },
    {
      word: 'jam',
      ipa: '/dʒæm/',
      pos: 'v',
      vi: 'kẹt (giấy, máy)',
      example: 'The copier keeps jamming.',
    },
    {
      word: 'technician',
      ipa: '/tekˈnɪʃn/',
      pos: 'n',
      vi: 'kỹ thuật viên',
      example: 'A technician will repair the copier this afternoon.',
    },
  ],

  sets: [
    {
      id: 'd05-pronoun',
      title: 'Đại từ',
      kind: 'practice',
      minutes: 15,
      intro:
        '16 câu đại từ và 4 câu ôn lại Ngày 1–4. Xác định chỗ trống đứng trước động từ, sau động từ, trước danh từ hay đứng một mình, rồi mới nhìn đáp án.',
      groups: [
        {
          id: 'd05-pn-g01',
          part: 5,
          questions: [
            {
              id: 'd05-pn-01',
              stem: 'Ms. Chen asked ------- assistant to book a flight to Seoul.',
              options: ['she', 'her', 'hers', 'herself'],
              answer: 1,
              tag: 'pronoun',
              explain:
                'Sau chỗ trống là danh từ "assistant", nên cần tính từ sở hữu "her". "hers" không đứng trước danh từ.',
              vi: 'Cô Chen nhờ trợ lý của mình đặt vé máy bay đi Seoul.',
            },
            {
              id: 'd05-pn-02',
              stem: 'The new interns introduced ------- to the team at the morning meeting.',
              options: ['them', 'their', 'themselves', 'theirs'],
              answer: 2,
              tag: 'pronoun',
              explain:
                'Người giới thiệu và người được giới thiệu đều là "the new interns", nên dùng phản thân "themselves". "introduced them" là giới thiệu người khác.',
              vi: 'Các thực tập sinh mới tự giới thiệu với cả nhóm trong cuộc họp buổi sáng.',
            },
            {
              id: 'd05-pn-03',
              stem: 'Mr. Patel will lead the workshop because ------- has the most experience with the software.',
              options: ['he', 'him', 'his', 'himself'],
              answer: 0,
              tag: 'pronoun',
              explain: 'Ngay sau chỗ trống là động từ "has", nên cần chủ ngữ "he".',
              vi: 'Ông Patel sẽ hướng dẫn buổi hội thảo vì ông có nhiều kinh nghiệm nhất với phần mềm này.',
            },
            {
              id: 'd05-pn-04',
              stem: 'If you cannot attend the training session, please let ------- know by Thursday.',
              options: ['our', 'ours', 'ourselves', 'us'],
              answer: 3,
              tag: 'pronoun',
              explain: 'Sau động từ "let" cần tân ngữ: "let us know" (báo cho chúng tôi biết).',
              vi: 'Nếu không tham dự được buổi đào tạo, vui lòng báo cho chúng tôi trước thứ Năm.',
            },
            {
              id: 'd05-pn-05',
              stem: "The laptop on the front desk is not Mr. Kim's; ------- is in his office.",
              options: ['he', 'him', 'his', 'himself'],
              answer: 2,
              tag: 'pronoun',
              explain:
                'Chỗ trống đứng một mình làm chủ ngữ và thay cho "his laptop", nên dùng đại từ sở hữu "his". "he is in his office" sai nghĩa, vì câu đang nói về chiếc laptop.',
              vi: 'Chiếc laptop trên quầy lễ tân không phải của ông Kim; laptop của ông ấy ở trong văn phòng.',
            },
            {
              id: 'd05-pn-06',
              stem: 'Employees must keep ------- identification badges visible at all times.',
              options: ['they', 'them', 'theirs', 'their'],
              answer: 3,
              tag: 'pronoun',
              explain:
                'Trước cụm danh từ "identification badges" cần tính từ sở hữu "their". "theirs" là bẫy: nó đứng một mình, không đi với danh từ.',
              vi: 'Nhân viên phải luôn đeo thẻ nhân viên ở chỗ dễ thấy.',
            },
            {
              id: 'd05-pn-07',
              stem: 'Ms. Lopez prefers to review the budget report ------- before sending it to the director.',
              options: ['she', 'her', 'hers', 'herself'],
              answer: 3,
              tag: 'pronoun',
              explain:
                'Câu đã đủ chủ ngữ và tân ngữ ("the budget report"). Chỗ trống nhấn mạnh cô ấy tự làm, nên dùng "herself".',
              vi: 'Cô Lopez thích tự mình xem lại báo cáo ngân sách trước khi gửi cho giám đốc.',
            },
            {
              id: 'd05-pn-08',
              stem: "Gramwell Foods values ------- customers' opinions and reads every comment.",
              options: ['it', 'its', 'itself', "it's"],
              answer: 1,
              tag: 'pronoun',
              explain:
                'Công ty dùng "it". Trước danh từ "customers\' opinions" cần tính từ sở hữu "its". "it\'s" là "it is", sai ở đây.',
              vi: 'Gramwell Foods coi trọng ý kiến của khách hàng và đọc mọi bình luận.',
            },
            {
              id: 'd05-pn-09',
              stem: 'Some of the applicants have experience in sales, but ------- have worked only in customer service.',
              options: ['others', 'another', 'the other', 'other'],
              answer: 0,
              tag: 'pronoun',
              explain:
                'Cặp "Some ..., others ..." (một số người thì..., những người khác thì...). Chỗ trống đứng một mình trước động từ "have", nên dùng "others". "other" cần danh từ phía sau.',
              vi: 'Một số ứng viên có kinh nghiệm bán hàng, nhưng những người khác chỉ từng làm chăm sóc khách hàng.',
            },
            {
              id: 'd05-pn-10',
              stem: 'There are two printers in the office. One is broken, but ------- works well.',
              options: ['other', 'others', 'the other', 'another'],
              answer: 2,
              tag: 'pronoun',
              explain:
                'Chỉ có hai máy, một máy hỏng thì máy còn lại là "the other". "another" là một cái bất kỳ trong nhiều cái.',
              vi: 'Văn phòng có hai máy in. Một máy bị hỏng, nhưng máy còn lại vẫn chạy tốt.',
            },
            {
              id: 'd05-pn-11',
              stem: 'Visitors must sign in at the front desk before ------- enter the building.',
              options: ['they', 'them', 'their', 'themselves'],
              answer: 0,
              tag: 'pronoun',
              explain: '"before" ở đây nối một mệnh đề, sau chỗ trống là động từ "enter", nên cần chủ ngữ "they".',
              vi: 'Khách phải ký tên ở quầy lễ tân trước khi vào tòa nhà.',
            },
            {
              id: 'd05-pn-12',
              stem: "Mr. Grant designed the store's new logo by -------, without help from an agency.",
              options: ['he', 'his', 'him', 'himself'],
              answer: 3,
              tag: 'pronoun',
              explain: '"by himself" nghĩa là tự mình, không ai giúp. "without help" phía sau xác nhận nghĩa đó.',
              vi: 'Ông Grant tự mình thiết kế logo mới của cửa hàng, không nhờ công ty quảng cáo nào.',
            },
            {
              id: 'd05-pn-13',
              stem: '------- who wish to attend the seminar should register online by May 10.',
              options: ['Those', 'These', 'This', 'Them'],
              answer: 0,
              tag: 'pronoun',
              explain:
                '"Those who" nghĩa là những ai, những người mà. Cụm này rất hay gặp trong Part 5. "Them" không đứng đầu câu làm chủ ngữ.',
              vi: 'Những ai muốn tham dự hội thảo nên đăng ký trực tuyến trước ngày 10 tháng 5.',
            },
            {
              id: 'd05-pn-14',
              stem: 'The marketing team and ------- will meet with the clients on Friday.',
              options: ['my', 'I', 'me', 'mine'],
              answer: 1,
              tag: 'pronoun',
              explain:
                'Bỏ "The marketing team and" đi thì còn "___ will meet": cần chủ ngữ "I". "me" chỉ đứng sau động từ hoặc giới từ.',
              vi: 'Nhóm marketing và tôi sẽ gặp khách hàng vào thứ Sáu.',
            },
            {
              id: 'd05-pn-15',
              stem: 'Please send the final draft to Ms. Owens or ------- by noon.',
              options: ['I', 'my', 'me', 'myself'],
              answer: 2,
              tag: 'pronoun',
              explain:
                'Bỏ "Ms. Owens or" đi thì còn "send the final draft to ___": sau giới từ "to" cần tân ngữ "me". "myself" chỉ dùng khi chủ ngữ cũng là tôi.',
              vi: 'Vui lòng gửi bản cuối cho cô Owens hoặc cho tôi trước 12 giờ trưa.',
            },
            {
              id: 'd05-pn-16',
              stem: "Ms. Tran's presentation was much clearer than -------.",
              options: ['we', 'our', 'us', 'ours'],
              answer: 3,
              tag: 'pronoun',
              explain:
                'So sánh bài thuyết trình với bài thuyết trình: "ours" thay cho "our presentation". "our" cần danh từ phía sau.',
              vi: 'Bài thuyết trình của cô Tran rõ ràng hơn bài của chúng tôi nhiều.',
            },
            {
              id: 'd05-pn-17',
              stem: 'Each of the store managers ------- responsible for training new staff.',
              options: ['are', 'is', 'be', 'being'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                'Ôn Ngày 3: chủ ngữ là "Each", luôn số ít, nên dùng "is". "the store managers" chỉ là phần đứng sau "of".',
              vi: 'Mỗi quản lý cửa hàng đều chịu trách nhiệm đào tạo nhân viên mới.',
            },
            {
              id: 'd05-pn-18',
              stem: 'The quarterly report must be submitted ------- the end of the month.',
              options: ['by', 'until', 'since', 'during'],
              answer: 0,
              tag: 'preposition',
              explain: 'Ôn Ngày 4: "submit" là việc làm một lần là xong, và đây là hạn chót, nên dùng "by".',
              vi: 'Báo cáo quý phải được nộp trước cuối tháng.',
            },
            {
              id: 'd05-pn-19',
              stem: 'Mr. Novak ------- for Halden Logistics since 2018.',
              options: ['works', 'worked', 'has worked', 'will work'],
              answer: 2,
              tag: 'tense',
              explain: 'Ôn Ngày 2: "since 2018" đi với hiện tại hoàn thành "has worked".',
              vi: 'Ông Novak làm việc cho Halden Logistics từ năm 2018.',
            },
            {
              id: 'd05-pn-20',
              stem: 'Please read the instructions ------- before installing the software.',
              options: ['careful', 'carefully', 'care', 'careless'],
              answer: 1,
              tag: 'word-form',
              explain:
                'Ôn Ngày 1: câu đã có động từ "read" và tân ngữ "the instructions". Bổ nghĩa cho động từ cần trạng từ "carefully".',
              vi: 'Vui lòng đọc kỹ hướng dẫn trước khi cài phần mềm.',
            },
          ],
        },
      ],
    },

    {
      id: 'd05-part3',
      title: 'Part 3: đọc trước câu hỏi',
      kind: 'practice',
      minutes: 20,
      intro:
        '4 đoạn hội thoại, đoạn thứ ba có 3 người nói. Trước khi bấm Nghe, đọc 3 câu hỏi và gạch ai được hỏi cùng từ khóa. Nghe một lần, chọn ngay khi nghe thấy ý trả lời.',
      groups: [
        {
          id: 'd05-p3-g01',
          part: 3,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: "Hi, Daniel. I'm trying to book the Harbor Room for Thursday afternoon, but the system says it's already reserved. Do you know who's using it?",
              vi: 'Chào Daniel. Tôi đang đặt phòng Harbor cho chiều thứ Năm, nhưng hệ thống báo phòng đã có người đặt. Anh có biết ai dùng không?',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'I think the sales team has it for their monthly meeting. But the Garden Room is free all day, and it has the same projector.',
              vi: 'Tôi nghĩ nhóm bán hàng đặt để họp hằng tháng. Nhưng phòng Garden trống cả ngày, và có máy chiếu giống hệt.',
            },
            {
              s: 'W',
              a: 'us',
              t: "The Garden Room is a bit small, though. I'm meeting with eight people from the Lindgren account.",
              vi: 'Nhưng phòng Garden hơi nhỏ. Tôi họp với tám người bên khách hàng Lindgren.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "In that case, why don't you ask Ms. Ortiz in sales? Her team usually finishes by two, so you could use the Harbor Room after that.",
              vi: 'Vậy sao chị không hỏi cô Ortiz bên bán hàng? Nhóm cô ấy thường họp xong trước 2 giờ, nên sau đó chị có thể dùng phòng Harbor.',
            },
          ],
          questions: [
            {
              id: 'd05-p3-01',
              stem: 'What is the woman trying to do?',
              options: ['Reserve a meeting room', 'Repair a projector', 'Prepare a sales report', 'Hire new staff'],
              answer: 0,
              tag: 'p3-gist',
              explain: 'Câu đầu tiên: "I\'m trying to book the Harbor Room". "book" được nói lại thành "Reserve".',
              vi: 'Người phụ nữ đang cố làm gì? – Đặt một phòng họp.',
            },
            {
              id: 'd05-p3-02',
              stem: 'What problem does the woman mention about the Garden Room?',
              options: ['It is far away.', 'It is too small.', 'It has no projector.', 'It is being cleaned.'],
              answer: 1,
              tag: 'p3-detail',
              explain:
                '"The Garden Room is a bit small, though." Câu hỏi hỏi người phụ nữ, và chính cô ấy nói ra. (C) là bẫy: người đàn ông nói phòng có máy chiếu giống hệt.',
              vi: 'Người phụ nữ nói vấn đề gì về phòng Garden? – Phòng quá nhỏ.',
            },
            {
              id: 'd05-p3-03',
              stem: 'What does the man suggest?',
              options: [
                'Moving the meeting to Friday',
                'Inviting fewer people',
                'Calling the client',
                'Talking to a coworker',
              ],
              answer: 3,
              tag: 'p3-detail',
              explain:
                'Lời gợi ý nằm sau "why don\'t you": "ask Ms. Ortiz in sales". Cô Ortiz là đồng nghiệp, nên đáp án là "Talking to a coworker".',
              vi: 'Người đàn ông gợi ý gì? – Nói chuyện với một đồng nghiệp.',
            },
          ],
        },
        {
          id: 'd05-p3-g02',
          part: 3,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: 'Excuse me, Karen. The copier on our floor keeps jamming, and I need forty copies of this handout for a presentation at eleven.',
              vi: 'Xin lỗi, Karen. Máy photo ở tầng mình cứ kẹt giấy, mà tôi cần bốn mươi bản tài liệu này cho buổi thuyết trình lúc 11 giờ.',
            },
            {
              s: 'W',
              a: 'au',
              t: 'Oh, that copier has been having problems all week. A technician is coming to repair it this afternoon.',
              vi: 'À, máy đó trục trặc cả tuần nay rồi. Chiều nay có kỹ thuật viên tới sửa.',
            },
            {
              s: 'M',
              a: 'us',
              t: 'This afternoon will be too late for me. Is there another copier I can use?',
              vi: 'Chiều nay thì muộn quá với tôi. Có máy photo nào khác tôi dùng được không?',
            },
            {
              s: 'W',
              a: 'au',
              t: "There's one in the mail room on the first floor. You'll need an access code, though. I'll write mine down for you.",
              vi: 'Có một máy ở phòng thư tầng một. Nhưng anh cần mã truy cập. Tôi sẽ ghi mã của tôi cho anh.',
            },
          ],
          questions: [
            {
              id: 'd05-p3-04',
              stem: 'What does the man need to do?',
              options: ['Order some paper', 'Move to a new office', 'Make copies of a document', 'Repair a computer'],
              answer: 2,
              tag: 'p3-gist',
              explain:
                '"I need forty copies of this handout". "handout" được nói lại thành "a document". (D) là bẫy vì có nhắc chuyện sửa máy.',
              vi: 'Người đàn ông cần làm gì? – Photo một tài liệu.',
            },
            {
              id: 'd05-p3-05',
              stem: 'According to the woman, what will happen this afternoon?',
              options: [
                'A technician will visit.',
                'A presentation will be given.',
                'A new copier will be delivered.',
                'The mail room will close.',
              ],
              answer: 0,
              tag: 'p3-detail',
              explain:
                'Từ khóa "this afternoon": "A technician is coming to repair it this afternoon." (B) sai vì buổi thuyết trình lúc 11 giờ sáng.',
              vi: 'Theo người phụ nữ, chiều nay sẽ có chuyện gì? – Một kỹ thuật viên sẽ tới.',
            },
            {
              id: 'd05-p3-06',
              stem: 'What will the woman give the man?',
              options: ['A room key', 'A map of the building', 'An instruction manual', 'An access code'],
              answer: 3,
              tag: 'p3-detail',
              explain:
                'Câu cuối: "You\'ll need an access code... I\'ll write mine down for you." Chữ "mine" ở đây là "my access code", đúng bài đại từ hôm nay.',
              vi: 'Người phụ nữ sẽ đưa cho người đàn ông cái gì? – Một mã truy cập.',
            },
          ],
        },
        {
          id: 'd05-p3-g03',
          part: 3,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: "Tom, Ravi, thanks for coming. As you know, our department is moving to the fifth floor next week, and I'd like the two of you to organize the move.",
              vi: 'Tom, Ravi, cảm ơn hai anh đã tới. Như các anh biết, tuần sau phòng mình chuyển lên tầng năm, và tôi muốn hai anh lo việc chuyển chỗ.',
            },
            {
              s: 'M',
              a: 'us',
              t: 'Sure. Do we know which day the movers are coming?',
              vi: 'Được ạ. Mình đã biết hôm nào bên chuyển đồ tới chưa?',
            },
            {
              s: 'W',
              a: 'gb',
              t: 'They will be here on Wednesday morning. Everyone should pack their own desks by Tuesday evening.',
              vi: 'Họ sẽ tới vào sáng thứ Tư. Mọi người phải tự đóng gói bàn làm việc của mình trước tối thứ Ba.',
            },
            {
              s: 'M',
              a: 'au',
              t: "I'll send an e-mail to the team today with a packing checklist. Tom, could you order boxes from our supplier?",
              vi: 'Hôm nay tôi sẽ gửi email cho cả nhóm kèm danh sách việc cần đóng gói. Tom, anh đặt thùng từ nhà cung cấp được không?',
            },
            {
              s: 'M',
              a: 'us',
              t: "No problem. I'll call them right after this meeting.",
              vi: 'Không vấn đề gì. Họp xong tôi gọi cho họ ngay.',
            },
          ],
          questions: [
            {
              id: 'd05-p3-07',
              stem: 'What is the conversation mainly about?',
              options: ['A new employee', 'An office move', 'A supplier contract', 'A training session'],
              answer: 1,
              tag: 'p3-gist',
              explain:
                'Câu đầu: "our department is moving to the fifth floor". (C) lặp từ "supplier" ở cuối bài nhưng không phải chủ đề chính.',
              vi: 'Cuộc hội thoại chủ yếu nói về gì? – Việc chuyển văn phòng.',
            },
            {
              id: 'd05-p3-08',
              stem: 'When will the movers arrive?',
              options: ['On Monday', 'On Tuesday evening', 'On Wednesday morning', 'On Friday afternoon'],
              answer: 2,
              tag: 'p3-detail',
              explain:
                '"They will be here on Wednesday morning." (B) là bẫy: tối thứ Ba là hạn để nhân viên đóng gói, không phải lúc bên chuyển đồ tới.',
              vi: 'Khi nào bên chuyển đồ tới? – Sáng thứ Tư.',
            },
            {
              id: 'd05-p3-09',
              stem: 'What will Tom most likely do next?',
              options: ['Send an e-mail', 'Pack his desk', 'Visit the fifth floor', 'Contact a supplier'],
              answer: 3,
              tag: 'p3-inference',
              explain:
                'Ravi nhờ Tom đặt thùng, Tom đáp "I\'ll call them right after this meeting". Gửi email (A) là việc của Ravi. Phải nghe tên gọi để biết ai làm gì.',
              vi: 'Tom nhiều khả năng sẽ làm gì tiếp theo? – Liên hệ nhà cung cấp.',
            },
          ],
        },
        {
          id: 'd05-p3-g04',
          part: 3,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: 'Good afternoon, Bayview Hotel. How can I help you?',
              vi: 'Xin chào, khách sạn Bayview xin nghe. Tôi giúp gì được cho anh?',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'Hello, this is Martin Hale. I have a reservation for three nights starting on the fourteenth, but my conference has been extended by a day. Could I stay until the eighteenth instead?',
              vi: 'Chào chị, tôi là Martin Hale. Tôi đặt phòng ba đêm từ ngày 14, nhưng hội nghị của tôi kéo dài thêm một ngày. Tôi có thể ở tới ngày 18 không?',
            },
            {
              s: 'W',
              a: 'au',
              t: "Let me check. Yes, we have a room available, but it's on a different floor, so you'd need to change rooms on the last night.",
              vi: 'Để tôi kiểm tra. Vâng, chúng tôi còn phòng, nhưng ở tầng khác, nên đêm cuối anh sẽ phải đổi phòng.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "That's fine. Also, does the hotel offer a shuttle to the convention center?",
              vi: 'Không sao. Còn nữa, khách sạn có xe đưa đón tới trung tâm hội nghị không?',
            },
            {
              s: 'W',
              a: 'au',
              t: 'Yes, it leaves from the main entrance every thirty minutes, and it is free for hotel guests.',
              vi: 'Có ạ, xe chạy từ cửa chính cứ ba mươi phút một chuyến, và miễn phí cho khách của khách sạn.',
            },
          ],
          questions: [
            {
              id: 'd05-p3-10',
              stem: 'Why is the man calling?',
              options: ['To extend a stay', 'To cancel a booking', 'To ask for directions', 'To complain about a room'],
              answer: 0,
              tag: 'p3-gist',
              explain:
                '"Could I stay until the eighteenth instead?" Ở thêm một đêm là "extend a stay". Từ "extended" trong bài là nói về hội nghị, nhưng ý vẫn khớp.',
              vi: 'Tại sao người đàn ông gọi điện? – Để ở thêm.',
            },
            {
              id: 'd05-p3-11',
              stem: 'What does the woman say about the extra night?',
              options: [
                'It will cost more.',
                'Breakfast is not included.',
                'The man will have to change rooms.',
                'The hotel is fully booked.',
              ],
              answer: 2,
              tag: 'p3-detail',
              explain:
                '"you\'d need to change rooms on the last night." (D) sai vì cô ấy nói "we have a room available".',
              vi: 'Người phụ nữ nói gì về đêm ở thêm? – Người đàn ông sẽ phải đổi phòng.',
            },
            {
              id: 'd05-p3-12',
              stem: 'What does the woman say about the shuttle?',
              options: [
                'It must be booked in advance.',
                'It is free for guests.',
                'It runs once an hour.',
                'It leaves from the parking lot.',
              ],
              answer: 1,
              tag: 'p3-detail',
              explain:
                '"it is free for hotel guests." (C) sai vì xe chạy "every thirty minutes", (D) sai vì xe chạy từ "the main entrance".',
              vi: 'Người phụ nữ nói gì về xe đưa đón? – Miễn phí cho khách.',
            },
          ],
        },
      ],
    },

    {
      id: 'd05-part2',
      title: 'Part 2: ôn ở tốc độ đề thật',
      kind: 'practice',
      minutes: 10,
      intro:
        '8 câu trộn đủ dạng đã học ở Ngày 3 và 4: câu hỏi Wh-, Yes/No, lựa chọn, lời rủ và câu trần thuật. File nghe đã đọc ở tốc độ tự nhiên như đề thật.',
      groups: [
        {
          id: 'd05-p2-g01',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: "Who's in charge of ordering office supplies?",
              vi: 'Ai phụ trách đặt văn phòng phẩm?',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd05-p2-01',
              options: ['Some pens and paper.', 'Mr. Lee in accounting.', 'Yes, I ordered them.'],
              optionsVi: ['Vài cây bút và giấy.', 'Anh Lee bên kế toán.', 'Vâng, tôi đặt rồi.'],
              answer: 1,
              tag: 'p2-wh',
              explain:
                'Who hỏi người, đáp án là một người. (A) trả lời cho What, (C) trả lời Yes cho câu hỏi Wh-, luôn sai.',
            },
          ],
        },
        {
          id: 'd05-p2-g02',
          part: 2,
          audio: [{ s: 'M', a: 'gb', t: 'When does the new manager start?', vi: 'Khi nào quản lý mới bắt đầu làm?' }],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd05-p2-02',
              options: ['Next Monday, I think.', 'At the main office.', 'She managed it well.'],
              optionsVi: ['Tôi nghĩ là thứ Hai tới.', 'Ở văn phòng chính.', 'Cô ấy quản lý tốt.'],
              answer: 0,
              tag: 'p2-wh',
              explain: 'When hỏi thời gian: "Next Monday". (B) trả lời cho Where, (C) lặp âm "manage".',
            },
          ],
        },
        {
          id: 'd05-p2-g03',
          part: 2,
          audio: [{ s: 'W', a: 'au', t: 'Would you like coffee or tea?', vi: 'Anh muốn uống cà phê hay trà?' }],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd05-p2-03',
              options: ['Yes, please.', 'In the break room.', 'Just water, thanks.'],
              optionsVi: ['Vâng, làm ơn.', 'Trong phòng nghỉ.', 'Cho tôi nước lọc thôi, cảm ơn.'],
              answer: 2,
              tag: 'p2-choice',
              explain:
                'Câu hỏi lựa chọn A or B không trả lời bằng Yes. Đáp án đúng chọn cái thứ ba: nước lọc. Kiểu "không cái nào" này rất hay gặp.',
            },
          ],
        },
        {
          id: 'd05-p2-g04',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: "Why don't we take a taxi to the airport?",
              vi: 'Sao mình không đi taxi ra sân bay nhỉ?',
            },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd05-p2-04',
              options: ['Because the flight was delayed.', "That's a good idea.", 'About forty minutes.'],
              optionsVi: ['Vì chuyến bay bị hoãn.', 'Ý hay đấy.', 'Khoảng bốn mươi phút.'],
              answer: 1,
              tag: 'p2-request',
              explain:
                "Why don't we là lời rủ, đáp lại bằng đồng ý hoặc từ chối. (A) bắt đầu bằng Because, bẫy quen thuộc.",
            },
          ],
        },
        {
          id: 'd05-p2-g05',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: 'The printer on the third floor is out of paper.',
              vi: 'Máy in ở tầng ba hết giấy rồi.',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd05-p2-05',
              options: ["I'll bring some from the supply room.", 'He printed the report.', 'On the third floor.'],
              optionsVi: ['Tôi sẽ lấy ít giấy từ kho văn phòng phẩm.', 'Anh ấy đã in báo cáo.', 'Ở tầng ba.'],
              answer: 0,
              tag: 'p2-statement',
              explain:
                'Câu trần thuật báo một vấn đề, đáp án đưa ra cách xử lý. (B) lặp âm "print", (C) lặp nguyên "third floor".',
            },
          ],
        },
        {
          id: 'd05-p2-g06',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: "Haven't you finished the budget report yet?",
              vi: 'Chị vẫn chưa làm xong báo cáo ngân sách à?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd05-p2-06',
              options: ['A larger budget.', "Yes, I'll report it.", "I'm still waiting for some figures."],
              optionsVi: ['Một ngân sách lớn hơn.', 'Vâng, tôi sẽ báo lại.', 'Tôi vẫn đang chờ vài số liệu.'],
              answer: 2,
              tag: 'p2-indirect',
              explain:
                'Trả lời vòng: chưa xong vì còn chờ số liệu. (A) lặp "budget", (B) có Yes nhưng lặp "report" và sai nghĩa.',
            },
          ],
        },
        {
          id: 'd05-p2-g07',
          part: 2,
          audio: [{ s: 'W', a: 'us', t: 'Where should I put these boxes?', vi: 'Tôi nên để mấy cái thùng này ở đâu?' }],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd05-p2-07',
              options: ['In about an hour.', 'Next to the copier is fine.', 'Yes, I put it there.'],
              optionsVi: ['Khoảng một tiếng nữa.', 'Để cạnh máy photo là được.', 'Vâng, tôi để nó ở đó rồi.'],
              answer: 1,
              tag: 'p2-wh',
              explain: 'Where hỏi nơi chốn: "Next to the copier". (A) trả lời cho When, (C) có Yes và lặp "put".',
            },
          ],
        },
        {
          id: 'd05-p2-g08',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Could you send me the meeting agenda?',
              vi: 'Chị gửi cho tôi chương trình cuộc họp được không?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd05-p2-08',
              options: ['It was a long meeting.', 'Every Tuesday morning.', "Sure, I'll e-mail it now."],
              optionsVi: ['Cuộc họp dài lắm.', 'Mỗi sáng thứ Ba.', 'Được, tôi gửi email ngay.'],
              answer: 2,
              tag: 'p2-request',
              explain:
                'Could you là lời nhờ, đáp án nhận lời: "Sure". (A) lặp "meeting", (B) trả lời cho When hoặc How often.',
            },
          ],
        },
      ],
    },
  ],
};
