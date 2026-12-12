/*
  Ngày 3 – Hòa hợp chủ vị, Part 2 câu hỏi Wh- và Part 4.
  Soạn theo báo cáo ngày 11/12: sai "are required to" và "as soon as + hiện tại", Part 4 đúng 41%.
  Toàn bộ câu hỏi do toeic650go tự soạn theo format TOEIC Listening & Reading hiện hành.
*/
export default {
  day: 3,
  title: 'Hòa hợp chủ vị và câu hỏi Wh-',
  focus: 'Part 5 · Part 2 · Part 4',
  summary:
    'Chữa 2 lỗi hôm qua (bị động "be required to" và mệnh đề thời gian), học 7 quy tắc hòa hợp chủ vị, nghe 12 câu hỏi Wh- ở Part 2. Part 4 đang đúng 41%, nên hôm nay thêm cách đọc trước câu hỏi và 2 bài nói ngắn.',
  plan: [
    { step: 'lesson', label: 'Bài học: hòa hợp chủ vị, chữa lỗi hôm qua, Part 2 và Part 4', minutes: 35 },
    { step: 'practice', label: 'Luyện 20 câu chủ vị, bị động, mệnh đề thời gian', minutes: 20, set: 'd03-sv' },
    { step: 'listen', label: 'Nghe 12 câu hỏi Wh- Part 2', minutes: 15, set: 'd03-part2' },
    { step: 'talks', label: 'Nghe 2 bài nói Part 4', minutes: 15, set: 'd03-part4' },
    { step: 'vocab', label: '20 từ vựng chủ đề Tuyển dụng và nhân sự', minutes: 15 },
    { step: 'review', label: 'Chữa câu sai trong Sổ lỗi', minutes: 25 },
  ],

  lesson: {
    title: 'Hòa hợp chủ vị, Part 2 và Part 4',
    intro:
      'Câu hòa hợp chủ vị nhìn giống câu chia thì: 4 đáp án là is, are, has, have hoặc động từ có và không có -s. Việc của bạn là tìm đúng chủ ngữ thật, vì đề hay chèn một danh từ khác ngay trước chỗ trống để đánh lừa.',
    sections: [
      {
        heading: 'Chữa lỗi hôm qua',
        paragraphs: [
          'Hai câu sai trong báo cáo ngày 11/12 rơi vào hai dạng rất hay gặp. Mỗi dạng có một dấu hiệu nhận ra ngay.',
        ],
        examples: [
          {
            en: 'All visitors are required to sign in at the front desk.',
            vi: 'Mọi khách đến thăm phải ký tên ở quầy lễ tân.',
            note: 'Bạn chọn "require". Câu chủ động là "The company requires visitors to sign in": công ty yêu cầu khách. Khi khách đứng đầu câu thì khách là người BỊ yêu cầu, nên dùng "are required to". Dấu hiệu: chủ ngữ là người, sau chỗ trống có "to + động từ".',
          },
          {
            en: 'Ms. Wong will start her presentation as soon as the projector is fixed.',
            vi: 'Cô Wong sẽ bắt đầu thuyết trình ngay khi máy chiếu được sửa xong.',
            note: 'Bạn chọn "has started". Nhưng máy chiếu chưa sửa xong, nên việc thuyết trình chưa xảy ra. Vế có "as soon as" dùng hiện tại (is fixed) nhưng nghĩa là tương lai, vế còn lại dùng "will".',
          },
        ],
        note: 'Mệnh đề thời gian: when, as soon as, once, before, after, until + hiện tại đơn, không dùng will. Vế còn lại dùng will.',
      },
      {
        heading: 'Năm mẫu bị động với to V',
        paragraphs: ['Chủ ngữ là người, sau chỗ trống có to + động từ: gần như chắc chắn là một trong các mẫu sau.'],
        table: {
          head: ['Mẫu', 'Ví dụ', 'Nghĩa'],
          rows: [
            ['be required to V', 'Staff are required to wear badges.', 'bị yêu cầu, bắt buộc phải'],
            ['be expected to V', 'New hires are expected to attend.', 'được mong đợi, phải'],
            ['be asked to V', 'You are asked to arrive early.', 'được đề nghị'],
            ['be encouraged to V', 'Employees are encouraged to carpool.', 'được khuyến khích'],
            ['be advised to V', 'Guests are advised to book ahead.', 'được khuyên'],
          ],
        },
      },
      {
        heading: 'Bảy quy tắc hòa hợp chủ vị',
        paragraphs: ['Gạch bỏ phần nằm giữa chủ ngữ và động từ (cụm giới từ, mệnh đề quan hệ) rồi mới chia.'],
        table: {
          head: ['Chủ ngữ', 'Động từ', 'Ví dụ'],
          rows: [
            ['N + of/in/for + N', 'Theo danh từ đầu', 'The list of candidates is ready.'],
            ['Each, every, one of + N', 'Số ít', 'One of the engineers plans to retire.'],
            ['The number of + N', 'Số ít', 'The number of openings has increased.'],
            ['A number of + N', 'Số nhiều', 'A number of staff have asked.'],
            ['Danh từ không đếm được', 'Số ít', 'The equipment is new. The information is correct.'],
            ['V-ing hoặc To V đứng đầu câu', 'Số ít', 'Hiring good people takes time.'],
            ['Neither/Either A nor/or B', 'Theo B (danh từ gần)', 'Neither the manager nor the assistants are free.'],
          ],
        },
        note: 'Danh từ không đếm được hay gặp: equipment, information, furniture, luggage, advice, feedback, merchandise. Không bao giờ thêm -s.',
      },
      {
        heading: 'Part 2: từ để hỏi quyết định đáp án',
        paragraphs: [
          'Câu hỏi Part 2 chỉ đọc một lần và không in ra giấy. Tập trung nghe 1–2 từ đầu tiên, đó là cả câu hỏi.',
        ],
        table: {
          head: ['Nghe thấy', 'Đáp án thường là', 'Bẫy hay gặp'],
          rows: [
            ['Where', 'Nơi chốn, hoặc chỉ người biết (Ask the receptionist)', 'Đáp án nói thời gian'],
            ['When', 'Thời gian, hoặc "I haven\'t seen the schedule yet"', 'Đáp án nói nơi chốn'],
            ['Who', 'Tên người, chức danh, phòng ban', 'Đáp án lặp từ trong câu hỏi'],
            ['Why', 'Because, To + V, hoặc nêu lý do', 'Đáp án lặp động từ của câu hỏi'],
            ['How long / How often', 'Khoảng thời gian / tần suất', 'Nhầm hai loại với nhau'],
            ['How many / How much', 'Số lượng / giá tiền', 'Trả lời bằng tần suất'],
          ],
        },
        list: [
          'Câu hỏi Wh- không trả lời bằng Yes hoặc No. Loại ngay đáp án bắt đầu bằng Yes',
          'Đáp án có từ phát âm giống từ trong câu hỏi (resign / sign, charge / charger) thường là bẫy',
          'Câu trả lời gián tiếp như "I\'ll check", "Ask Maria", "It hasn\'t been decided" thường đúng',
        ],
      },
      {
        heading: 'Part 4: đọc câu hỏi trước khi nghe',
        paragraphs: [
          'Part 4 là một người nói liên tục khoảng 30 giây, sau đó có 3 câu hỏi in sẵn. Bạn đang đúng 41% ở Part 4 vì nghe mà chưa biết cần nghe gì. Cách sửa:',
        ],
        list: [
          'Trong lúc máy đọc hướng dẫn hoặc đọc câu hỏi của bài trước, đọc lướt 3 câu hỏi của bài sắp nghe và gạch từ khóa',
          'Câu hỏi đi theo thứ tự bài nói: câu 1 ở đầu, câu 2 ở giữa, câu 3 ở cuối',
          'Câu 1 thường hỏi ai nói, nói với ai, mục đích. Đáp án nằm trong 1–2 câu đầu: "welcome to your first day", "I\'m calling about…"',
          'Câu 3 thường hỏi việc sắp làm hoặc người nghe được yêu cầu làm gì. Đáp án nằm ở cuối: "please…", "before we start…", "call me back…"',
          'Đáp án đúng hay nói lại bằng từ khác: bank details thành bank information, return my call thành call back',
        ],
        note: 'Nghe xong bài là chọn ngay, không quay lại nghĩ. Dùng thời gian còn lại để đọc trước câu hỏi bài sau.',
      },
    ],
  },

  vocabTitle: 'Tuyển dụng và nhân sự',
  vocab: [
    {
      word: 'recruit',
      ipa: '/rɪˈkruːt/',
      pos: 'v, n',
      vi: 'tuyển dụng; người mới tuyển',
      example: 'We plan to recruit five engineers this year.',
    },
    {
      word: 'candidate',
      ipa: '/ˈkændɪdət/',
      pos: 'n',
      vi: 'ứng viên',
      example: 'The committee interviewed three candidates.',
    },
    {
      word: 'applicant',
      ipa: '/ˈæplɪkənt/',
      pos: 'n',
      vi: 'người nộp đơn',
      example: 'Each applicant must submit two references.',
    },
    {
      word: 'qualified',
      ipa: '/ˈkwɑːlɪfaɪd/',
      pos: 'adj',
      vi: 'đủ trình độ, đủ điều kiện',
      example: 'She is highly qualified for the position.',
    },
    {
      word: 'qualification',
      ipa: '/ˌkwɑːlɪfɪˈkeɪʃn/',
      pos: 'n',
      vi: 'trình độ, bằng cấp',
      example: 'The hiring team was impressed with his qualifications.',
    },
    {
      word: 'résumé',
      ipa: '/ˈrezəmeɪ/',
      pos: 'n',
      vi: 'sơ yếu lý lịch, CV',
      example: 'Please send your résumé to the HR department.',
    },
    {
      word: 'reference',
      ipa: '/ˈrefrəns/',
      pos: 'n',
      vi: 'người giới thiệu; thư giới thiệu',
      example: 'Bring a list of three references to the interview.',
    },
    { word: 'hire', ipa: '/haɪər/', pos: 'v', vi: 'thuê, tuyển', example: 'The company hired a new office manager.' },
    {
      word: 'opening',
      ipa: '/ˈoʊpənɪŋ/',
      pos: 'n',
      vi: 'vị trí đang tuyển',
      example: 'There is an opening in the sales department.',
    },
    {
      word: 'vacancy',
      ipa: '/ˈveɪkənsi/',
      pos: 'n',
      vi: 'vị trí còn trống',
      example: 'The vacancy was posted on our Web site.',
    },
    {
      word: 'orientation',
      ipa: '/ˌɔːriənˈteɪʃn/',
      pos: 'n',
      vi: 'buổi định hướng cho người mới',
      example: 'New employees attend an orientation on their first day.',
    },
    {
      word: 'probation',
      ipa: '/proʊˈbeɪʃn/',
      pos: 'n',
      vi: 'thời gian thử việc',
      example: 'The probation period lasts three months.',
    },
    {
      word: 'payroll',
      ipa: '/ˈpeɪroʊl/',
      pos: 'n',
      vi: 'bảng lương, bộ phận tính lương',
      example: 'Contact payroll if your salary is incorrect.',
    },
    {
      word: 'benefits',
      ipa: '/ˈbenɪfɪts/',
      pos: 'n',
      vi: 'phúc lợi (bảo hiểm, nghỉ phép)',
      example: 'The benefits package includes health insurance.',
    },
    { word: 'retire', ipa: '/rɪˈtaɪər/', pos: 'v', vi: 'nghỉ hưu', example: 'Mr. Okada will retire next spring.' },
    {
      word: 'resign',
      ipa: '/rɪˈzaɪn/',
      pos: 'v',
      vi: 'từ chức, nghỉ việc',
      example: 'She resigned to start her own business.',
    },
    {
      word: 'transfer',
      ipa: '/trænsˈfɜːr/',
      pos: 'v, n',
      vi: 'chuyển (nơi làm việc); sự thuyên chuyển',
      example: 'He asked to transfer to the Chicago office.',
    },
    {
      word: 'evaluation',
      ipa: '/ɪˌvæljuˈeɪʃn/',
      pos: 'n',
      vi: 'sự đánh giá',
      example: 'Performance evaluations are held twice a year.',
    },
    {
      word: 'workload',
      ipa: '/ˈwɜːrkloʊd/',
      pos: 'n',
      vi: 'khối lượng công việc',
      example: 'The team hired an assistant to reduce its workload.',
    },
    {
      word: 'overtime',
      ipa: '/ˈoʊvərtaɪm/',
      pos: 'n, adv',
      vi: 'giờ làm thêm; làm thêm giờ',
      example: 'Employees who work overtime receive extra pay.',
    },
  ],

  sets: [
    {
      id: 'd03-sv',
      title: 'Chủ vị, bị động, mệnh đề thời gian',
      kind: 'practice',
      minutes: 20,
      intro:
        '12 câu hòa hợp chủ vị, 4 câu bị động và 4 câu mệnh đề thời gian, đúng hai dạng bạn sai hôm qua. Gạch bỏ phần giữa chủ ngữ và chỗ trống trước khi chọn.',
      groups: [
        {
          id: 'd03-sv-g01',
          part: 5,
          questions: [
            {
              id: 'd03-sv-01',
              stem: 'The list of approved suppliers ------- updated every quarter.',
              options: ['is', 'are', 'being', 'be'],
              answer: 0,
              tag: 'sv-agreement',
              explain:
                'Chủ ngữ thật là "The list", số ít. "of approved suppliers" chỉ bổ nghĩa, gạch bỏ đi. Bẫy: "suppliers" số nhiều đứng ngay trước chỗ trống.',
              vi: 'Danh sách nhà cung cấp được duyệt được cập nhật mỗi quý.',
            },
            {
              id: 'd03-sv-02',
              stem: 'Every applicant ------- a confirmation e-mail within two days.',
              options: ['receive', 'receives', 'receiving', 'have received'],
              answer: 1,
              tag: 'sv-agreement',
              explain: '"Every + danh từ số ít" đi với động từ số ít: "receives".',
              vi: 'Mỗi người nộp đơn nhận được email xác nhận trong vòng hai ngày.',
            },
            {
              id: 'd03-sv-03',
              stem: 'The number of job openings at Delmont Foods ------- increased this year.',
              options: ['has', 'have', 'are', 'were'],
              answer: 0,
              tag: 'sv-agreement',
              explain:
                '"The number of" (số lượng) là một con số nên đi với số ít: "has increased". Khác với "A number of" (nhiều) đi với số nhiều.',
              vi: 'Số vị trí đang tuyển ở Delmont Foods đã tăng trong năm nay.',
            },
            {
              id: 'd03-sv-04',
              stem: 'A number of candidates ------- asked about remote work options.',
              options: ['has', 'have', 'is', 'was'],
              answer: 1,
              tag: 'sv-agreement',
              explain: '"A number of + danh từ số nhiều" nghĩa là "nhiều", đi với động từ số nhiều: "have asked".',
              vi: 'Nhiều ứng viên đã hỏi về lựa chọn làm việc từ xa.',
            },
            {
              id: 'd03-sv-05',
              stem: 'The new equipment in the warehouse ------- workers to move boxes faster.',
              options: ['allow', 'allows', 'allowing', 'are allowing'],
              answer: 1,
              tag: 'sv-agreement',
              explain: '"equipment" là danh từ không đếm được, luôn đi với động từ số ít: "allows".',
              vi: 'Thiết bị mới trong kho giúp công nhân chuyển hàng nhanh hơn.',
            },
            {
              id: 'd03-sv-06',
              stem: 'Employees who ------- overtime on weekends receive extra pay.',
              options: ['works', 'work', 'working', 'has worked'],
              answer: 1,
              tag: 'sv-agreement',
              explain: 'Động từ sau "who" chia theo danh từ đứng trước nó là "Employees", số nhiều: "work".',
              vi: 'Nhân viên làm thêm giờ vào cuối tuần được trả thêm tiền.',
            },
            {
              id: 'd03-sv-07',
              stem: 'Reviewing applications carefully ------- time, but it helps us hire the right people.',
              options: ['take', 'takes', 'taking', 'have taken'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                'Chủ ngữ là cả cụm V-ing "Reviewing applications carefully", tính là một việc nên dùng số ít: "takes".',
              vi: 'Xem xét hồ sơ kỹ lưỡng tốn thời gian nhưng giúp chúng tôi tuyển đúng người.',
            },
            {
              id: 'd03-sv-08',
              stem: 'Neither the manager nor the assistants ------- available on Friday.',
              options: ['is', 'are', 'was', 'has been'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                '"Neither A nor B" chia theo B, danh từ gần động từ nhất. "the assistants" số nhiều nên dùng "are".',
              vi: 'Cả quản lý lẫn các trợ lý đều không rảnh vào thứ Sáu.',
            },
            {
              id: 'd03-sv-09',
              stem: 'Both the payroll team and the HR department ------- moved to the fifth floor.',
              options: ['has', 'have', 'is', 'was'],
              answer: 1,
              tag: 'sv-agreement',
              explain: '"Both A and B" là hai chủ thể nên luôn dùng số nhiều: "have moved".',
              vi: 'Cả nhóm tính lương và phòng nhân sự đều đã chuyển lên tầng năm.',
            },
            {
              id: 'd03-sv-10',
              stem: 'The information in these files ------- confidential.',
              options: ['is', 'are', 'were', 'have been'],
              answer: 0,
              tag: 'sv-agreement',
              explain:
                '"information" không đếm được nên dùng số ít "is". "in these files" chỉ bổ nghĩa, đừng chia theo "files".',
              vi: 'Thông tin trong những hồ sơ này là tài liệu mật.',
            },
            {
              id: 'd03-sv-11',
              stem: 'One of our senior engineers ------- to retire next spring.',
              options: ['plan', 'plans', 'planning', 'are planning'],
              answer: 1,
              tag: 'sv-agreement',
              explain: '"One of + danh từ số nhiều" vẫn là một người, nên dùng "plans".',
              vi: 'Một trong các kỹ sư cấp cao của chúng tôi dự định nghỉ hưu vào mùa xuân tới.',
            },
            {
              id: 'd03-sv-12',
              stem: 'The benefits package for new employees ------- health insurance and paid leave.',
              options: ['include', 'includes', 'including', 'are included'],
              answer: 1,
              tag: 'sv-agreement',
              explain:
                'Chủ ngữ là "The benefits package" (gói phúc lợi), số ít, nên dùng "includes". "benefits" ở đây chỉ là từ bổ nghĩa cho "package".',
              vi: 'Gói phúc lợi cho nhân viên mới gồm bảo hiểm y tế và nghỉ phép có lương.',
            },
            {
              id: 'd03-sv-13',
              stem: 'All new employees ------- to attend an orientation session on their first day.',
              options: ['expect', 'expecting', 'are expected', 'have expected'],
              answer: 2,
              tag: 'passive',
              explain:
                'Giống câu bạn sai hôm qua: nhân viên mới là người "được yêu cầu" tham dự, sau chỗ trống có "to attend". Dùng bị động "are expected to".',
              vi: 'Mọi nhân viên mới phải tham dự buổi định hướng vào ngày đầu tiên.',
            },
            {
              id: 'd03-sv-14',
              stem: 'Staff members ------- to submit their evaluation forms by Friday.',
              options: ['ask', 'are asked', 'asking', 'have asked'],
              answer: 1,
              tag: 'passive',
              explain:
                'Nhân viên được đề nghị nộp phiếu, không phải nhân viên đề nghị. Chủ ngữ là người + "to submit" nên chọn bị động "are asked".',
              vi: 'Nhân viên được đề nghị nộp phiếu đánh giá trước thứ Sáu.',
            },
            {
              id: 'd03-sv-15',
              stem: 'The job opening ------- on the company Web site last Monday.',
              options: ['posted', 'was posted', 'is posting', 'posts'],
              answer: 1,
              tag: 'passive',
              explain:
                'Vị trí tuyển dụng không tự đăng mà "được đăng". "last Monday" là quá khứ nên dùng "was posted".',
              vi: 'Vị trí tuyển dụng được đăng trên trang web công ty vào thứ Hai tuần trước.',
            },
            {
              id: 'd03-sv-16',
              stem: 'Overtime hours ------- by each team leader at the end of the month.',
              options: ['approve', 'approving', 'are approved', 'have approved'],
              answer: 2,
              tag: 'passive',
              explain:
                'Giờ làm thêm "được duyệt" bởi trưởng nhóm. Có "by + người làm" là dấu hiệu bị động: "are approved".',
              vi: 'Giờ làm thêm được từng trưởng nhóm duyệt vào cuối tháng.',
            },
            {
              id: 'd03-sv-17',
              stem: 'Ms. Ito will call the candidates as soon as she ------- the interview schedule.',
              options: ['finalizes', 'will finalize', 'finalized', 'is finalized'],
              answer: 0,
              tag: 'time-clause',
              explain:
                'Giống câu bạn sai hôm qua: vế có "as soon as" dùng hiện tại đơn dù nghĩa là tương lai. Không dùng "will" sau as soon as. (D) bị động, sai vì cô Ito tự lên lịch.',
              vi: 'Cô Ito sẽ gọi cho các ứng viên ngay khi chốt xong lịch phỏng vấn.',
            },
            {
              id: 'd03-sv-18',
              stem: 'Please do not leave the building until the fire drill -------.',
              options: ['ends', 'will end', 'ended', 'ending'],
              answer: 0,
              tag: 'time-clause',
              explain: 'Sau "until" dùng hiện tại đơn để nói về tương lai: "until the fire drill ends".',
              vi: 'Vui lòng không rời tòa nhà cho tới khi buổi diễn tập phòng cháy kết thúc.',
            },
            {
              id: 'd03-sv-19',
              stem: 'Once the new payroll system ------- installed, employees will be able to view their pay slips online.',
              options: ['is', 'will be', 'was', 'being'],
              answer: 0,
              tag: 'time-clause',
              explain:
                '"Once" (một khi) là liên từ thời gian, nên vế đó dùng hiện tại "is installed", vế còn lại dùng "will be able".',
              vi: 'Khi hệ thống tính lương mới được cài xong, nhân viên có thể xem phiếu lương trực tuyến.',
            },
            {
              id: 'd03-sv-20',
              stem: "Mr. Baker ------- the transfer request after he reviews the department's workload.",
              options: ['approved', 'approves', 'will approve', 'has approved'],
              answer: 2,
              tag: 'time-clause',
              explain:
                'Vế "after he reviews" dùng hiện tại nhưng nói về tương lai, nên vế chính dùng "will approve". Đây là chiều ngược lại của câu as soon as: lần này chỗ trống nằm ở vế chính.',
              vi: 'Anh Baker sẽ duyệt đơn xin chuyển công tác sau khi xem xét khối lượng công việc của phòng.',
            },
          ],
        },
      ],
    },

    {
      id: 'd03-part2',
      title: 'Part 2: câu hỏi Wh-',
      kind: 'practice',
      minutes: 15,
      intro:
        '12 câu hỏi Where, When, Who, Why, How. Nghe kỹ từ đầu tiên, loại đáp án Yes/No và đáp án có từ phát âm giống câu hỏi.',
      groups: [
        {
          id: 'd03-p2-g01',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: 'Where is the orientation for new employees being held?',
              vi: 'Buổi định hướng cho nhân viên mới được tổ chức ở đâu?',
            },
          ],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd03-p2-01',
              options: ['Next Monday at nine.', 'In the main conference room.', 'Yes, it was very helpful.'],
              optionsVi: ['Thứ Hai tới lúc 9 giờ.', 'Ở phòng hội nghị chính.', 'Có, nó rất hữu ích.'],
              answer: 1,
              tag: 'p2-wh',
              explain:
                'Where hỏi nơi chốn: "In the main conference room". (A) trả lời thời gian, (C) trả lời Yes cho câu Wh-.',
            },
          ],
        },
        {
          id: 'd03-p2-g02',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'When will the job opening be posted online?',
              vi: 'Khi nào vị trí tuyển dụng sẽ được đăng lên mạng?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd03-p2-02',
              options: ["On the company's Web site.", 'Probably by Thursday.', 'A sales position.'],
              optionsVi: ['Trên trang web công ty.', 'Chắc là trước thứ Năm.', 'Một vị trí bán hàng.'],
              answer: 1,
              tag: 'p2-wh',
              explain:
                'When hỏi thời gian: "by Thursday". (A) là bẫy vì câu hỏi có "online" nên dễ nghĩ tới web site, nhưng đó là nơi chốn.',
            },
          ],
        },
        {
          id: 'd03-p2-g03',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: "Who's in charge of processing the payroll?",
              vi: 'Ai phụ trách việc tính lương?',
            },
          ],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd03-p2-03',
              options: ['Every two weeks.', 'The charger is on my desk.', 'Mr. Santos in accounting.'],
              optionsVi: ['Hai tuần một lần.', 'Cục sạc ở trên bàn tôi.', 'Anh Santos bên kế toán.'],
              answer: 2,
              tag: 'p2-wh',
              explain:
                'Who hỏi người: "Mr. Santos in accounting". (B) có "charger" phát âm gần "charge", bẫy lặp âm. (A) trả lời tần suất.',
            },
          ],
        },
        {
          id: 'd03-p2-g04',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: 'Why did Ms. Kaur resign from her position?',
              vi: 'Sao chị Kaur lại nghỉ việc?',
            },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd03-p2-04',
              options: ['She resigned last month.', 'To start her own business.', 'Sign here, please.'],
              optionsVi: ['Chị ấy nghỉ việc tháng trước.', 'Để tự mở công ty riêng.', 'Vui lòng ký vào đây.'],
              answer: 1,
              tag: 'p2-wh',
              explain:
                'Why hỏi lý do, trả lời bằng "To + động từ" là chỉ mục đích. (A) lặp từ "resign" nhưng trả lời thời gian. (C) có "sign" phát âm giống "resign".',
            },
          ],
        },
        {
          id: 'd03-p2-g05',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: 'How long is the probation period for new staff?',
              vi: 'Thời gian thử việc của nhân viên mới là bao lâu?',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd03-p2-05',
              options: ["Yes, it's quite long.", 'About ten employees.', 'Three months.'],
              optionsVi: ['Vâng, khá dài.', 'Khoảng mười nhân viên.', 'Ba tháng.'],
              answer: 2,
              tag: 'p2-wh',
              explain:
                'How long hỏi khoảng thời gian: "Three months". (A) trả lời Yes và lặp "long". (B) trả lời số lượng.',
            },
          ],
        },
        {
          id: 'd03-p2-g06',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: 'How often do employees receive performance evaluations?',
              vi: 'Nhân viên được đánh giá hiệu quả công việc bao lâu một lần?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd03-p2-06',
              options: ['From the HR manager.', 'Twice a year.', 'It was a fair evaluation.'],
              optionsVi: ['Từ trưởng phòng nhân sự.', 'Mỗi năm hai lần.', 'Đó là một lần đánh giá công bằng.'],
              answer: 1,
              tag: 'p2-wh',
              explain: 'How often hỏi tần suất: "Twice a year". (C) lặp từ "evaluation" nhưng không trả lời câu hỏi.',
            },
          ],
        },
        {
          id: 'd03-p2-g07',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: 'Which candidate did the committee choose?',
              vi: 'Hội đồng đã chọn ứng viên nào?',
            },
          ],
          responder: { s: 'M', a: 'gb' },
          questions: [
            {
              id: 'd03-p2-07',
              options: ['Yes, they chose it.', 'A committee meeting.', 'The one with sales experience.'],
              optionsVi: ['Vâng, họ đã chọn nó.', 'Một cuộc họp hội đồng.', 'Người có kinh nghiệm bán hàng.'],
              answer: 2,
              tag: 'p2-wh',
              explain:
                'Which hỏi lựa chọn, đáp án hay dùng "The one…" (người/cái…). (A) trả lời Yes, (B) lặp từ "committee".',
            },
          ],
        },
        {
          id: 'd03-p2-g08',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: 'Where can I find the overtime request form?',
              vi: 'Tôi lấy mẫu đơn xin làm thêm giờ ở đâu?',
            },
          ],
          responder: { s: 'W', a: 'au' },
          questions: [
            {
              id: 'd03-p2-08',
              options: ['About two hours.', 'Ask the receptionist.', "I'll be working late."],
              optionsVi: ['Khoảng hai tiếng.', 'Hỏi lễ tân nhé.', 'Tôi sẽ làm muộn.'],
              answer: 1,
              tag: 'p2-indirect',
              explain:
                'Không nói thẳng nơi chốn nhưng chỉ người biết câu trả lời: "Ask the receptionist". Kiểu trả lời gián tiếp này rất hay đúng. (C) liên quan tới "overtime" nhưng không trả lời Where.',
            },
          ],
        },
        {
          id: 'd03-p2-g09',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'au',
              t: 'When does your shift start tomorrow?',
              vi: 'Mai ca làm của bạn bắt đầu lúc mấy giờ?',
            },
          ],
          responder: { s: 'M', a: 'us' },
          questions: [
            {
              id: 'd03-p2-09',
              options: ["I haven't seen the schedule yet.", 'In the warehouse.', 'He shifted it to the left.'],
              optionsVi: ['Tôi chưa xem lịch.', 'Ở trong kho.', 'Anh ấy dịch nó sang trái.'],
              answer: 0,
              tag: 'p2-indirect',
              explain:
                'Trả lời gián tiếp: chưa biết vì chưa xem lịch. (B) nói nơi chốn. (C) lặp âm "shift / shifted" với nghĩa khác.',
            },
          ],
        },
        {
          id: 'd03-p2-g10',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'us',
              t: 'Who should I send my résumé to?',
              vi: 'Tôi nên gửi CV cho ai?',
            },
          ],
          responder: { s: 'W', a: 'gb' },
          questions: [
            {
              id: 'd03-p2-10',
              options: ['Ms. Park in Human Resources.', 'Last week.', 'A two-page résumé.'],
              optionsVi: ['Chị Park bên phòng Nhân sự.', 'Tuần trước.', 'Một bản CV dài hai trang.'],
              answer: 0,
              tag: 'p2-wh',
              explain: 'Who hỏi người, trả lời tên và phòng ban. (C) lặp từ "résumé".',
            },
          ],
        },
        {
          id: 'd03-p2-g11',
          part: 2,
          audio: [
            {
              s: 'W',
              a: 'gb',
              t: 'Why is the office so quiet today?',
              vi: 'Sao hôm nay văn phòng yên tĩnh thế?',
            },
          ],
          responder: { s: 'M', a: 'au' },
          questions: [
            {
              id: 'd03-p2-11',
              options: ['Quite a lot.', 'Turn it down, please.', 'Most people are at the job fair.'],
              optionsVi: ['Khá nhiều.', 'Vặn nhỏ lại giúp tôi.', 'Phần lớn mọi người đi hội chợ việc làm rồi.'],
              answer: 2,
              tag: 'p2-wh',
              explain:
                'Câu trả lời Why không nhất thiết có "Because": nêu lý do là đủ. (A) "Quite" nghe giống "quiet". (B) liên quan tới âm thanh nhưng không trả lời.',
            },
          ],
        },
        {
          id: 'd03-p2-g12',
          part: 2,
          audio: [
            {
              s: 'M',
              a: 'au',
              t: 'How many people applied for the marketing position?',
              vi: 'Có bao nhiêu người ứng tuyển vị trí marketing?',
            },
          ],
          responder: { s: 'W', a: 'us' },
          questions: [
            {
              id: 'd03-p2-12',
              options: ['Twice a week.', 'More than forty.', 'Apply online.'],
              optionsVi: ['Mỗi tuần hai lần.', 'Hơn bốn mươi người.', 'Nộp đơn trực tuyến.'],
              answer: 1,
              tag: 'p2-wh',
              explain: 'How many hỏi số lượng: "More than forty". (A) trả lời tần suất, (C) lặp "apply".',
            },
          ],
        },
      ],
    },

    {
      id: 'd03-part4',
      title: 'Part 4: bài nói ngắn',
      kind: 'practice',
      minutes: 15,
      intro:
        'Trước khi bấm Nghe, đọc 3 câu hỏi và gạch từ khóa. Câu 1 nghe ở đầu bài, câu 3 nghe ở cuối. Mỗi bài được nghe lại, nhưng hãy thử chọn sau lần nghe đầu.',
      groups: [
        {
          id: 'd03-p4-g01',
          part: 4,
          audio: [
            {
              s: 'W',
              a: 'us',
              t: "Good morning, and welcome to your first day at Halden Logistics. My name is Grace Liu, and I'm the human resources manager.",
              vi: 'Chào buổi sáng và chào mừng mọi người đến với ngày đầu tiên ở Halden Logistics. Tôi là Grace Liu, trưởng phòng nhân sự.',
            },
            {
              s: 'W',
              a: 'us',
              t: "This morning's orientation will last until noon. First, we'll take a short tour of the warehouse so you can see where the different teams work.",
              vi: 'Buổi định hướng sáng nay kéo dài tới trưa. Đầu tiên, chúng ta sẽ đi tham quan nhanh nhà kho để mọi người biết các nhóm làm việc ở đâu.',
            },
            {
              s: 'W',
              a: 'us',
              t: "After that, you'll fill out your payroll and benefits forms, so please make sure you have your bank details with you.",
              vi: 'Sau đó, mọi người sẽ điền mẫu đơn lương và phúc lợi, vì vậy hãy nhớ mang theo thông tin tài khoản ngân hàng.',
            },
            {
              s: 'W',
              a: 'us',
              t: "Lunch will be served in the cafeteria at twelve, and in the afternoon you'll meet your team supervisors.",
              vi: 'Bữa trưa phục vụ ở căng tin lúc 12 giờ, và buổi chiều mọi người sẽ gặp các giám sát nhóm.',
            },
            {
              s: 'W',
              a: 'us',
              t: 'Now, before we start the tour, please put on the safety vests on the table by the door.',
              vi: 'Bây giờ, trước khi bắt đầu tham quan, mọi người mặc áo bảo hộ để trên bàn cạnh cửa nhé.',
            },
          ],
          questions: [
            {
              id: 'd03-p4-01',
              stem: 'Who most likely are the listeners?',
              options: ['New employees', 'Warehouse visitors', 'Job applicants', 'Delivery drivers'],
              answer: 0,
              tag: 'p4-gist',
              explain:
                'Câu đầu tiên đã có đáp án: "welcome to your first day" và "orientation". Người nghe là nhân viên mới. (C) sai vì họ đã được tuyển, không còn là ứng viên.',
              vi: 'Người nghe nhiều khả năng là ai? – Nhân viên mới.',
            },
            {
              id: 'd03-p4-02',
              stem: 'What should the listeners have with them?',
              options: ['A photo ID', 'A signed contract', 'Their bank information', 'A safety certificate'],
              answer: 2,
              tag: 'p4-detail',
              explain:
                'Bài nói "make sure you have your bank details with you". Đáp án nói lại bằng từ khác: "bank details" thành "bank information". (D) có chữ safety nhưng bài chỉ nhắc áo bảo hộ.',
              vi: 'Người nghe cần mang theo gì? – Thông tin tài khoản ngân hàng.',
            },
            {
              id: 'd03-p4-03',
              stem: 'What will the listeners most likely do next?',
              options: ['Eat lunch', 'Fill out some forms', 'Meet their supervisors', 'Put on safety vests'],
              answer: 3,
              tag: 'p4-next',
              explain:
                'Câu cuối: "before we start the tour, please put on the safety vests". Việc ngay tiếp theo là mặc áo bảo hộ. (A), (B), (C) đều có trong bài nhưng diễn ra sau.',
              vi: 'Người nghe nhiều khả năng sẽ làm gì tiếp theo? – Mặc áo bảo hộ.',
            },
          ],
        },
        {
          id: 'd03-p4-g02',
          part: 4,
          audio: [
            {
              s: 'M',
              a: 'gb',
              t: "Hi, Ms. Duarte. This is Peter Novak from Brightway Staffing. I'm calling about the office manager position you applied for.",
              vi: 'Chào chị Duarte. Tôi là Peter Novak bên Brightway Staffing. Tôi gọi về vị trí quản lý văn phòng mà chị đã ứng tuyển.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "The hiring team at Ridgeview Insurance was impressed with your qualifications, and they'd like to meet you in person.",
              vi: 'Nhóm tuyển dụng của Ridgeview Insurance rất ấn tượng với trình độ của chị và muốn gặp trực tiếp.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "They've suggested next Wednesday at ten A.M. at their main office on Fulton Avenue. The interview should take about an hour.",
              vi: 'Họ đề xuất 10 giờ sáng thứ Tư tới tại văn phòng chính trên đại lộ Fulton. Buổi phỏng vấn kéo dài khoảng một tiếng.',
            },
            {
              s: 'M',
              a: 'gb',
              t: "They've also asked if you could bring a list of three references.",
              vi: 'Họ cũng đề nghị chị mang theo danh sách ba người giới thiệu.',
            },
            {
              s: 'M',
              a: 'gb',
              t: 'Please call me back at 555-0187 by Friday to confirm the time, or let me know if you need a different day.',
              vi: 'Vui lòng gọi lại cho tôi số 555-0187 trước thứ Sáu để xác nhận giờ, hoặc báo tôi nếu chị cần ngày khác.',
            },
          ],
          questions: [
            {
              id: 'd03-p4-04',
              stem: 'Why is the speaker calling?',
              options: [
                'To offer a job',
                'To arrange an interview',
                'To request a payment',
                'To cancel an appointment',
              ],
              answer: 1,
              tag: 'p4-purpose',
              explain:
                '"they\'d like to meet you in person" và đề xuất giờ phỏng vấn: mục đích là sắp xếp buổi phỏng vấn. (A) là bẫy vì họ chưa nhận chị Duarte.',
              vi: 'Vì sao người nói gọi điện? – Để sắp xếp buổi phỏng vấn.',
            },
            {
              id: 'd03-p4-05',
              stem: 'What is Ms. Duarte asked to bring?',
              options: ['A portfolio', 'A copy of her degree', 'A list of references', 'An application form'],
              answer: 2,
              tag: 'p4-detail',
              explain: '"They\'ve also asked if you could bring a list of three references."',
              vi: 'Chị Duarte được đề nghị mang theo gì? – Danh sách người giới thiệu.',
            },
            {
              id: 'd03-p4-06',
              stem: 'What does the speaker ask Ms. Duarte to do by Friday?',
              options: ['Return his call', 'Send her résumé', 'Visit his office', 'Complete an online test'],
              answer: 0,
              tag: 'p4-detail',
              explain:
                '"Please call me back… by Friday" được nói lại thành "Return his call". Câu hỏi có mốc "by Friday" nên nghe tới chữ Friday ở cuối bài là có đáp án.',
              vi: 'Người nói đề nghị chị Duarte làm gì trước thứ Sáu? – Gọi lại cho anh ấy.',
            },
          ],
        },
      ],
    },
  ],
};
