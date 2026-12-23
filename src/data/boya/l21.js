// Bài 21 · 我喝了半斤白酒 · Tôi đã uống 1/4 cân rượu trắng

// 语音练习 trang 176: bài này không có 朗读, chỉ có 绕口令 và 听后选择. Nghĩa tiếng Việt của bài vè do trang web soạn.
const RAOKOULING = [
  ['晋江船厂造好船，', 'Jìnjiāng Chuánchǎng zào hǎo chuán,', 'Xưởng đóng tàu Tấn Giang đóng thuyền tốt,'],
  ['沈庄砖厂烧好砖。', 'Shěnzhuāng Zhuānchǎng shāo hǎo zhuān.', 'Lò gạch Thẩm Trang nung gạch tốt.'],
  ['好砖装在好船上，', 'Hǎo zhuān zhuāng zài hǎo chuán shang,', 'Gạch tốt chất lên thuyền tốt,'],
  ['好船扬帆运好砖。', 'Hǎo chuán yángfān yùn hǎo zhuān.', 'Thuyền tốt giương buồm chở gạch tốt.'],
]

const BANK1 = ['疯', '醉', '吐', '渴', '困']
const BANK2 = ['热情', '生气', '不停', '继续', '头疼']

export default {
  n: 21,
  goal: 'Hỏi nguyên nhân bằng “怎么” (sao lại…), nói việc lặp lại đã xảy ra bằng “又”, nói động tác đã hoàn thành kèm số lượng bằng “V + 了 + số lượng + danh từ”, nêu phán đoán chưa chắc chắn bằng “好像”; kể chuyện say rượu, thức đêm, đau đầu, khát, buồn ngủ.',
  // Bài khóa trang 172–173; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 247).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  // Câu 4: bản dịch của sách in “nhưng tôi cả cốc rượu trắng 1/4 cân” (thiếu động từ “uống”); ở đây sửa thành “nhưng tôi đã uống 1/4 cân rượu trắng” cho khớp với “我喝了半斤白酒” và tên bài.
  // Câu 5: bản dịch của sách in “Cả cốc rượu?” cho “半斤？”; ở đây sửa thành “1/4 cân á?” cho đúng nghĩa (半斤 = nửa cân Trung Quốc = 250 gam).
  dialogs: [
    {
      scene: 'Buổi sáng, Mary thấy Đại Vệ vẫn nằm ngủ, không đi học; Đại Vệ kể tối qua bị chuốc rượu ở nhà một người bạn Trung Quốc.',
      lines: [
        ['玛丽', '大卫，你怎么还在睡觉？老师问，你怎么没去上课。', 'Dàwèi, nǐ zěnme hái zài shuì jiào? Lǎoshī wèn, nǐ zěnme méi qù shàng kè.', 'Đại Vệ, sao bạn vẫn còn ngủ? Thầy giáo hỏi, tại sao bạn không đi học.'],
        ['大卫', '真不好意思。老师生气了吗？', 'Zhēn bù hǎoyìsi. Lǎoshī shēng qì le ma?', 'Thật ngại quá. Thầy giáo có giận không?'],
        ['玛丽', '好像没有生气。你的脸色不太好，昨天晚上又熬夜了吗？', 'Hǎoxiàng méiyǒu shēng qì. Nǐ de liǎnsè bú tài hǎo, zuótiān wǎnshang yòu áo yè le ma?', 'Hình như không giận. Sắc mặt của bạn không tốt lắm, hôm qua lại thức đêm à?'],
        ['大卫', '没有。不过，我喝了半斤白酒，头很疼。', 'Méiyǒu. Búguò, wǒ hē le bàn jīn báijiǔ, tóu hěn téng.', 'Không có, nhưng tôi đã uống 1/4 cân rượu trắng, đau đầu lắm.'],
        ['玛丽', '半斤？你疯了？', 'Bàn jīn? Nǐ fēng le?', '1/4 cân á? Bạn điên à?'],
        ['大卫', '没疯，不过，醉了，也吐了。', 'Méi fēng, búguò, zuì le, yě tù le.', 'Không điên, nhưng mà say rồi, cũng nôn rồi.'],
        ['玛丽', '你怎么喝那么多酒呢？', 'Nǐ zěnme hē nàme duō jiǔ ne?', 'Sao bạn uống nhiều rượu thế?'],
        ['大卫', '昨天我去一个中国朋友家吃饭，他们太热情了，一直不停地给我倒酒。', 'Zuótiān wǒ qù yí ge Zhōngguó péngyou jiā chī fàn, tāmen tài rèqíng le, yìzhí bù tíng de gěi wǒ dào jiǔ.', 'Hôm qua, tôi đến nhà một người bạn Trung Quốc ăn cơm, họ nhiệt tình quá, cứ rót rượu không ngừng cho tôi.'],
        ['玛丽', '有的中国人请客的时候喜欢劝酒，你不知道吗？', 'Yǒude Zhōngguó rén qǐng kè de shíhou xǐhuan quàn jiǔ, nǐ bù zhīdào ma?', 'Một số người Trung Quốc khi mời khách thích chuốc rượu, bạn không biết à?'],
        ['大卫', '现在我知道了。哎呀，我很渴，你帮我倒杯水，好吗？', 'Xiànzài wǒ zhīdào le. Āiyā, wǒ hěn kě, nǐ bāng wǒ dào bēi shuǐ, hǎo ma?', 'Bây giờ tôi biết rồi. Ái chà, tôi khát quá, bạn rót cốc nước giúp tôi, được không?'],
        ['玛丽', '好的。你好像还很困，继续睡吧！', 'Hǎo de. Nǐ hǎoxiàng hái hěn kùn, jìxù shuì ba!', 'Được, hình như bạn vẫn rất buồn ngủ, ngủ tiếp đi!'],
      ],
      questions: [
        { q: '大卫昨天晚上又熬夜了吗？', vi: 'Tối qua Đại Vệ lại thức đêm à?', options: ['没有，他喝了半斤白酒，头很疼。', '是，他又熬夜了。', '没有，他昨天晚上去上课了。'], answer: 0, explain: 'Đại Vệ nói: 没有。不过，我喝了半斤白酒，头很疼。' },
        { q: '大卫为什么喝了那么多酒？', vi: 'Vì sao Đại Vệ uống nhiều rượu như vậy?', options: ['中国朋友太热情了，一直不停地给他倒酒。', '他很喜欢喝白酒。', '昨天是他的生日。'], answer: 0, explain: 'Mary giải thích thêm: 有的中国人请客的时候喜欢劝酒 (một số người Trung Quốc khi mời khách thích chuốc rượu).' },
        { q: 'Cuối bài, Đại Vệ nhờ Mary làm gì?', options: ['Rót giúp một cốc nước.', 'Xin phép thầy giáo cho nghỉ học.', 'Mua giúp một chai rượu trắng.'], answer: 0, explain: 'Đại Vệ nói: 我很渴，你帮我倒杯水，好吗？' },
      ],
    },
  ],
  // Từ mới trang 173–174 (25 từ; bài này không có 专有名词). 生气, 熬夜, 不停, 请客, 劝酒 sách không ghi từ loại; 杯 sách ghi “n.”, giữ như sách.
  // 脸色: cột Hán Việt của sách in “liễm sắc” (脸 thường đọc là “kiểm”); giữ đúng như sách.
  // 地: cột nghĩa của sách chỉ in “trợ từ”; ở đây thêm trong ngoặc cách dùng trong bài.
  vocab: [
    ['生气', 'shēng qì', '', 'sinh khí', 'bực, tức giận'],
    ['好像', 'hǎoxiàng', 'v.', 'hảo tượng', 'hình như'],
    ['脸色', 'liǎnsè', 'n.', 'liễm sắc', 'sắc mặt'],
    ['熬夜', 'áo yè', '', 'ngao dạ', 'thức đêm, thức khuya'],
    ['斤', 'jīn', 'mw.', 'cân', 'nửa kilogram'],
    ['白酒', 'báijiǔ', 'n.', 'bạch tửu', 'rượu trắng'],
    ['头', 'tóu', 'n.', 'đầu', 'đầu'],
    ['疼', 'téng', 'adj.', 'đông', 'đau'],
    ['疯', 'fēng', 'v.', 'phong', 'điên'],
    ['醉', 'zuì', 'v.', 'túy', 'say, say rượu'],
    ['吐', 'tù', 'v.', 'thổ', 'nhổ ra, nôn ra'],
    ['饭', 'fàn', 'n.', 'phạn', 'cơm'],
    ['热情', 'rèqíng', 'adj.', 'nhiệt tình', 'nhiệt tình'],
    ['不停', 'bù tíng', '', 'bất đình', 'không ngừng'],
    ['地', 'de', 'part.', 'địa', 'trợ từ (trợ từ kết cấu, đứng trước động từ: 不停地倒酒)'],
    ['倒', 'dào', 'v.', 'đảo', 'rót, đổ'],
    ['酒', 'jiǔ', 'n.', 'tửu', 'rượu'],
    ['有的', 'yǒude', 'pron.', 'hữu đích', 'một số'],
    ['请客', 'qǐng kè', '', 'thỉnh khách', 'mời khách, đãi khách'],
    ['劝酒', 'quàn jiǔ', '', 'khuyến tửu', 'mời rượu, ép rượu'],
    ['渴', 'kě', 'adj.', 'khát', 'khát'],
    ['帮', 'bāng', 'v.', 'bang', 'giúp đỡ'],
    ['杯', 'bēi', 'n.', 'bôi', 'cốc, chén'],
    ['困', 'kùn', 'adj.', 'khốn', 'buồn ngủ'],
    ['继续', 'jìxù', 'v.', 'kế tục', 'tiếp tục'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 174–175). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [
    {
      zh: '你怎么还在睡觉',
      title: 'Sao anh vẫn còn đang ngủ thế',
      body: '“怎么” biểu thị tìm hiểu nguyên nhân.',
      ex: [
        ['你怎么没做作业？', 'Nǐ zěnme méi zuò zuòyè?', 'Sao bạn không làm bài tập?'],
        ['你怎么买白色的毛衣啊？', 'Nǐ zěnme mǎi báisè de máoyī a?', 'Sao bạn lại mua áo len màu trắng thế? (白色 báisè: màu trắng)'],
      ],
      tip: 'Ở bài 8, “怎么 + động từ” hỏi cách thức: 去你们学校怎么走呢？ (đi như thế nào). Ở bài này “怎么” hỏi nguyên nhân, thường kèm ý ngạc nhiên hoặc trách nhẹ, tiếng Việt là “sao (lại)…”: 你怎么没去上课？ “怎么” đứng sau chủ ngữ, trước động từ; cuối câu có thể thêm “呢” hoặc “啊” (你怎么喝那么多酒呢？) nhưng không thêm “吗”.',
    },
  ],
  grammar: [
    {
      zh: '又',
      title: 'lại',
      key: [['昨天晚上又熬夜了吗？', 'Zuótiān wǎnshang yòu áo yè le ma?', 'Tối hôm qua lại thức đêm à?']],
      note: '“又” biểu thị sự lặp lại, thông thường dùng đối với sự việc đã phát sinh.',
      ex: [
        ['大卫今天上午又睡懒觉了。', 'Dàwèi jīntiān shàngwǔ yòu shuì lǎnjiào le.', 'Sáng nay Đại Vệ lại ngủ nướng rồi.'],
        ['（她昨天去图书馆了，）今天又去图书馆了。', '(Tā zuótiān qù túshūguǎn le,) jīntiān yòu qù túshūguǎn le.', '(Hôm qua cô ấy đi thư viện,) hôm nay lại đi thư viện.'],
        ['中村今天又做蛋糕了。', 'Zhōngcūn jīntiān yòu zuò dàngāo le.', 'Hôm nay Nakamura lại làm bánh ngọt.'],
      ],
      tip: '“又” là phó từ, đứng sau chủ ngữ (và từ chỉ thời gian), ngay trước động từ: 今天又去…, 昨天晚上又熬夜…; câu thường có “了” vì việc lặp lại đã xảy ra. Nếu việc lặp lại chưa xảy ra (sẽ làm thêm, làm lại) thì thường dùng “再” (đã gặp ở bài 9): 明天再来吧。',
    },
    {
      zh: '了（2）：V + 了 + 数量词 + NP',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (2): Động từ + 了 + từ chỉ số lượng + cụm danh từ',
      key: [['我喝了半斤白酒。', 'Wǒ hē le bàn jīn báijiǔ.', 'Tôi đã uống 1/4 cân rượu trắng.']],
      pattern: 'V + 了 + 数量词 + NP',
      note: '“V + 了 + từ chỉ số lượng + NP”: “了” đặt sau động từ trong câu, biểu thị động tác đã hoàn thành hoặc đã thực hiện.',
      ex: [
        ['妹妹买了一件衣服。', 'Mèimei mǎi le yí jiàn yīfu.', 'Em gái đã mua một chiếc áo.'],
        ['他们吃了一斤饺子。', 'Tāmen chī le yì jīn jiǎozi.', 'Họ đã ăn nửa cân (一斤 = 500 gam) sủi cảo.'],
        ['我喝了两杯咖啡。', 'Wǒ hē le liǎng bēi kāfēi.', 'Tôi đã uống hai cốc cà phê.'],
      ],
      tip: '“了” (2) đứng ngay sau động từ, trước cụm “số từ + lượng từ + danh từ”: 喝了半斤白酒 (không nói 喝半斤了白酒, 了喝半斤白酒). Khác với “了” (1) ở bài 19 đứng cuối câu. Phủ định dùng “没（有）+ động từ”, bỏ “了” và thường bỏ cả số lượng: 我没喝白酒。',
    },
    {
      zh: '好像',
      title: 'Hình như',
      key: [['你好像还很困，继续睡吧！', 'Nǐ hǎoxiàng hái hěn kùn, jìxù shuì ba!', 'Hình như bạn vẫn rất buồn ngủ, ngủ tiếp đi!']],
      note: '“好像” dùng cho những phán đoán chưa chắc chắn.',
      ex: [
        ['老师好像没有生气。', 'Lǎoshī hǎoxiàng méiyǒu shēng qì.', 'Thầy giáo hình như không giận.'],
        ['你好像很困，昨天熬夜了吗？', 'Nǐ hǎoxiàng hěn kùn, zuótiān áo yè le ma?', 'Hình như bạn buồn ngủ lắm, hôm qua thức khuya à?'],
        ['你好像有点儿不舒服，是吗？', 'Nǐ hǎoxiàng yǒudiǎnr bù shūfu, shì ma?', 'Hình như bạn hơi không khỏe, phải không?'],
      ],
      tip: '“好像” thường đứng sau chủ ngữ, trước động từ hoặc tính từ: 老师好像没有生气, 你好像很困. Khi chủ ngữ đã rõ có thể lược đi, như trong bài khóa: 好像没有生气。 Câu có “好像” nói điều mình đoán, chưa chắc; vì vậy hay đi kèm câu hỏi lại để xác nhận: ……，是吗？',
    },
  ],
  // Bài này không có 朗读. Danh sách dưới đây lấy các từ trong 绕口令 và 听后选择 (trang 176) để dùng cho các bài luyện nghe mở rộng
  // (luyện phân biệt zh – ch – sh – z); nghĩa tiếng Việt do trang web soạn. Mục 一 trong `book` hiển thị đúng phần của sách.
  sounds: {
    words: [
      ['zhuānchǎng', '砖厂', 'lò gạch, xưởng gạch'], ['chuánchǎng', '船厂', 'xưởng đóng tàu'], ['hǎo chuán', '好船', 'thuyền tốt'], ['hǎo zhuān', '好砖', 'gạch tốt'],
      ['zào chuán', '造船', 'đóng tàu, đóng thuyền'], ['shāo zhuān', '烧砖', 'nung gạch'], ['chuán shang', '船上', 'trên thuyền'], ['chuáng shang', '床上', 'trên giường'],
      ['zhuāng', '装', 'chất, xếp (lên), chứa'], ['yángfān', '扬帆', 'giương buồm'],
    ],
  },
  // 替换练习 trang 176
  subs: [
    {
      lines: ['我{0}了{1}。'],
      rows: [['喝', '半斤白酒'], ['看', '两本书'], ['买', '一件衣服'], ['吃', '二十个饺子'], ['认识', '三个中国朋友'], ['丢', '两辆自行车']],
    },
    {
      lines: ['你帮我{0}，好吗？'],
      rows: [['倒杯水'], ['买本书'], ['洗件衣服'], ['买瓶啤酒'], ['打辆车'], ['炒个菜']],
      note: 'Trong khẩu ngữ, “一” đứng giữa động từ và lượng từ thường được lược bỏ: 倒（一）杯水, 买（一）本书, 打（一）辆车 (gọi một chiếc taxi), 炒（一）个菜 (xào một món).',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 176,
      parts: [
        // Sách in phiên âm bên trái, chữ Hán bên phải, không dịch.
        { zh: '绕口令', vi: 'Bài vè', kind: 'read', sentences: RAOKOULING },
        // Sách in 2 cột: mỗi dòng 2 cặp.
        { zh: '听后选择', vi: 'Nghe và chọn đáp án đúng', kind: 'dictation', lines: ['1. zhuānchǎng—chuánchǎng　2. hǎo chuán—hǎo zhuān', '3. zào chuán—shāo zhuān　4. chuán shang—chuáng shang'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 176, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 176, sets: ['fill1', 'fill2'] },
    { n: '四', page: 177, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 疯 · 醉 · 吐 · 渴 · 困',
      type: 'fill',
      items: [
        { q: '花八百块买一辆旧自行车，你___了吗？', options: BANK1, answer: '疯', vi: 'Bỏ ra 800 đồng mua một chiếc xe đạp cũ, bạn điên rồi à?', explain: 'Giống bài khóa: 半斤？你疯了？ — dùng khi thấy ai làm việc quá đáng, khó tin.' },
        { q: '我___死了，给我点儿水好吗？', options: BANK1, answer: '渴', vi: 'Tôi khát chết mất, cho tôi chút nước được không?', explain: '“tính từ + 死了” biểu thị mức độ rất cao (bài 20); muốn uống nước → 渴.' },
        { q: '朋友们劝我喝了很多酒，最后我们都___了。', options: BANK1, answer: '醉', also: ['吐'], vi: 'Bạn bè chuốc tôi uống rất nhiều rượu, cuối cùng chúng tôi đều say cả. (最后 zuìhòu: cuối cùng)', explain: 'Mỗi từ dùng một lần thì câu này điền “醉” (“吐” dành cho câu 5). Nói “最后我们都吐了” (cuối cùng đều nôn cả) cũng đúng.' },
        { q: '昨天我熬夜了，今天上课的时候很___。', options: BANK1, answer: '困', vi: 'Hôm qua tôi thức khuya, hôm nay lúc lên lớp rất buồn ngủ.' },
        { q: '她病了，吃的东西都___了。', options: BANK1, answer: '吐', vi: 'Cô ấy bị ốm, ăn gì cũng nôn ra hết. (病 bìng: ốm, bệnh)' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 热情 · 生气 · 不停 · 继续 · 头疼',
      type: 'fill',
      items: [
        { q: '我上课的时候睡觉，老师___了。', options: BANK2, answer: '生气', vi: 'Tôi ngủ trong giờ học, thầy giáo tức giận rồi.' },
        { q: '休息十分钟以后，我们___上课。', options: BANK2, answer: '继续', vi: 'Nghỉ 10 phút xong, chúng ta học tiếp. (休息 xiūxi: nghỉ ngơi)', explain: '“继续 + động từ”: tiếp tục làm gì (bài khóa: 继续睡吧！).' },
        { q: '你不要___地喝酒，好吗？', options: BANK2, answer: '不停', vi: 'Bạn đừng uống rượu liên tục không ngừng nữa, được không?', explain: '“不停地 + động từ”: làm gì không ngừng (bài khóa: 一直不停地给我倒酒).' },
        { q: '大卫昨天喝了半瓶白酒，今天还有点儿___。', options: BANK2, answer: '头疼', vi: 'Hôm qua Đại Vệ uống nửa chai rượu trắng, hôm nay vẫn hơi đau đầu.', explain: '“有点儿 + tính từ” thường nói điều không như ý (bài 14). Bài khóa: 头很疼。' },
        { q: '我去中国朋友家做客，他们太___了，做了很多菜。', options: BANK2, answer: '热情', vi: 'Tôi đến nhà bạn Trung Quốc làm khách, họ nhiệt tình quá, nấu rất nhiều món.', explain: 'Bài khóa: 他们太热情了。' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'place',
      title: 'Đặt từ vào đúng vị trí (又, 了, 好像, 地, 怎么)',
      type: 'place',
      items: [
        { q: 'A昨天晚上B你C熬夜了D吗？', word: '又', answer: 'C', vi: 'Tối qua bạn lại thức đêm à?', explain: '“又” đứng sau chủ ngữ, ngay trước động từ.' },
        { q: '大卫今天上午A睡B懒觉C了D。', word: '又', answer: 'A', vi: 'Sáng nay Đại Vệ lại ngủ nướng rồi.' },
        { q: '我A喝B半斤C白酒D。', word: '了', answer: 'B', vi: 'Tôi đã uống 1/4 cân rượu trắng.', explain: '“了” (2) đứng ngay sau động từ, trước cụm số lượng: V + 了 + 数量词 + NP.' },
        { q: '妹妹A买B一件C衣服D。', word: '了', answer: 'B', vi: 'Em gái đã mua một chiếc áo.' },
        { q: '我A喝了B两杯C咖啡D。', word: '又', answer: 'A', vi: 'Tôi lại uống hai cốc cà phê rồi.', explain: '“又” đứng trước động từ; “了” vẫn đứng ngay sau động từ: 又喝了两杯咖啡.' },
        { q: '你A还B很C困D，继续睡吧！', word: '好像', answer: 'A', vi: 'Hình như bạn vẫn rất buồn ngủ, ngủ tiếp đi!', explain: '“好像” đứng sau chủ ngữ, trước phần vị ngữ (还很困).' },
        { q: '他们一直A不停B给C我D倒酒。', word: '地', answer: 'B', vi: 'Họ cứ rót rượu cho tôi không ngừng.', explain: '“地” đứng sau trạng ngữ “不停”, trước phần động từ: 不停地给我倒酒.' },
        { q: '你A还B在C睡觉D？', word: '怎么', answer: 'A', vi: 'Sao bạn vẫn còn ngủ?', explain: '“怎么” hỏi nguyên nhân, đứng sau chủ ngữ, trước “还 + động từ”.' },
      ],
    },
    {
      id: 'choose',
      title: 'Chọn đáp án đúng: 怎么 · 又 · 了 (2) · 好像 · 地',
      type: 'mcq',
      items: [
        { q: 'A：你___没去上课？\nB：我头疼。', options: ['怎么', '什么', '哪儿'], answer: 0, say: '你怎么没去上课？', vi: 'Sao bạn không đi học?', explain: '“怎么” biểu thị hỏi nguyên nhân (chú thích bài này).' },
        { q: '她昨天去图书馆了，今天___去图书馆了。', options: ['又', '再', '才'], answer: 0, say: '她昨天去图书馆了，今天又去图书馆了。', vi: 'Hôm qua cô ấy đi thư viện, hôm nay lại đi thư viện.', explain: 'Việc lặp lại đã xảy ra → “又”; “再” dùng cho việc lặp lại chưa xảy ra; sau “才” không có “了”.' },
        { q: 'Chọn câu đúng: “Tôi đã uống hai cốc cà phê.”', options: ['我喝了两杯咖啡。', '我了喝两杯咖啡。', '我喝两杯了咖啡。'], answer: 0, say: '我喝了两杯咖啡。', explain: '“了” đứng ngay sau động từ, trước cụm số lượng.' },
        { q: '妹妹买___一件衣服。', options: ['了', '吗', '呢'], answer: 0, say: '妹妹买了一件衣服。', vi: 'Em gái đã mua một chiếc áo.', explain: 'V + 了 + 数量词 + NP: động tác đã hoàn thành.' },
        { q: 'Chọn câu đúng: “Hôm qua tôi không uống rượu.”', options: ['我昨天没喝酒。', '我昨天没喝了酒。', '我昨天不喝了酒。'], answer: 0, say: '我昨天没喝酒。', explain: 'Phủ định dùng “没 + động từ”, bỏ “了”.' },
        { q: 'A：老师生气了吗？\nB：___没有生气。', options: ['好像', '怎么', '一直'], answer: 0, say: '好像没有生气。', vi: 'Hình như không giận.', explain: '“好像” dùng cho phán đoán chưa chắc chắn.' },
        { q: '你___有点儿不舒服，是吗？', options: ['好像', '怎么', '地'], answer: 0, say: '你好像有点儿不舒服，是吗？', vi: 'Hình như bạn hơi không khỏe, phải không?' },
        { q: '他们一直不停___给我倒酒。', options: ['地', '的', '了'], answer: 0, say: '他们一直不停地给我倒酒。', vi: 'Họ cứ rót rượu cho tôi không ngừng.', explain: '“地” (de) là trợ từ đứng trước động từ: 不停地 + động từ.' },
        { q: '哎呀，我很___，你帮我倒杯水，好吗？', options: ['渴', '困', '醉'], answer: 0, say: '哎呀，我很渴，你帮我倒杯水，好吗？', vi: 'Ái chà, tôi khát quá, bạn rót cốc nước giúp tôi, được không?' },
        { q: '昨天我熬夜了，今天很___，想睡觉。', options: ['困', '渴', '疯'], answer: 0, say: '昨天我熬夜了，今天很困，想睡觉。', vi: 'Hôm qua tôi thức khuya, hôm nay rất buồn ngủ, muốn đi ngủ.' },
        { q: '有的中国人请客的时候喜欢___，你不知道吗？', options: ['劝酒', '熬夜', '生气'], answer: 0, say: '有的中国人请客的时候喜欢劝酒，你不知道吗？', vi: 'Một số người Trung Quốc khi mời khách thích chuốc rượu, bạn không biết à?' },
      ],
    },
  ],
  write: '睡觉生气了晚喝请渴帮',
}
