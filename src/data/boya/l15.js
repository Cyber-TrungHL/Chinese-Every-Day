// Bài 15 · 明天是我朋友的生日 · Ngày mai là sinh nhật của bạn tôi (ôn tập đơn nguyên 3)
export default {
  n: 15,
  goal: 'Hỏi ý kiến và bàn chuyện chọn quà sinh nhật; đặt câu hỏi lựa chọn với “（是）……还是……”, dùng “可 + động từ”. Ôn toàn bộ ngữ pháp bài 11–14.',
  // Bài khóa trang 130–131; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 244–245).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  dialogs: [
    {
      scene: 'Mary thấy Nakamura bận rộn suốt từ sau bữa tối; Nakamura đang chuẩn bị quà sinh nhật cho bạn.',
      lines: [
        ['玛丽', '中村，从晚饭以后到现在，你一直在忙，忙什么呢？', 'Zhōngcūn, cóng wǎnfàn yǐhòu dào xiànzài, nǐ yìzhí zài máng, máng shénme ne?', 'Nakamura, từ sau bữa tối đến giờ, bạn cứ bận suốt, bận gì thế?'],
        ['中村', '我在准备礼物呢。', 'Wǒ zài zhǔnbèi lǐwù ne.', 'Tôi đang chuẩn bị quà tặng đây.'],
        ['玛丽', '准备礼物？', 'Zhǔnbèi lǐwù?', 'Chuẩn bị quà tặng?'],
        ['中村', '对，明天是我朋友的生日，我做一个蛋糕送给她，你说好不好？', 'Duì, míngtiān shì wǒ péngyou de shēngrì, wǒ zuò yí ge dàngāo sònggěi tā, nǐ shuō hǎo bu hǎo?', 'Đúng rồi, ngày mai là sinh nhật của bạn tôi, tôi làm một chiếc bánh kem tặng cô ấy, bạn thấy được chứ?'],
        ['玛丽', '你自己做？', 'Nǐ zìjǐ zuò?', 'Bạn tự làm?'],
        ['中村', '对啊，自己做的比较特别。', 'Duì a, zìjǐ zuò de bǐjiào tèbié.', 'Đúng rồi, quà mình tự làm sẽ đặc biệt hơn.'],
      ],
      questions: [
        { q: '中村在忙什么？', vi: 'Nakamura đang bận gì?', options: ['在准备礼物', '在做作业', '在看电影'], answer: 0 },
        { q: '明天是谁的生日？', vi: 'Ngày mai là sinh nhật của ai?', options: ['中村的生日', '中村朋友的生日', '玛丽的生日'], answer: 1 },
        { q: 'Vì sao Nakamura tự làm bánh kem?', options: ['Vì quà tự làm thì đặc biệt hơn.', 'Vì bánh kem ở cửa hàng đắt quá.', 'Vì Mary nhờ bạn ấy làm.'], answer: 0 },
      ],
    },
    {
      scene: 'Lý Quân hỏi Đại Vệ nên tặng quà sinh nhật gì cho một bạn nữ.',
      lines: [
        ['李军', '大卫，你说，送生日礼物，什么东西比较好？', 'Dàwèi, nǐ shuō, sòng shēngrì lǐwù, shénme dōngxi bǐjiào hǎo?', 'Đại Vệ, bạn nói xem, tặng quà sinh nhật, tặng thứ gì được nhỉ?'],
        ['大卫', '你打算送给谁？男的还是女的？', 'Nǐ dǎsuàn sònggěi shéi? Nán de háishi nǚ de?', 'Bạn định tặng ai? Nam hay là nữ?'],
        ['李军', '女的。', 'Nǚ de.', 'Nữ.'],
        ['大卫', '可送的很多啊，比如巧克力。', 'Kě sòng de hěn duō a, bǐrú qiǎokèlì.', 'Có thể tặng rất nhiều thứ mà, ví dụ như sô-cô-la.'],
        ['李军', '巧克力有点儿甜，她不喜欢甜的。', 'Qiǎokèlì yǒudiǎnr tián, tā bù xǐhuan tián de.', 'Sô-cô-la hơi ngọt, cô ấy không thích đồ ngọt.'],
        ['大卫', '衣服怎么样？', 'Yīfu zěnmeyàng?', 'Quần áo thì thế nào?'],
        ['李军', '她的衣服号码我不知道，也不知道她喜欢什么颜色。', 'Tā de yīfu hàomǎ wǒ bù zhīdào, yě bù zhīdào tā xǐhuan shénme yánsè.', 'Tôi không biết cỡ quần áo của cô ấy, cũng không biết cô ấy thích màu gì.'],
        ['大卫', '那么送一束花儿吧，每个女孩子都喜欢花儿。', 'Nàme sòng yí shù huār ba, měi ge nǚháizi dōu xǐhuan huār.', 'Thế thì tặng một bó hoa đi, cô gái nào cũng thích hoa.'],
        ['李军', '这个主意挺不错的。', 'Zhège zhǔyì tǐng búcuò de.', 'Ý kiến này rất hay.'],
      ],
      questions: [
        { q: '李军打算送礼物给男的还是女的？', vi: 'Lý Quân định tặng quà cho nam hay nữ?', options: ['男的', '女的'], answer: 1 },
        { q: 'Vì sao Lý Quân không tặng sô-cô-la?', options: ['Vì sô-cô-la hơi ngọt, cô ấy không thích đồ ngọt.', 'Vì sô-cô-la đắt quá.', 'Vì cô ấy không biết sô-cô-la.'], answer: 0 },
        { q: '大卫说送什么比较好？', vi: 'Đại Vệ nói tặng gì thì tốt?', options: ['一束花儿', '衣服', '巧克力'], answer: 0 },
      ],
    },
  ],
  // Từ mới trang 131–132 (bài này không có 专有名词).
  // 主意: cột nghĩa tiếng Việt của sách in “chú ý, ý kiến” (lỗi in, đúng là “chủ ý”); ở đây sửa thành “chủ ý, ý kiến”.
  vocab: [
    ['晚饭', 'wǎnfàn', 'n.', 'vãn phạn', 'bữa tối'],
    ['以后', 'yǐhòu', 'n.', 'dĩ hậu', 'sau, sau khi'],
    ['一直', 'yìzhí', 'adv.', 'nhất trực', 'luôn'],
    ['忙', 'máng', 'v./adj.', 'mang', 'bận, bận rộn'],
    ['准备', 'zhǔnbèi', 'v.', 'chuẩn bị', 'chuẩn bị'],
    ['礼物', 'lǐwù', 'n.', 'lễ vật', 'quà tặng'],
    ['生日', 'shēngrì', 'n.', 'sinh nhật', 'sinh nhật'],
    ['蛋糕', 'dàngāo', 'n.', 'đản cao', 'bánh ngọt'],
    ['送', 'sòng', 'v.', 'tống', 'tặng'],
    ['说', 'shuō', 'v.', 'thuyết', 'nói'],
    ['特别', 'tèbié', 'adj.', 'đặc biệt', 'đặc biệt'],
    ['男', 'nán', 'adj.', 'nam', 'con trai, nam'],
    ['还是', 'háishi', 'conj.', 'hoàn thị', 'hay là'],
    ['女', 'nǚ', 'adj.', 'nữ', 'con gái, nữ'],
    ['可', 'kě', 'aux.', 'khả', 'có thể'],
    ['比如', 'bǐrú', 'v.', 'tỉ như', 'ví dụ'],
    ['巧克力', 'qiǎokèlì', 'n.', 'xảo khắc lực', 'sô cô la'],
    ['甜', 'tián', 'adj.', 'điềm', 'ngọt'],
    ['号码', 'hàomǎ', 'n.', 'hiệu mã', 'cỡ, số'],
    ['那么', 'nàme', 'conj.', 'ná ma', 'thế thì'],
    ['束', 'shù', 'mw.', 'thúc', 'bó (lượng từ của hoa)'],
    ['花', 'huā', 'n.', 'hoa', 'bông hoa'],
    ['主意', 'zhǔyì', 'n.', 'chủ ý', 'chủ ý, ý kiến'],
  ],
  names: [],
  // Chú thích & tổng kết ngữ pháp theo đúng sách (trang 132–133). Các ví dụ ①②③ sách không dịch; nghĩa tiếng Việt do trang web soạn.
  notes: [
    {
      zh: '男的还是女的',
      title: 'Nam hay nữ',
      body: '“（是）……还是……” là câu hỏi lựa chọn.',
      ex: [
        ['你喜欢红的还是蓝的？', 'Nǐ xǐhuan hóng de háishi lán de?', 'Bạn thích cái màu đỏ hay cái màu xanh lam?'],
        ['你去还是我去？', 'Nǐ qù háishi wǒ qù?', 'Bạn đi hay tôi đi?'],
        ['你喝水还是喝咖啡？', 'Nǐ hē shuǐ háishi hē kāfēi?', 'Bạn uống nước hay uống cà phê?'],
      ],
      tip: 'Câu hỏi lựa chọn với “还是” đã là câu hỏi nên cuối câu không thêm “吗” (không nói 你去还是我去吗？).',
    },
    {
      zh: '可送的很多啊',
      title: 'Rất nhiều thứ có thể tặng mà',
      body: '“可 + Động từ” biểu thị đáng để làm gì đó.',
      ex: [
        ['电影很多，可是可看的不多。', 'Diànyǐng hěn duō, kěshì kě kàn de bù duō.', 'Phim thì nhiều, nhưng phim đáng xem thì không nhiều.'],
        ['星期天可去的地方很多。', 'Xīngqītiān kě qù de dìfang hěn duō.', 'Chủ nhật có rất nhiều nơi có thể đi.'],
        ['购物中心很大，可买的东西很多，可是，我没有钱。', 'Gòuwù zhōngxīn hěn dà, kě mǎi de dōngxi hěn duō, kěshì, wǒ méiyǒu qián.', 'Trung tâm thương mại rất lớn, có rất nhiều thứ có thể mua, nhưng tôi không có tiền.'],
      ],
      tip: '“可 + động từ + 的” dùng như một danh từ (giống cụm từ chữ “的” ở bài 14): 可送的 = những thứ có thể tặng, 可看的 = những cái đáng xem.',
    },
  ],
  grammar: [],
  // 单元语言点小结 · Tổng kết điểm ngữ pháp: [语言点, tên tiếng Việt, 例句, 课号]
  // Tên tiếng Việt lấy theo tiêu đề tiếng Việt của sách ở mục 语言点 các bài 11–14 (bài 13 in “我们” và “咱们”).
  summary: [
    ['怎么样', 'Như thế nào', '今天的天气怎么样？', 11],
    ['不 A 不 B', 'Không A không B', '北京的秋天不冷不热，很舒服，是最好的季节。', 11],
    ['形容词谓语', 'Vị ngữ tính từ', '听说北京的冬天很冷。', 11],
    ['S + 在 + VP（呢）', 'Đang', '你在干什么呢？/ 他们在唱歌呢。', 12],
    ['每……都……', 'Mỗi... đều...', '你每天都有很多作业吗？', 12],
    ['星期的表达法', 'Cách biểu đạt ngày trong tuần', '星期一 / 二 / 三 / 四 / 五 / 六 / 日（天）', 12],
    ['从……到……', 'Từ... đến...', '从早上八点到中午十二点，我有四节课。', 12],
    ['连动句', 'Câu liên động', '我去图书馆还书。', 13],
    ['先……，然后……', 'Đầu tiên... sau đó...', '我先去银行换钱，然后去商店买东西。', 13],
    ['“咱们”和“我们”', '“我们” và “咱们”', '咱们一起去吧！', 13],
    ['“A（adjective）不 A”和“V（verb）不 V”', '“A 不 A” và “V 不 V”', '那儿的东西贵不贵？/ 你去不去图书馆？', 13],
    ['挺 + adj.', 'rất + tính từ', '（那件白毛衣）挺好看的。', 14],
    ['定语（2）', 'Định ngữ (2)', '这是我昨天买的自行车。', 14],
    ['“的”字词组', 'Cụm từ chữ “的”', '白的容易脏。这件蓝的怎么样？', 14],
    ['有（一）点儿', 'hơi, chút', '这件蓝的颜色有点儿深，我喜欢浅颜色的。', 14],
  ],
  // 朗读 trang 134: sách xếp thành 5 hàng đối lập thanh mẫu, mỗi hàng 4 từ:
  // z—c · j—q · z—zh · c—ch · s—sh (giữ đúng thứ tự in trong sách). Nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['zǎocān', '早餐', 'bữa sáng'], ['zìcóng', '自从', 'từ khi, kể từ'], ['cúnzài', '存在', 'tồn tại'], ['cāozuò', '操作', 'thao tác, vận hành'],
      ['qíjì', '奇迹', 'kỳ tích'], ['qiújiù', '求救', 'cầu cứu'], ['qīngjìng', '清静', 'yên tĩnh, thanh tịnh'], ['jīngqí', '惊奇', 'kinh ngạc, ngạc nhiên'],
      ['zīyuán', '资源', 'tài nguyên'], ['zhīyuán', '支援', 'chi viện, hỗ trợ'], ['zìyuàn', '自愿', 'tự nguyện'], ['zhìyuàn', '志愿', 'chí nguyện, tình nguyện'],
      ['cūbù', '粗布', 'vải thô'], ['chūbù', '初步', 'bước đầu'], ['cūnzhuāng', '村庄', 'làng mạc, thôn xóm'], ['chūnzhuāng', '春装', 'quần áo mùa xuân'],
      ['jìnsì', '近似', 'gần giống, tương tự'], ['jìnshì', '近视', 'cận thị'], ['sīrén', '私人', 'tư nhân, cá nhân'], ['shīrén', '诗人', 'nhà thơ'],
    ],
  },
  // Bài này không có 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 134,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
      ],
    },
    {
      n: '二', zh: '量词填空', vi: 'Điền lượng từ vào chỗ trống', page: 134, sets: ['mw'],
      note: 'Sách không cho sẵn từ để chọn; các lượng từ trong ô chọn do trang web đưa ra (đều đã học ở các bài trước và bài này).',
    },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 134, sets: ['fill1', 'fill2'] },
    { n: '四', zh: '用指定的词语改写句子', vi: 'Dùng từ cho sẵn viết lại câu', page: 135, sets: ['rewrite'] },
    { n: '五', zh: '把下列句子改成疑问句', vi: 'Viết lại các câu sau thành câu nghi vấn', page: 135, sets: ['ask'] },
    {
      n: '六', zh: '用所给的词语完成句子', vi: 'Dùng từ cho sẵn hoàn thành câu', page: 135, sets: ['complete'],
      note: 'Sách để trống để người học tự viết. Ở đây mỗi câu có một cách hoàn thành gợi ý để chọn câu đúng ngữ pháp; bạn có thể tự đặt câu khác với từ cho sẵn.',
    },
    { n: '七', page: 136, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'mw',
      title: 'Điền lượng từ: 辆 · 件 · 束 · 个 · 瓶 · 节 · 块 · 本',
      type: 'fill',
      items: [
        { q: '一___自行车', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '辆', vi: 'một chiếc xe đạp', explain: '“辆” là lượng từ của xe cộ (bài 14).' },
        { q: '一___毛衣', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '件', vi: 'một chiếc áo len', explain: '“件” là lượng từ của áo (bài 14: 那件白毛衣).' },
        { q: '一___花儿', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '束', vi: 'một bó hoa', explain: '“束” là lượng từ của hoa (bài khóa: 送一束花儿吧).' },
        { q: '一___蛋糕', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '个', also: ['块'], vi: 'một cái bánh kem', explain: '一个蛋糕: một cái bánh (bài khóa: 我做一个蛋糕); 一块蛋糕: một miếng bánh.' },
        { q: '一___主意', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '个', vi: 'một ý kiến' },
        { q: '一___啤酒', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '瓶', vi: 'một chai bia' },
        { q: '一___课', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '节', vi: 'một tiết học', explain: '“节” là lượng từ của tiết học (bài 12: 我有四节课).' },
        { q: '一___钱', options: ['辆', '件', '束', '个', '瓶', '节', '块', '本'], answer: '块', vi: 'một đồng (tiền)' },
      ],
    },
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 就 · 从 · 在 · 最 · 挺 · 比较',
      type: 'fill',
      items: [
        { q: '送朋友的礼物，自己做的___特别。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '比较', also: ['最'], vi: 'Quà tặng bạn bè, tự mình làm thì đặc biệt hơn.', explain: 'Giống bài khóa: 自己做的比较特别. Mỗi từ chỉ dùng một lần thì “最” dành cho câu 3.' },
        { q: '今天早上八点，我___教室里上课呢。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '在', vi: 'Tám giờ sáng nay, tôi đang học trong lớp.', explain: '“在” vừa chỉ nơi chốn (在教室里) vừa cho biết hành động đang diễn ra; cuối câu có “呢”.' },
        { q: '刘老师的学生里，大卫的汉语___好。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '最', vi: 'Trong số học sinh của thầy Lưu, tiếng Trung của Đại Vệ giỏi nhất.', explain: 'Có phạm vi so sánh (刘老师的学生里) nên dùng “最”.' },
        { q: '银行在商店对面，一分钟___到。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '就', vi: 'Ngân hàng ở đối diện cửa hàng, một phút là tới.', explain: '“就” biểu thị khoảng thời gian cần dùng rất ngắn (chú thích bài 8: 十五分钟就到).' },
        { q: '___八点到十点，我一直在做作业。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '从', vi: 'Từ 8 giờ đến 10 giờ, tôi làm bài tập suốt.' },
        { q: '明天天气不太好，听说风___大的。', options: ['就', '从', '在', '最', '挺', '比较'], answer: '挺', vi: 'Ngày mai thời tiết không đẹp lắm, nghe nói gió khá to.', explain: '“挺 + tính từ + 的” (bài 14).' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 先 · 以后 · 然后 · 差不多 · 常常 · 所以',
      type: 'fill',
      items: [
        { q: '下课以后，我打算___回宿舍，然后去图书馆。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '先', vi: 'Sau khi tan học, tôi định về ký túc xá trước, sau đó đi thư viện.', explain: '“先……，然后……” chỉ thứ tự trước sau của hai hành động (bài 13).' },
        { q: '新的自行车有点儿贵，___我要买旧的。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '所以', vi: 'Xe đạp mới hơi đắt, cho nên tôi muốn mua xe cũ.' },
        { q: '中村___去图书馆看书。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '常常', vi: 'Nakamura thường đến thư viện đọc sách.' },
        { q: '大卫___每个周末都去酒吧。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '差不多', vi: 'Hầu như cuối tuần nào Đại Vệ cũng đi quán bar.' },
        { q: '星期天，我先去银行，___去购物中心。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '然后', vi: 'Chủ nhật, tôi đi ngân hàng trước, sau đó đi trung tâm thương mại.' },
        { q: '上午八点___，我不在宿舍。', options: ['先', '以后', '然后', '差不多', '常常', '所以'], answer: '以后', vi: 'Sau 8 giờ sáng, tôi không ở ký túc xá.', explain: '“以后” đứng sau từ chỉ thời gian: 八点以后 (sau 8 giờ), 晚饭以后 (sau bữa tối).' },
      ],
    },
    {
      id: 'rewrite',
      title: 'Dùng từ cho sẵn viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 明天是大卫的生日，你去吗？（V 不 V）', prefix: '明天是大卫的生日，', tiles: ['你', '去', '不', '去'], answers: ['你去不去'], end: '？', vi: 'Ngày mai là sinh nhật Đại Vệ, bạn có đi không?', explain: '“V 不 V” tương đương “V 吗” nên cuối câu không dùng “吗” nữa.' },
        { prompt: '2. 我们每天都有课。（从……到……）', tiles: ['我们', '从', '星期一', '到', '星期五', '都', '有', '课'], answers: ['我们从星期一到星期五都有课', '从星期一到星期五我们都有课'], end: '。', vi: 'Từ thứ hai đến thứ sáu chúng tôi đều có tiết học.', explain: '“每天” ở đây là các ngày đi học trong tuần; giống ví dụ ② bài 12: 他们从星期一到星期五都有课. Nếu học cả tuần thì nói 从星期一到星期天 (星期日).' },
        { prompt: '3. 玛丽有自行车，大卫和中村也有自行车。（每……都……）', tiles: ['玛丽、大卫和中村', '每个人', '都', '有', '自行车'], answers: ['玛丽、大卫和中村每个人都有自行车'], end: '。', vi: 'Mary, Đại Vệ và Nakamura ai cũng có xe đạp.', explain: 'Giống ví dụ ② bài 12: 他们每个人都知道. Cũng có thể nói gọn: 他们每个人都有自行车.' },
        { prompt: '4. 中村的生日礼物比较特别。（挺……的）', tiles: ['中村的', '生日礼物', '挺', '特别', '的'], answers: ['中村的生日礼物挺特别的'], end: '。', vi: 'Quà sinh nhật của Nakamura khá đặc biệt.' },
        { prompt: '5. 我不喜欢红毛衣，我喜欢蓝毛衣。（“的”字词组）', tiles: ['我', '不', '喜欢', '红的', '我', '喜欢', '蓝的'], answers: ['我不喜欢红的，我喜欢蓝的', '我喜欢蓝的，我不喜欢红的'], end: '。', vi: 'Tôi không thích cái màu đỏ, tôi thích cái màu xanh lam.', explain: 'Cụm từ chữ “的” thay cho danh từ đã biết: 红的 = 红毛衣, 蓝的 = 蓝毛衣 (bài 14).' },
      ],
    },
    {
      id: 'ask',
      title: 'Đổi thành câu nghi vấn (hỏi phần gạch chân)',
      type: 'mcq',
      items: [
        { q: '1. 中村做的蛋糕【挺不错的】。', options: ['中村做的蛋糕怎么样？', '中村做的蛋糕怎么样吗？', '中村做的什么蛋糕？'], answer: 0, say: '中村做的蛋糕怎么样？', vi: 'Bánh kem Nakamura làm thế nào?', explain: 'Hỏi tình hình, nhận xét dùng “怎么样” ở cuối câu (bài 11). Câu đã có từ nghi vấn thì không thêm “吗”.' },
        { q: '2. 我【在准备生日礼物呢】。', options: ['你在干什么呢？', '你在干什么呢吗？', '你干什么在呢？'], answer: 0, say: '你在干什么呢？', vi: 'Bạn đang làm gì thế?', explain: 'Hỏi hành động đang diễn ra: 在 + 干什么 + 呢 (bài 12). Hỏi lại người nói nên “我” đổi thành “你”.' },
        { q: '3. 北京的秋天【不冷不热，是最好的季节】。', options: ['北京的秋天怎么样？', '北京的秋天怎么样吗？', '北京的秋天是哪儿？'], answer: 0, say: '北京的秋天怎么样？', vi: 'Mùa thu ở Bắc Kinh thế nào?' },
        { q: '4. 今天的作业【有点儿多】。', options: ['今天的作业多不多？', '今天的作业多不多吗？', '今天的作业有点儿多不多？'], answer: 0, say: '今天的作业多不多？', vi: 'Bài tập hôm nay có nhiều không?', explain: 'Câu hỏi chính phản “A 不 A” (bài 13) không dùng “吗”. Hỏi “今天的作业怎么样？” cũng được.' },
        { q: '5. 明天是【星期六】，没有课。', options: ['明天是星期几？', '明天是星期多少？', '明天是第几星期？'], answer: 0, say: '明天是星期几？', vi: 'Ngày mai là thứ mấy?', explain: 'Hỏi thứ trong tuần dùng “星期几”.' },
        { q: '6. 我下午【去商店买花儿】。', options: ['你下午干什么？', '你下午去哪儿干什么吗？', '你干什么下午？'], answer: 0, say: '你下午干什么？', vi: 'Buổi chiều bạn làm gì?', explain: 'Phần gạch chân là cả cụm liên động 去商店买花儿 (bài 13) nên hỏi bằng “干什么”. Từ chỉ thời gian (下午) đứng trước động từ.' },
      ],
    },
    {
      id: 'complete',
      title: 'Dùng từ cho sẵn hoàn thành câu',
      type: 'mcq',
      items: [
        { q: '1. 北京的秋天______。（最）', options: ['是最好的季节', '最是好的季节', '是好的最季节'], answer: 0, say: '北京的秋天是最好的季节。', vi: 'Mùa thu Bắc Kinh là mùa đẹp nhất.', explain: '“最” đứng ngay trước tính từ: 最好.' },
        { q: '2. 昨天晚上从八点到十点______。（一直）', options: ['我一直在做作业', '我在一直做作业', '一直我在做作业'], answer: 0, say: '昨天晚上从八点到十点，我一直在做作业。', vi: 'Tối qua từ 8 giờ đến 10 giờ, tôi làm bài tập suốt.', explain: '“一直” đứng trước “在 + động từ”, như bài khóa: 你一直在忙.' },
        { q: '3. 这个周末______。（打算）', options: ['我打算去购物中心买衣服', '我去购物中心买衣服打算', '打算我去购物中心买衣服'], answer: 0, say: '这个周末我打算去购物中心买衣服。', vi: 'Cuối tuần này tôi định đi trung tâm thương mại mua quần áo.', explain: 'Chủ ngữ + 打算 + việc định làm.' },
        { q: '4. 这个酒吧的咖啡______。（有点儿）', options: ['有点儿贵', '贵有点儿', '一点儿贵'], answer: 0, say: '这个酒吧的咖啡有点儿贵。', vi: 'Cà phê của quán bar này hơi đắt.', explain: '“有点儿” đặt trước tính từ, thường nói về điều không như ý (bài 14).' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'haishi',
      title: 'Sắp xếp thành câu: câu hỏi lựa chọn “还是” và “可 + động từ”',
      type: 'order',
      items: [
        { prompt: 'Bạn định tặng cho nam hay nữ?', tiles: ['你', '打算', '送给', '男的', '还是', '女的'], answers: ['你打算送给男的还是女的'], end: '？', vi: 'Bạn định tặng cho nam hay nữ?' },
        { prompt: 'Bạn đi hay tôi đi?', tiles: ['你', '去', '还是', '我', '去'], answers: ['你去还是我去'], end: '？', vi: 'Bạn đi hay tôi đi?' },
        { prompt: 'Bạn mua áo len trắng hay áo len xanh lam?', tiles: ['你', '买', '白毛衣', '还是', '蓝毛衣'], answers: ['你买白毛衣还是蓝毛衣'], end: '？', vi: 'Bạn mua áo len trắng hay áo len xanh lam?' },
        { prompt: 'Chủ nhật bạn đi thư viện hay đi trung tâm thương mại?', tiles: ['星期天', '你', '去图书馆', '还是', '去购物中心'], answers: ['星期天你去图书馆还是去购物中心', '你星期天去图书馆还是去购物中心'], end: '？', vi: 'Chủ nhật bạn đi thư viện hay đi trung tâm thương mại?' },
        { prompt: 'Có rất nhiều thứ có thể tặng.', tiles: ['可', '送', '的', '东西', '很多'], answers: ['可送的东西很多'], end: '。', vi: 'Có rất nhiều thứ có thể tặng.' },
        { prompt: 'Ở đây không có nhiều thứ đáng mua.', tiles: ['这儿', '可', '买', '的', '东西', '不多'], answers: ['这儿可买的东西不多'], end: '。', vi: 'Ở đây không có nhiều thứ đáng mua.' },
      ],
    },
    {
      id: 'review',
      title: 'Ôn tập ngữ pháp đơn nguyên 3 (bài 11–14)',
      type: 'mcq',
      items: [
        { q: '今天的天气______？', options: ['怎么样', '什么', '哪儿'], answer: 0, say: '今天的天气怎么样？', explain: '“怎么样” đặt cuối câu để hỏi tình hình (bài 11).' },
        { q: '北京的秋天______，很舒服。', options: ['不冷不热', '不冷不冷', '冷不热'], answer: 0, say: '北京的秋天不冷不热，很舒服。', explain: '不 A 不 B: A, B là hai tính từ trái nghĩa, biểu thị mức độ vừa phải (bài 11).' },
        { q: 'A：你在干什么呢？\nB：我______看书呢。', options: ['在', '是', '有'], answer: 0, say: '我在看书呢。', explain: 'S + 在 + VP（呢）: đang làm gì (bài 12).' },
        { q: '我们每天______有课。', options: ['都', '很', '在'], answer: 0, say: '我们每天都有课。', explain: '每……都……: không có ngoại lệ (bài 12).' },
        { q: '中村______晚上八点到十点一直在做作业。', options: ['从', '是', '到'], answer: 0, say: '中村从晚上八点到十点一直在做作业。', explain: '从……到……: biểu thị thời gian bắt đầu và kết thúc (bài 12).' },
        { q: '大卫______换钱。', options: ['去银行', '银行去', '在银行去'], answer: 0, say: '大卫去银行换钱。', explain: 'Câu liên động: S + VP₁ + VP₂, VP₂ là mục đích của VP₁ (bài 13).' },
        { q: '我______去银行换钱，然后去商店买东西。', options: ['先', '然后', '以后'], answer: 0, say: '我先去银行换钱，然后去商店买东西。', explain: '先……，然后……: thứ tự trước sau (bài 13).' },
        { q: 'A：玛丽，晚上______一起去看电影吧！\nB：好啊！', options: ['咱们', '你们', '他们'], answer: 0, say: '玛丽，晚上咱们一起去看电影吧！', explain: '“咱们” gồm cả người nói và người nghe (bài 13).' },
        { q: '你的自行车______？', options: ['新不新', '新不新吗', '不新新'], answer: 0, say: '你的自行车新不新？', explain: 'Câu hỏi chính phản “A 不 A” không dùng “吗” (bài 13).' },
        { q: '这件毛衣______，我喜欢。', options: ['挺好看的', '好看挺的', '挺的好看'], answer: 0, say: '这件毛衣挺好看的，我喜欢。', explain: '挺 + tính từ + 的 (bài 14).' },
        { q: '这是我昨天______自行车。', options: ['买的', '的买', '买'], answer: 0, say: '这是我昨天买的自行车。', explain: 'Định ngữ (2): cụm động từ làm định ngữ đặt trước danh từ, thêm “的” (bài 14).' },
        { q: '这个蛋糕______甜，我不喜欢。', options: ['有点儿', '一点儿', '挺的'], answer: 0, say: '这个蛋糕有点儿甜，我不喜欢。', explain: '“有点儿” + tính từ, thường dùng với điều không như ý (bài 14).' },
      ],
    },
  ],
  write: '忙蛋送男女衣服知道花',
}
