// Bài 1 · 你好 · Xin chào
export default {
  n: 1,
  goal: 'Chào hỏi, hỏi tên, hỏi ai đó có phải là giáo viên / học sinh không.',
  dialogs: [
    {
      scene: 'Đại Vệ hỏi Lý Quân ở văn phòng.',
      lines: [
        ['大卫', '你好！', 'Nǐ hǎo!', 'Chào bạn!'],
        ['李军', '你好！', 'Nǐ hǎo!', 'Chào bạn!'],
        ['大卫', '你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Bạn là giáo viên à?'],
        ['李军', '不是，我不是老师，我是学生。她是老师。', 'Bú shì, wǒ bú shì lǎoshī, wǒ shì xuésheng. Tā shì lǎoshī.', 'Không phải, tôi không phải giáo viên, tôi là học sinh. Cô ấy là giáo viên.'],
        ['大卫', '谢谢。', 'Xièxie.', 'Cảm ơn.'],
        ['李军', '不客气。', 'Bú kèqi.', 'Đừng khách sáo.'],
      ],
      questions: [
        { q: '李军是老师吗？', vi: 'Lý Quân có phải giáo viên không?', options: ['是，他是老师。', '不是，他是学生。'], answer: 1 },
        { q: '谁是老师？', vi: 'Ai là giáo viên?', options: ['大卫', '李军', '她（cô gái ngồi trong phòng）'], answer: 2 },
      ],
    },
    {
      scene: 'Đại Vệ chào cô giáo Vương.',
      lines: [
        ['大卫', '老师，您好！', 'Lǎoshī, nín hǎo!', 'Em chào cô ạ!'],
        ['王老师', '你好！你是留学生吗？', 'Nǐ hǎo! Nǐ shì liúxuéshēng ma?', 'Chào em! Em là du học sinh à?'],
        ['大卫', '是，我是留学生。', 'Shì, wǒ shì liúxuéshēng.', 'Vâng, em là du học sinh.'],
        ['王老师', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Em tên là gì?'],
        ['大卫', '我叫大卫。', 'Wǒ jiào Dàwèi.', 'Em tên là Đại Vệ (David).'],
      ],
      questions: [
        { q: '大卫是留学生吗？', vi: 'Đại Vệ có phải du học sinh không?', options: ['是，他是留学生。', '不是，他是老师。'], answer: 0 },
        { q: 'Đại Vệ chào cô Vương thế nào?', options: ['你好！', '老师，您好！', '谢谢。'], answer: 1 },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa]
  vocab: [
    ['你好', 'nǐ hǎo', '', 'nhĩ hảo', 'xin chào'],
    ['好', 'hǎo', 'adj.', 'hảo', 'tốt'],
    ['你', 'nǐ', 'pron.', 'nhĩ', 'bạn, anh, chị…'],
    ['是', 'shì', 'v.', 'thị', 'là, thì'],
    ['老师', 'lǎoshī', 'n.', 'lão sư', 'giáo viên, thầy giáo, cô giáo'],
    ['吗', 'ma', 'part.', 'ma', '… không? / … à? (trợ từ nghi vấn)'],
    ['不', 'bù', 'adv.', 'bất', 'không (phủ định)'],
    ['我', 'wǒ', 'pron.', 'ngã', 'tôi, tớ, mình'],
    ['学生', 'xuésheng', 'n.', 'học sinh', 'học sinh'],
    ['她', 'tā', 'pron.', 'tha', 'cô ấy, chị ấy, bà ấy'],
    ['谢谢', 'xièxie', 'v.', 'tạ tạ', 'cảm ơn'],
    ['不客气', 'bú kèqi', '', 'bất khách khí', 'đừng khách sáo'],
    ['您', 'nín', 'pron.', 'nhẫm, nĩn', 'ông, bà, thầy, cô… (kính trọng)'],
    ['留学生', 'liúxuéshēng', 'n.', 'lưu học sinh', 'du học sinh'],
    ['叫', 'jiào', 'v.', 'khiếu', 'kêu, gọi, tên là'],
    ['什么', 'shénme', 'pron.', 'thập ma', 'gì, cái gì'],
    ['名字', 'míngzi', 'n.', 'danh tự', 'tên, họ tên'],
  ],
  names: [
    ['大卫', 'Dàwèi', 'Đại Vệ (David, tên nam)'],
    ['李军', 'Lǐ Jūn', 'Lý Quân (tên nam)'],
    ['王', 'Wáng', 'Vương (họ người Trung Quốc)'],
  ],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 37). tip = ghi chú thêm, không có trong sách.
  notes: [],
  grammar: [
    {
      zh: '“是”字句',
      title: 'Câu chữ “是”',
      key: [['你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Bạn là giáo viên à?']],
      parts: [
        {
          zh: '肯定式：S + 是 + n.',
          vi: 'Thể khẳng định: S + 是 + n.',
          ex: [
            ['我是老师。', 'Wǒ shì lǎoshī.', 'Tôi là giáo viên.'],
            ['她是学生。', 'Tā shì xuésheng.', 'Cô ấy là học sinh.'],
          ],
        },
        {
          zh: '否定式：S + 不 + 是 + n.',
          vi: 'Thể phủ định: S + 不 + 是 + n.',
          ex: [
            ['我不是留学生。', 'Wǒ bú shì liúxuéshēng.', 'Tôi không phải du học sinh.'],
            ['李军不是老师。', 'Lǐ Jūn bú shì lǎoshī.', 'Lý Quân không phải giáo viên.'],
          ],
        },
        {
          zh: '疑问式：S + 是 + n. + 吗？',
          vi: 'Thể nghi vấn: S + 是 + n. + 吗?',
          ex: [
            ['你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Bạn là giáo viên à?'],
            ['大卫是留学生吗？', 'Dàwèi shì liúxuéshēng ma?', 'Đại Vệ là du học sinh à?'],
          ],
        },
      ],
      tip: '不 vốn đọc bù; đứng trước 是 (thanh 4) thì đọc thành bú: 不是 bú shì (xem phần Ngữ âm › Biến điệu của “不”).',
    },
    {
      zh: '用“吗”的疑问句',
      title: 'Câu nghi vấn dùng “吗”',
      key: [['你是老师吗？', 'Nǐ shì lǎoshī ma?', 'Bạn là giáo viên à?']],
      pattern: 'Câu trần thuật + “吗”？',
      note: '“吗” đặt ở cuối câu trần thuật, dùng để đặt câu hỏi: Câu trần thuật + “吗”.',
      ex: [
        { from: ['你好。', 'Nǐ hǎo.', 'Xin chào.'], to: ['你好吗？', 'Nǐ hǎo ma?', 'Bạn khỏe không?'] },
        { from: ['大卫是留学生。', 'Dàwèi shì liúxuéshēng.', 'Đại Vệ là du học sinh.'], to: ['大卫是留学生吗？', 'Dàwèi shì liúxuéshēng ma?', 'Đại Vệ là du học sinh à?'] },
        { from: ['她不是老师。', 'Tā bú shì lǎoshī.', 'Cô ấy không phải giáo viên.'], to: ['她不是老师吗？', 'Tā bú shì lǎoshī ma?', 'Cô ấy không phải giáo viên à?'] },
        { from: ['他叫李军。', 'Tā jiào Lǐ Jūn.', 'Anh ấy (他 tā) tên là Lý Quân.'], to: ['他叫李军吗？', 'Tā jiào Lǐ Jūn ma?', 'Anh ấy tên là Lý Quân à?'] },
      ],
    },
  ],
  sounds: {
    table: { cols: ['b', 'p', 'm', 'f'], rows: ['a', 'o', 'u'], cells: [['ba', 'pa', 'ma', 'fa'], ['bo', 'po', 'mo', 'fo'], ['bu', 'pu', 'mu', 'fu']] },
    words: [
      ['shānpō', '山坡', 'sườn núi'], ['bā tiān', '八天', 'tám ngày'], ['duō tīng', '多听', 'nghe nhiều'], ['kāfēi', '咖啡', 'cà phê'],
      ['chūfā', '出发', 'xuất phát'], ['dān xīn', '担心', 'lo lắng'], ['chūzhōng', '初中', 'trung học cơ sở'], ['fēnzhōng', '分钟', 'phút'],
      ['chūntiān', '春天', 'mùa xuân'], ['bōyīn', '播音', 'phát thanh'],
    ],
  },
  subs: [
    { lines: ['{0}好！'], rows: [['你'], ['您'], ['老师']] },
    { lines: ['{0}是学生。'], rows: [['我'], ['她'], ['大卫']] },
    { lines: ['A：你是{0}吗？', 'B：我不是{0}，我是{1}。'], rows: [['老师', '学生'], ['大卫', '李军'], ['学生', '老师'], ['留学生', '老师']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 38,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __an__ian　__ao__ing　__ao__u　__ai__ui　__i__an', '2. d__p__　d__f__　l__t__　m__sh__　sh__sh__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 38, kind: 'subs' },
    { n: '三', zh: '把下列句子改成否定句', vi: 'Viết lại các câu sau thành câu phủ định', page: 39, sets: ['neg'] },
    { n: '四', zh: '把下列句子改成用“吗”的疑问句', vi: 'Dùng “吗” viết lại các câu sau thành câu nghi vấn', page: 39, sets: ['ma'] },
    { n: '五', zh: '完成对话', vi: 'Hoàn thành hội thoại', page: 39, sets: ['dialog'] },
    { n: '六', page: 39, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'neg',
      title: 'Viết lại thành câu phủ định',
      type: 'order',
      items: [
        { prompt: '她是王老师。', tiles: ['她', '不', '是', '王老师'], answers: ['她不是王老师'], end: '。', vi: 'Cô ấy không phải cô giáo Vương.' },
        { prompt: '我是留学生。', tiles: ['我', '是', '不', '留学生'], answers: ['我不是留学生'], end: '。', vi: 'Tôi không phải du học sinh.' },
        { prompt: '她是老师。', tiles: ['老师', '她', '不', '是'], answers: ['她不是老师'], end: '。', vi: 'Cô ấy không phải giáo viên.' },
        { prompt: '我是李军。', tiles: ['是', '李军', '我', '不'], answers: ['我不是李军'], end: '。', vi: 'Tôi không phải Lý Quân.' },
      ],
    },
    {
      id: 'ma',
      title: 'Đổi thành câu hỏi với “吗”',
      type: 'order',
      items: [
        { prompt: '你好。', tiles: ['好', '吗', '你'], answers: ['你好吗'], end: '？', vi: 'Bạn khỏe không?' },
        { prompt: '李军不是老师。', tiles: ['李军', '吗', '不是', '老师'], answers: ['李军不是老师吗'], end: '？', vi: 'Lý Quân không phải giáo viên à?' },
        { prompt: '她是留学生。', tiles: ['留学生', '是', '她', '吗'], answers: ['她是留学生吗'], end: '？', vi: 'Cô ấy là du học sinh à?' },
        { prompt: '他叫李军。', tiles: ['叫', '他', '吗', '李军'], answers: ['他叫李军吗'], end: '？', vi: 'Anh ấy tên là Lý Quân à?' },
      ],
    },
    {
      id: 'dialog',
      title: 'Hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: 'A：你好！\nB：______！', options: ['你好', '谢谢', '不客气'], answer: 0, say: '你好！' },
        { q: 'A：你叫什么名字？\nB：______。', options: ['我是学生', '我叫大卫', '不是'], answer: 1, say: '我叫大卫。' },
        { q: 'A：你是老师吗？\nB：不是，______。', options: ['我是老师', '我是学生', '你是学生'], answer: 1, say: '不是，我是学生。' },
      ],
    },
    {
      id: 'pick',
      title: 'Chọn câu đúng',
      type: 'mcq',
      items: [
        { q: 'Câu nào đúng?', options: ['我不是老师。', '我是不老师。', '不我是老师。'], answer: 0, explain: '不 đứng trước 是: S + 不 + 是 + N.' },
        { q: 'Câu nào là câu hỏi đúng?', options: ['吗你是学生？', '你是学生吗？', '你吗是学生？'], answer: 1, explain: '吗 luôn đứng cuối câu.' },
        { q: 'Chào thầy giáo một cách lễ phép:', options: ['你好！', '老师，您好！', '不客气！'], answer: 1, explain: '您 là cách gọi kính trọng.' },
        { q: 'A：谢谢。\nB：______。', options: ['不客气', '你好', '是'], answer: 0, say: '不客气。' },
      ],
    },
  ],
  write: '你好是不生叫什么名字',
}
