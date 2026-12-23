// Bài 2 · 你是哪国人 · Bạn là người nước nào?
export default {
  n: 2,
  goal: 'Giới thiệu bản thân và người khác, hỏi quốc tịch, nói “cũng”, hỏi lại bằng “呢”.',
  dialogs: [
    {
      scene: 'Buổi học đầu tiên, thầy Lưu tự giới thiệu với cả lớp.',
      lines: [
        ['刘老师', '同学们好！', 'Tóngxuémen hǎo!', 'Chào các em!'],
        ['学生', '老师好！', 'Lǎoshī hǎo!', 'Chúng em chào thầy ạ!'],
        ['刘老师', '我来介绍一下儿。我姓刘，叫刘明，是你们的老师。你叫什么名字？', 'Wǒ lái jièshào yíxiàr. Wǒ xìng Liú, jiào Liú Míng, shì nǐmen de lǎoshī. Nǐ jiào shénme míngzi?', 'Để thầy giới thiệu một chút. Thầy họ Lưu, tên là Lưu Minh, là giáo viên của các em. Em tên là gì?'],
        ['大卫', '我叫大卫。', 'Wǒ jiào Dàwèi.', 'Em tên là Đại Vệ.'],
        ['刘老师', '你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Em là người nước nào?'],
        ['大卫', '我是美国人。', 'Wǒ shì Měiguó rén.', 'Em là người Mỹ.'],
      ],
      questions: [
        { q: '刘老师叫什么名字？', vi: 'Thầy Lưu tên đầy đủ là gì?', options: ['刘明', '李军', '大卫'], answer: 0 },
        { q: '大卫是哪国人？', vi: 'Đại Vệ là người nước nào?', options: ['中国人', '美国人', '加拿大人'], answer: 1 },
      ],
    },
    {
      scene: 'Đại Vệ giới thiệu Mary và Lý Quân với nhau.',
      lines: [
        ['大卫', '我来介绍一下儿。她叫玛丽，他叫李军。', 'Wǒ lái jièshào yíxiàr. Tā jiào Mǎlì, tā jiào Lǐ Jūn.', 'Để tôi giới thiệu một chút. Cô ấy tên là Mary, anh ấy tên là Lý Quân.'],
        ['玛丽', '认识你很高兴。', 'Rènshi nǐ hěn gāoxìng.', 'Rất vui được làm quen với bạn.'],
        ['李军', '我也很高兴。你是美国人吗？', 'Wǒ yě hěn gāoxìng. Nǐ shì Měiguó rén ma?', 'Tôi cũng rất vui. Bạn là người Mỹ à?'],
        ['玛丽', '不，我不是美国人，我是加拿大人。你呢？', 'Bù, wǒ bú shì Měiguó rén, wǒ shì Jiānádà rén. Nǐ ne?', 'Không, tôi không phải người Mỹ, tôi là người Canada. Còn bạn?'],
        ['李军', '我是中国人。', 'Wǒ shì Zhōngguó rén.', 'Tôi là người Trung Quốc.'],
      ],
      questions: [
        { q: '玛丽是美国人吗？', vi: 'Mary có phải người Mỹ không?', options: ['是，她是美国人。', '不是，她是加拿大人。', '不是，她是中国人。'], answer: 1 },
        { q: '李军是哪国人？', vi: 'Lý Quân là người nước nào?', options: ['中国人', '美国人', '加拿大人'], answer: 0 },
        { q: 'Câu “我也很高兴” có nghĩa là gì?', options: ['Tôi cũng rất vui.', 'Tôi không vui.', 'Tôi rất vui được gặp bạn.'], answer: 0 },
      ],
    },
  ],
  vocab: [
    ['同学', 'tóngxué', 'n.', 'đồng học', 'bạn cùng lớp, bạn học'],
    ['们', 'men', 'suff.', 'môn', 'hậu tố chỉ số nhiều (với người)'],
    ['来', 'lái', 'v.', 'lai', 'đến, tới; (đứng trước động từ) để tôi…'],
    ['介绍', 'jièshào', 'v.', 'giới thiệu', 'giới thiệu'],
    ['一下儿', 'yíxiàr', 'q.', 'nhất hạ nhi', 'một chút, một lát'],
    ['姓', 'xìng', 'v./n.', 'tính', 'họ; mang họ'],
    ['的', 'de', 'part.', 'đích', 'trợ từ (của, sở hữu)'],
    ['哪', 'nǎ', 'pron.', 'na', 'nào'],
    ['国', 'guó', 'n.', 'quốc', 'quốc gia, nước'],
    ['人', 'rén', 'n.', 'nhân', 'người'],
    ['他', 'tā', 'pron.', 'tha', 'anh ấy, ông ấy'],
    ['认识', 'rènshi', 'v.', 'nhận thức', 'quen biết'],
    ['很', 'hěn', 'adv.', 'ngận, hẫn', 'rất'],
    ['高兴', 'gāoxìng', 'adj.', 'cao hứng', 'vui mừng'],
    ['也', 'yě', 'adv.', 'dã', 'cũng'],
    ['呢', 'ne', 'part.', 'ni', 'trợ từ (hỏi lại: còn … thì sao?)'],
  ],
  names: [
    ['刘', 'Liú', 'Lưu (họ người Trung Quốc)'],
    ['刘明', 'Liú Míng', 'Lưu Minh (tên nam)'],
    ['美国', 'Měiguó', 'nước Mỹ'],
    ['玛丽', 'Mǎlì', 'Mary (tên nữ)'],
    ['加拿大', 'Jiānádà', 'Canada'],
    ['中国', 'Zhōngguó', 'Trung Quốc'],
  ],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 42–44). tip = ghi chú thêm, không có trong sách.
  notes: [
    {
      zh: '我来介绍一下儿',
      title: 'Để tôi giới thiệu một chút',
      body: 'Câu thường được sử dụng để giới thiệu người, vật, nơi chốn...',
      exLabel: 'Trong bài khóa',
      ex: [['我来介绍一下儿。她叫玛丽，他叫李军。', 'Wǒ lái jièshào yíxiàr. Tā jiào Mǎlì, tā jiào Lǐ Jūn.', 'Để tôi giới thiệu một chút. Cô ấy tên là Mary, anh ấy tên là Lý Quân.']],
    },
  ],
  grammar: [
    {
      zh: '们',
      title: 'Hậu tố “们”',
      key: [['同学们好！', 'Tóngxuémen hǎo!', 'Chào các em!']],
      note: 'Biểu thị số nhiều, chỉ dùng sau đại từ hoặc danh từ chỉ người.',
      parts: [
        {
          zh: '代词 (pron.) + 们：你 / 我 / 她 / 他 + 们',
          vi: 'Đại từ + 们',
          ex: [
            ['你们好！', 'Nǐmen hǎo!', 'Chào các bạn!'],
            ['他们是美国人。', 'Tāmen shì Měiguó rén.', 'Họ là người Mỹ.'],
            ['我们是留学生。', 'Wǒmen shì liúxuéshēng.', 'Chúng tôi là du học sinh.'],
          ],
        },
        {
          zh: '名词 (n.) + 们：老师 / 同学 + 们',
          vi: 'Danh từ + 们',
          ex: [
            ['老师们好！', 'Lǎoshīmen hǎo!', 'Chào các thầy cô!'],
            ['同学们好吗？', 'Tóngxuémen hǎo ma?', 'Các bạn có khỏe không?'],
          ],
        },
      ],
    },
    {
      zh: '也',
      title: 'cũng',
      key: [['我也很高兴。', 'Wǒ yě hěn gāoxìng.', 'Tôi cũng rất vui.']],
      note: 'Biểu thị cùng loại.',
      ex: [
        ['你是学生，我也是学生。', 'Nǐ shì xuésheng, wǒ yě shì xuésheng.', 'Bạn là học sinh, tôi cũng là học sinh.'],
        ['你们不是老师，我们也不是老师。', 'Nǐmen bú shì lǎoshī, wǒmen yě bú shì lǎoshī.', 'Các bạn không phải giáo viên, chúng tôi cũng không phải giáo viên.'],
        ['李军是中国人，刘明也是中国人。', 'Lǐ Jūn shì Zhōngguó rén, Liú Míng yě shì Zhōngguó rén.', 'Lý Quân là người Trung Quốc, Lưu Minh cũng là người Trung Quốc.'],
      ],
      tip: 'Trong các ví dụ, 也 luôn đứng sau chủ ngữ, trước 是 / 很 (我也是…, 我也很高兴), không đứng đầu câu.',
    },
    {
      zh: '呢（1）',
      title: 'Trợ từ 呢 (1)',
      key: [['我是加拿大人。你呢？', 'Wǒ shì Jiānádà rén. Nǐ ne?', 'Tôi là người Canada. Còn bạn?']],
      note: '“呢” dùng cuối câu nghi vấn, biểu thị ngữ khí nghi vấn.',
      ex: [
        { ab: [
          ['A', '我是美国人，你呢？', 'Wǒ shì Měiguó rén, nǐ ne?', 'Tôi là người Mỹ, còn bạn?', '你是哪国人？'],
          ['B', '我是加拿大人。', 'Wǒ shì Jiānádà rén.', 'Tôi là người Canada.'],
        ] },
        { ab: [
          ['A', '你叫李军，她呢？', 'Nǐ jiào Lǐ Jūn, tā ne?', 'Bạn tên là Lý Quân, còn cô ấy?', '她叫什么名字？'],
          ['B', '她叫玛丽。', 'Tā jiào Mǎlì.', 'Cô ấy tên là Mary.'],
        ] },
        { ab: [
          ['A', '李军不是老师，刘明呢？', 'Lǐ Jūn bú shì lǎoshī, Liú Míng ne?', 'Lý Quân không phải giáo viên, còn Lưu Minh?', '刘明是老师吗？'],
          ['B', '刘明也不是老师。', 'Liú Míng yě bú shì lǎoshī.', 'Lưu Minh cũng không phải giáo viên.'],
        ] },
      ],
    },
  ],
  sounds: {
    table: { cols: ['d', 't', 'n', 'l'], rows: ['i', 'e', 'ü'], cells: [['di', 'ti', 'ni', 'li'], ['de', 'te', 'ne', 'le'], ['', '', 'nü', 'lü']] },
    words: [
      ['guāngpán', '光盘', 'đĩa CD'], ['chū mén', '出门', 'ra ngoài'], ['dāngrán', '当然', 'đương nhiên'], ['pīntú', '拼图', 'xếp hình'],
      ['chū lú', '出炉', 'ra lò'], ['pūbí', '扑鼻', 'xộc vào mũi'], ['guāpí', '瓜皮', 'vỏ dưa'], ['jiātíng', '家庭', 'gia đình'],
      ['Zhōngwén', '中文', 'tiếng Trung'], ['shēnghuó', '生活', 'cuộc sống'],
    ],
  },
  subs: [
    { note: 'Trong sách, câu trả lời cuối của B dựa vào tranh lá cờ; câu B ở đây là gợi ý.', lines: ['A：你是{0}人吗？', 'B：不是。', 'A：你是哪国人？', 'B：我是{1}人。'], rows: [['美国', '加拿大'], ['中国', '美国'], ['加拿大', '中国']] },
    { note: 'Sách để trống câu của B; câu B ở đây là gợi ý.', lines: ['A：他{0}，你呢？', 'B：我{1}。'], rows: [['是美国留学生', '也是美国留学生'], ['叫大卫', '叫李军'], ['不是加拿大人', '也不是加拿大人']] },
    { lines: ['A：玛丽{0}，李军呢？', 'B：李军{1}。'], rows: [['是留学生', '不是留学生'], ['不是老师', '也不是老师'], ['不是美国人', '也不是美国人']], note: 'Sách để trống câu của B; câu B ở đây là gợi ý.' },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 44,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __i__ing　__u__ing　__u__i　__u__u　__a__ü', '2. b__y__　d__p__　ch__f__　l__y__　j__d__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 44, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 45, sets: ['fill'] },
    { n: '四', zh: '用“也”改写下列句子', vi: 'Dùng “也” viết lại các câu sau', page: 45, sets: ['ye'] },
    { n: '五', zh: '用“呢”提问并回答', vi: 'Dùng “呢” đặt câu hỏi và trả lời', page: 46, sets: ['ne'], example: '例：A：我是中国人。→ 你呢？\n　　B：我是日本人。' },
    { n: '六', zh: '完成对话', vi: 'Hoàn thành hội thoại', page: 46, sets: ['dialog'] },
    { n: '七', page: 46, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 吗 · 呢 · 什么 · 哪',
      type: 'fill',
      items: [
        { q: '你叫___名字？', options: ['吗', '呢', '什么', '哪'], answer: '什么', vi: 'Bạn tên là gì?' },
        { q: '我是学生，你___？', options: ['吗', '呢', '什么', '哪'], answer: '呢', vi: 'Tôi là học sinh, còn bạn?' },
        { q: '大卫是___国人？', options: ['吗', '呢', '什么', '哪'], answer: '哪', vi: 'Đại Vệ là người nước nào?' },
        { q: '你们是留学生___？', options: ['吗', '呢', '什么', '哪'], answer: '吗', vi: 'Các bạn là du học sinh à?' },
      ],
    },
    {
      id: 'ye',
      title: 'Dùng “也” viết lại vế sau',
      type: 'order',
      items: [
        { prompt: '李军是中国人，刘明是中国人。', prefix: '李军是中国人，', tiles: ['刘明', '也', '是', '中国人'], answers: ['刘明也是中国人'], end: '。', vi: 'Lý Quân là người Trung Quốc, Lưu Minh cũng là người Trung Quốc.' },
        { prompt: '大卫是留学生，玛丽是留学生。', prefix: '大卫是留学生，', tiles: ['是', '玛丽', '留学生', '也'], answers: ['玛丽也是留学生'], end: '。', vi: 'Đại Vệ là du học sinh, Mary cũng là du học sinh.' },
        { prompt: '你是我的同学，他是我的同学。', prefix: '你是我的同学，', tiles: ['也', '他', '我的', '是', '同学'], answers: ['他也是我的同学'], end: '。', vi: 'Bạn là bạn học của tôi, anh ấy cũng là bạn học của tôi.' },
        { prompt: 'A：认识你很高兴。B：我很高兴。', prefix: 'B：', tiles: ['很', '我', '高兴', '也'], answers: ['我也很高兴'], end: '。', vi: 'Tôi cũng rất vui.' },
      ],
    },
    {
      id: 'ne',
      title: 'Dùng “呢” đặt câu hỏi và trả lời',
      type: 'mcq',
      items: [
        { q: 'A：他叫大卫。\nDùng “呢” hỏi lại rồi trả lời:', options: ['他叫大卫，你呢？——我叫玛丽。', '他叫大卫，你吗？——我叫玛丽。', '他叫大卫，你呢？——他叫玛丽。'], answer: 0, say: '他叫大卫，你呢？我叫玛丽。', explain: '你呢？ở đây = 你叫什么名字？ nên B trả lời tên của mình.' },
        { q: 'A：我是加拿大人。\nDùng “呢” hỏi lại rồi trả lời:', options: ['我是加拿大人，呢你？——我是美国人。', '我是加拿大人，你呢？——我叫美国人。', '我是加拿大人，你呢？——我是美国人。'], answer: 2, say: '我是加拿大人，你呢？我是美国人。', explain: '你呢？ở đây = 你是哪国人？ · 呢 đứng cuối câu.' },
        { q: 'A：刘明是老师。\nDùng “呢” hỏi lại rồi trả lời:', options: ['刘明是老师，你呢？——我不是老师，我是学生。', '刘明是老师，你呢？——我不老师，我是学生。', '刘明是老师，你吗？——我是学生。'], answer: 0, say: '刘明是老师，你呢？我不是老师，我是学生。', explain: '你呢？ở đây = 你是老师吗？ · Phủ định của 是 là 不是.' },
        { q: 'A：我不是留学生。\nDùng “呢” hỏi lại rồi trả lời:', options: ['我不是留学生，你呢？——我不也是留学生。', '我不是留学生，你呢？——我也不是留学生。', '我不是留学生，你呢？——我也不留学生。'], answer: 1, say: '我不是留学生，你呢？我也不是留学生。', explain: '你呢？ở đây = 你是留学生吗？ · Trật tự: 也 + 不 + 是.' },
      ],
    },
    {
      id: 'dialog',
      title: 'Hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: 'A：我来介绍一下儿，他叫______，是______。\nB：你们好！', options: ['大卫 / 美国留学生', '美国留学生 / 大卫', '大卫 / 美国人留学生'], answer: 0, say: '我来介绍一下儿，他叫大卫，是美国留学生。' },
        { q: 'A：认识你很高兴。\nB：我______。', options: ['也很高兴', '很也高兴', '高兴也很'], answer: 0, say: '我也很高兴。' },
        { q: 'A：我叫______，你呢？\nB：______。', options: ['玛丽 / 我叫李军', '玛丽 / 你叫李军', '玛丽 / 我是呢'], answer: 0, say: '我叫玛丽，你呢？我叫李军。' },
      ],
    },
  ],
  write: '介绍一下儿人她他也中',
}
