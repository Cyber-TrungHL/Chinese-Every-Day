// Bài 14 · 我喜欢浅颜色的 · Tôi thích cái màu nhạt
export default {
  n: 14,
  goal: 'Nói về màu sắc, khen – chê đồ vật (đẹp, mới – cũ, đắt – rẻ) bằng “挺 + tính từ” và “有（一）点儿 + tính từ”; dùng định ngữ có động từ (我昨天买的自行车) và cụm từ chữ “的” (白的, 我的).',
  // Bài khóa trang 123–124; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 244).
  // Phiên âm câu 3 bài khóa 1 sách in nhầm “lǎn de”; ở đây sửa thành “lán de” (蓝 lán).
  dialogs: [
    {
      scene: 'Mary và Nakamura đi mua áo len, bàn nhau chọn màu.',
      lines: [
        ['玛丽', '中村，你看，那件白毛衣怎么样？', 'Zhōngcūn, nǐ kàn, nà jiàn bái máoyī zěnmeyàng?', 'Nakamura, bạn xem, chiếc áo len trắng kia thế nào?'],
        ['中村', '挺好看的。不过，白的容易脏。这件蓝的怎么样？', 'Tǐng hǎokàn de. Búguò, bái de róngyì zāng. Zhè jiàn lán de zěnmeyàng?', 'Khá đẹp đấy. Nhưng mà màu trắng dễ bị bẩn. Chiếc màu xanh lam này thế nào?'],
        ['玛丽', '这件蓝的颜色有点儿深，我喜欢浅颜色的。', 'Zhè jiàn lán de yánsè yǒudiǎnr shēn, wǒ xǐhuan qiǎn yánsè de.', 'Chiếc màu xanh lam này màu hơi đậm, tôi thích màu nhạt.'],
        ['中村', '那件黄的呢？', 'Nà jiàn huáng de ne?', 'Chiếc màu vàng kia thì sao?'],
        ['玛丽', '不错，挺漂亮的，就买它吧。', 'Búcuò, tǐng piàoliang de, jiù mǎi tā ba.', 'Được đấy, rất đẹp, mua cái đó đi.'],
      ],
      questions: [
        { q: '玛丽喜欢什么颜色的毛衣？', vi: 'Mary thích áo len màu gì?', options: ['深颜色的', '浅颜色的', '黑的'], answer: 1 },
        { q: 'Nakamura thấy chiếc áo len trắng thế nào?', options: ['Khá đẹp, nhưng màu trắng dễ bị bẩn.', 'Không đẹp, lại dễ bị bẩn.', 'Rất đẹp, lại rẻ.'], answer: 0 },
        { q: '玛丽买哪件毛衣？', vi: 'Mary mua chiếc áo len nào?', options: ['白的', '蓝的', '黄的'], answer: 2 },
      ],
    },
    {
      scene: 'Đại Vệ khoe với Mary chiếc xe đạp vừa mua hôm qua.',
      // Câu 5: bản dịch cuối sách ghi “灰的” là “màu nâu”; ở đây sửa thành “màu xám” cho đúng với từ mới (灰 huī: màu xám, màu tro).
      lines: [
        ['大卫', '玛丽，看，这是我昨天买的自行车，怎么样？', 'Mǎlì, kàn, zhè shì wǒ zuótiān mǎi de zìxíngchē, zěnmeyàng?', 'Mary, nhìn này, đây là xe đạp tôi mua hôm qua, thế nào?'],
        ['玛丽', '挺漂亮的。不是新的吧？', 'Tǐng piàoliang de. Bú shì xīn de ba?', 'Đẹp đấy, không phải xe mới à?'],
        ['大卫', '对，我买的是一辆旧的，旧的比较便宜，也不容易丢。', 'Duì, wǒ mǎi de shì yí liàng jiù de, jiù de bǐjiào piányi, yě bù róngyì diū.', 'Đúng rồi, tôi mua một chiếc xe cũ, xe cũ thì rẻ, cũng không dễ bị mất.'],
        ['玛丽', '有别的颜色吗？', 'Yǒu bié de yánsè ma?', 'Có màu khác không?'],
        ['大卫', '有，有黑的、蓝的，还有灰的、黄的。你喜欢什么颜色的？', 'Yǒu, yǒu hēi de, lán de, hái yǒu huī de, huáng de. Nǐ xǐhuan shénme yánsè de?', 'Có, có màu đen, màu xanh dương, còn có màu xám, màu vàng. Bạn thích màu gì?'],
        ['玛丽', '我喜欢绿的。', 'Wǒ xǐhuan lǜ de.', 'Tôi thích màu xanh lá.'],
      ],
      questions: [
        { q: '大卫的自行车是新的吗？', vi: 'Xe đạp của Đại Vệ là xe mới à?', options: ['是新的', '不是，是旧的'], answer: 1 },
        { q: 'Vì sao Đại Vệ mua xe cũ?', options: ['Vì xe cũ tương đối rẻ, cũng không dễ bị mất.', 'Vì xe cũ đẹp hơn xe mới.', 'Vì cửa hàng không có xe mới.'], answer: 0 },
        { q: '玛丽喜欢什么颜色的？', vi: 'Mary thích màu gì?', options: ['黑的', '灰的', '绿的'], answer: 2 },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 124–125 (bài này không có 专有名词).
  // Hán Việt của 挺 sách in là “đỉnh”; giữ đúng như sách.
  vocab: [
    ['件', 'jiàn', 'mw.', 'kiện', 'cái, chiếc (lượng từ của áo)'],
    ['白', 'bái', 'adj.', 'bạch', 'màu trắng'],
    ['毛衣', 'máoyī', 'n.', 'mao y', 'áo len'],
    ['挺', 'tǐng', 'adv.', 'đỉnh', 'rất'],
    ['好看', 'hǎokàn', 'adj.', 'hảo khán', 'đẹp'],
    ['容易', 'róngyì', 'adj.', 'dung dị', 'dễ, dễ dàng'],
    ['脏', 'zāng', 'adj.', 'tang', 'bẩn'],
    ['蓝', 'lán', 'adj.', 'lam', 'màu xanh lam'],
    ['颜色', 'yánsè', 'n.', 'nhan sắc', 'màu sắc'],
    ['有点儿', 'yǒudiǎnr', 'adv.', 'hữu điểm nhi', 'hơi, chút'],
    ['深', 'shēn', 'adj.', 'thâm', 'thẫm, đậm'],
    ['浅', 'qiǎn', 'adj.', 'thiển', 'nhạt'],
    ['黄', 'huáng', 'adj.', 'hoàng', 'màu vàng'],
    ['漂亮', 'piàoliang', 'adj.', 'phiêu lượng', 'đẹp, xinh đẹp'],
    ['它', 'tā', 'pron.', 'tha', 'nó, vật ấy, điều đó'],
    ['昨天', 'zuótiān', 'n.', 'tạc thiên', 'hôm qua'],
    ['新', 'xīn', 'adj.', 'tân', 'mới'],
    ['辆', 'liàng', 'mw.', 'lượng', 'chiếc, cái (lượng từ của xe cộ)'],
    ['旧', 'jiù', 'adj.', 'cựu', 'cũ'],
    ['便宜', 'piányi', 'adj.', 'tiện nghi', 'rẻ'],
    ['丢', 'diū', 'v.', 'đu', 'mất, thất lạc'],
    ['别的', 'bié de', '', 'biệt đích', 'khác'],
    ['黑', 'hēi', 'adj.', 'hắc', 'màu đen'],
    ['灰', 'huī', 'adj.', 'khôi', 'màu xám, màu tro'],
    ['绿', 'lǜ', 'adj.', 'lục', 'màu xanh lá'],
  ],
  names: [],
  // Điểm ngữ pháp theo đúng sách (trang 125–127; bài này không có chú thích). tip = ghi chú thêm, không có trong sách.
  // Sách không dịch các ví dụ; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '挺 + adj.',
      title: 'rất + tính từ',
      key: [['（那件白毛衣）挺好看的。', '(Nà jiàn bái máoyī) tǐng hǎokàn de.', '(Chiếc áo len trắng kia) khá đẹp đấy.']],
      note: 'Biểu thị trình độ tương đối cao, tương đương với “很”, thường kết hợp với “的”.',
      ex: [
        ['你的毛衣挺漂亮的。', 'Nǐ de máoyī tǐng piàoliang de.', 'Áo len của bạn khá đẹp đấy.'],
        ['学校商店的东西挺贵的。', 'Xuéxiào shāngdiàn de dōngxi tǐng guì de.', 'Đồ ở cửa hàng của trường khá đắt.'],
        ['北京的冬天挺冷的。', 'Běijīng de dōngtiān tǐng lěng de.', 'Mùa đông ở Bắc Kinh khá lạnh.'],
        ['学生宿舍挺小的。', 'Xuésheng sùshè tǐng xiǎo de.', 'Ký túc xá sinh viên khá nhỏ.'],
      ],
      tip: '“挺” hay dùng trong khẩu ngữ, nghĩa gần với “很” (bài khóa dịch “挺好看的” là “khá đẹp đấy”). “的” ở cuối có thể lược đi (挺好看), nhưng nói “挺…的” tự nhiên hơn.',
    },
    {
      zh: '定语（2）',
      title: 'Định ngữ (2)',
      key: [['这是我昨天买的自行车。', 'Zhè shì wǒ zuótiān mǎi de zìxíngchē.', 'Đây là chiếc xe đạp tôi mua hôm qua.']],
      note: 'Trong tiếng Trung, khi động từ dùng để bổ nghĩa cho danh từ, nó phải đặt trước trung tâm ngữ.',
      ex: [
        ['你买的毛衣挺漂亮的。', 'Nǐ mǎi de máoyī tǐng piàoliang de.', 'Chiếc áo len bạn mua khá đẹp đấy.'],
        ['玛丽是我认识的新朋友。', 'Mǎlì shì wǒ rènshi de xīn péngyou.', 'Mary là người bạn mới mà tôi quen.'],
        ['这是我喜欢喝的咖啡。', 'Zhè shì wǒ xǐhuan hē de kāfēi.', 'Đây là loại cà phê tôi thích uống.'],
      ],
      tip: 'Ngược trật tự với tiếng Việt: phần bổ nghĩa có động từ + 的 đứng trước danh từ. 我昨天买的 + 自行车 = chiếc xe đạp (mà) tôi mua hôm qua.',
    },
    {
      zh: '“的”字词组',
      title: 'Cụm từ chữ “的”',
      key: [
        ['白的容易脏。', 'Bái de róngyì zāng.', 'Màu trắng dễ bị bẩn.'],
        ['这件蓝的怎么样？', 'Zhè jiàn lán de zěnmeyàng?', 'Chiếc màu xanh lam này thế nào?'],
      ],
      note: '“X + 的” có thể tạo thành cụm từ chữ “的”. X có thể là danh từ (ví dụ ①), đại từ (ví dụ ②), động từ (ví dụ ③), tính từ (ví dụ ④)... Chức năng của cụm từ chữ “的” tương đương với một danh từ.',
      ex: [
        ['这本词典是英文的。', 'Zhè běn cídiǎn shì Yīngwén de.', 'Quyển từ điển này là từ điển tiếng Anh.'],
        ['那辆自行车是我的。', 'Nà liàng zìxíngchē shì wǒ de.', 'Chiếc xe đạp kia là của tôi.'],
        ['她买的便宜，我买的贵。', 'Tā mǎi de piányi, wǒ mǎi de guì.', 'Cái cô ấy mua thì rẻ, cái tôi mua thì đắt.'],
        ['玛丽的毛衣是红的。', 'Mǎlì de máoyī shì hóng de.', 'Áo len của Mary màu đỏ.'],
      ],
      tip: 'Cụm chữ “的” thay cho một danh từ đã nhắc đến hoặc ai cũng hiểu: 白的 = 白的毛衣 (cái màu trắng), 我的 = 我的自行车 (cái của tôi), 我买的 = 我买的自行车 (cái tôi mua).',
    },
    {
      zh: '有（一）点儿',
      title: 'hơi, chút',
      key: [['这件蓝的颜色有点儿深，我喜欢浅颜色的。', 'Zhè jiàn lán de yánsè yǒudiǎnr shēn, wǒ xǐhuan qiǎn yánsè de.', 'Chiếc màu xanh lam này màu hơi đậm, tôi thích màu nhạt.']],
      note: '“有（一）点儿” đặt trước tính từ, biểu thị ý không nhiều, thường dùng với sự việc không mong muốn. Có thể lược bỏ “一”.',
      ex: [
        ['今天有点儿冷。', 'Jīntiān yǒudiǎnr lěng.', 'Hôm nay hơi lạnh.'],
        ['黑颜色的有点儿深。', 'Hēi yánsè de yǒudiǎnr shēn.', 'Cái màu đen hơi đậm.'],
        ['那儿的东西有（一）点儿贵。', 'Nàr de dōngxi yǒu (yì) diǎnr guì.', 'Đồ ở đó hơi đắt.'],
        ['他有（一）点儿不高兴。', 'Tā yǒu (yì) diǎnr bù gāoxìng.', 'Anh ấy hơi không vui.'],
      ],
      tip: '“有点儿 + tính từ” thường dùng để chê, nói điều không hài lòng (有点儿贵, 有点儿深); khi khen thì dùng 挺 / 很 (挺漂亮的). Trong bài khóa, Mary chê chiếc áo xanh “有点儿深”, rồi khen chiếc áo vàng “挺漂亮的”.',
    },
  ],
  // 朗读 · trang 127: bảng vận mẫu in / ing với b, p, d, t (sách để trống ô din, tin)
  sounds: {
    table: { cols: ['b', 'p', 'd', 't'], rows: ['in', 'ing'], cells: [['bin', 'pin', '', ''], ['bing', 'ping', 'ding', 'ting']] },
    words: [
      ['kàn bìng', '看病', 'khám bệnh'], ['zìxìn', '自信', 'tự tin'], ['dàndìng', '淡定', 'bình thản, điềm tĩnh'], ['mìnglìng', '命令', 'mệnh lệnh'],
      ['gòu wù', '购物', 'mua sắm'], ['zhìliàng', '质量', 'chất lượng'], ['shùnlì', '顺利', 'thuận lợi'], ['jùhuì', '聚会', 'tụ họp, họp mặt'],
      ['duànliàn', '锻炼', 'rèn luyện (thân thể)'], ['sùshè', '宿舍', 'ký túc xá'],
    ],
  },
  // 替换练习 trang 127–128: bài 1 các hàng của A và B đi theo cặp (hàng 1 của A với hàng 1 của B…).
  subs: [
    {
      lines: ['A：{0}怎么样？', 'B：挺{1}的，不过，{2}也很{3}。'],
      rows: [
        ['那件白毛衣', '好看', '这件蓝的', '漂亮'],
        ['今天的天气', '热', '明天', '热'],
        ['学校商店的东西', '便宜', '别的商店', '便宜'],
        ['这本词典', '不错', '那本词典', '好'],
      ],
    },
    {
      lines: ['{0}有点儿{1}，我喜欢{2}。'],
      rows: [['这件蓝的颜色', '深', '浅颜色的'], ['这本书', '旧', '新的'], ['新车', '贵', '便宜的'], ['茶', '热', '凉的']],
      note: 'Sách chú thích ngay trong bài: 茶 (chá): trà; 凉 (liáng): mát mẻ.',
    },
    {
      lines: ['这是我喜欢{0}的{1}，那是她喜欢{0}的{1}。'],
      rows: [['看', '书'], ['吃', '东西'], ['喝', '咖啡'], ['去', '商店']],
    },
    {
      lines: ['{0}的人是玛丽。'],
      rows: [['喜欢看书'], ['在买衣服'], ['昨天去酒吧'], ['在教室写作业']],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 127,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __i__ao　__ai__ui　__an__u　__u__ong　__ao__ian', '2. p__y__　J__J__　j__x__　__n__　b__x__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 127, kind: 'subs' },
    { n: '三', zh: '写出下列词语的反义词', vi: 'Viết ra từ trái nghĩa của các từ sau', page: 128, sets: ['antonym'] },
    { n: '四', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 128, sets: ['color', 'degree'] },
    {
      n: '五', zh: '说出你最喜欢的颜色，并描述一下儿你们国家国旗的颜色', vi: 'Hãy nói về màu sắc bạn yêu thích và miêu tả một chút về màu sắc của quốc kỳ của đất nước bạn.', page: 129, kind: 'speak',
      tip: 'Nói 2–3 câu về màu bạn thích nhất (我最喜欢… / 我喜欢…的 / …有点儿深), rồi tả màu quốc kỳ nước bạn (…的国旗是…的). Sau đó mở câu gợi ý để so.',
      note: 'Sách in bảng 9 màu kèm phiên âm và tiếng Anh: 黑 hēi (black), 白 bái (white), 灰 huī (grey) / 红 hóng (red), 黄 huáng (yellow), 蓝 lán (blue) / 橙 chéng (orange), 绿 lǜ (green), 紫 zǐ (purple). 国旗 (guóqí): quốc kỳ.',
      prompts: [
        ['黑', 'hēi', 'màu đen'],
        ['白', 'bái', 'màu trắng'],
        ['灰', 'huī', 'màu xám'],
        ['红', 'hóng', 'màu đỏ'],
        ['黄', 'huáng', 'màu vàng'],
        ['蓝', 'lán', 'màu xanh lam'],
        ['橙', 'chéng', 'màu cam'],
        ['绿', 'lǜ', 'màu xanh lá'],
        ['紫', 'zǐ', 'màu tím'],
      ],
      model: [
        ['我最喜欢绿颜色。', 'Wǒ zuì xǐhuan lǜ yánsè.', 'Tôi thích nhất màu xanh lá.'],
        ['我喜欢浅颜色的衣服，黑的、灰的有点儿深。', 'Wǒ xǐhuan qiǎn yánsè de yīfu, hēi de, huī de yǒudiǎnr shēn.', 'Tôi thích quần áo màu nhạt, màu đen, màu xám thì hơi đậm.'],
        ['越南的国旗是红的，中间有一颗黄的星星。', 'Yuènán de guóqí shì hóng de, zhōngjiān yǒu yì kē huáng de xīngxing.', 'Quốc kỳ Việt Nam màu đỏ, ở giữa có một ngôi sao màu vàng. (越南 Yuènán: Việt Nam; 中间 zhōngjiān: ở giữa; 颗 kē: lượng từ của ngôi sao; 星星 xīngxing: ngôi sao)'],
        ['中国的国旗也是红的，上边有五颗黄的星星。', 'Zhōngguó de guóqí yě shì hóng de, shàngbian yǒu wǔ kē huáng de xīngxing.', 'Quốc kỳ Trung Quốc cũng màu đỏ, phía trên có năm ngôi sao màu vàng.'],
        ['日本的国旗是白的，中间有一个红的圆。', 'Rìběn de guóqí shì bái de, zhōngjiān yǒu yí ge hóng de yuán.', 'Quốc kỳ Nhật Bản màu trắng, ở giữa có một hình tròn màu đỏ. (圆 yuán: hình tròn)'],
      ],
    },
    { n: '六', page: 129, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'antonym',
      title: 'Viết từ trái nghĩa',
      type: 'mcq',
      items: [
        { q: '1. 黑——___', options: ['白', '红', '绿'], answer: 0, say: '黑——白', vi: 'đen — trắng' },
        { q: '2. 深——___', options: ['浅', '黑', '蓝'], answer: 0, say: '深——浅', vi: 'đậm — nhạt' },
        { q: '3. 贵——___', options: ['便宜', '漂亮', '容易'], answer: 0, say: '贵——便宜', vi: 'đắt — rẻ' },
        { q: '4. 冷——___', options: ['热', '脏', '深'], answer: 0, say: '冷——热', vi: 'lạnh — nóng', explain: '冷 (lěng) và 热 (rè) đã học ở bài 11 (不冷不热).' },
        { q: '5. 新——___', options: ['旧', '小', '好'], answer: 0, say: '新——旧', vi: 'mới — cũ' },
        { q: '6. 开门——___', options: ['关门', '下课', '开始'], answer: 0, say: '开门——关门', vi: 'mở cửa — đóng cửa', explain: '开门 (kāi mén) và 关门 (guān mén) đều là từ mới của bài 13.' },
      ],
    },
    {
      id: 'color',
      title: 'Chọn từ điền vào chỗ trống: 新 · 旧 · 红 · 黄 · 蓝 · 绿 · 灰',
      type: 'mcq',
      items: [
        {
          q: '1. 我的毛衣是___的，不是___的。', options: ['黄 / 灰', '黄 / 黄', '新 / 新'], answer: 0, say: '我的毛衣是黄的，不是灰的。', vi: 'Áo len của tôi màu vàng, không phải màu xám.',
          explain: 'Câu này sách không có đáp án cố định: hai chỗ trống phải là hai từ khác nhau cùng loại (màu ↔ màu, 新 ↔ 旧), ví dụ 红 / 灰 hay 新 / 旧. Nếu mỗi từ trong khung chỉ dùng một lần thì câu 1 và câu 3 chia nhau một cặp màu và cặp 新 / 旧.',
        },
        { q: '2. 天（tiān, bầu trời）是___的，草（cǎo, cỏ）是……的，花儿（huār, hoa）是……的。', options: ['蓝', '绿', '旧'], answer: 0, say: '天是蓝的。', vi: 'Bầu trời màu xanh lam.' },
        { q: '2. 天是蓝的，草（cǎo, cỏ）是___的，花儿（huār, hoa）是……的。', options: ['绿', '蓝', '新'], answer: 0, say: '草是绿的。', vi: 'Cỏ màu xanh lá.' },
        { q: '2. 天是蓝的，草是绿的，花儿（huār, hoa）是___的。', options: ['红', '灰', '旧'], answer: 0, say: '天是蓝的，草是绿的，花儿是红的。', vi: 'Bầu trời màu xanh lam, cỏ màu xanh lá, hoa màu đỏ.', explain: 'Hoa có nhiều màu: 红的、黄的 đều được.' },
        {
          q: '3. 玛丽的自行车是___的，不是___的。', options: ['新 / 旧', '新 / 新', '旧 / 旧'], answer: 0, say: '玛丽的自行车是新的，不是旧的。', vi: 'Xe đạp của Mary là xe mới, không phải xe cũ.',
          explain: '“是 A 的，不是 B 的”: A và B phải khác nhau. Dùng một cặp màu (như 黄 / 灰) cũng được.',
        },
      ],
    },
    {
      id: 'degree',
      title: 'Chọn từ điền vào chỗ trống: 挺 · 很 · 比较 · 不太 · 有点儿',
      type: 'fill',
      items: [
        { q: '那件红毛衣___漂亮的。', options: ['挺', '很', '比较', '不太', '有点儿'], answer: '挺', vi: 'Chiếc áo len đỏ kia khá đẹp đấy.', explain: 'Cuối câu có “的”: “挺 + tính từ + 的”.' },
        { q: '这个房间___小，那个房间比较大。', options: ['挺', '很', '比较', '不太', '有点儿'], answer: '比较', also: ['有点儿', '很'], vi: 'Phòng này tương đối nhỏ, phòng kia tương đối lớn.', explain: '“比较” đi song song với vế sau (那个房间比较大). Nói “有点儿小” (hơi nhỏ, ý không hài lòng) hay “很小” cũng đúng.' },
        { q: '这个商店的东西___贵，我们去别的商店吧。', options: ['挺', '很', '比较', '不太', '有点儿'], answer: '有点儿', also: ['很', '比较'], vi: 'Đồ ở cửa hàng này hơi đắt, chúng ta đi cửa hàng khác đi.', explain: 'Đắt là điều không mong muốn nên hay dùng “有点儿”. Dùng “很 / 比较” cũng đúng.' },
        { q: '今天二十五度，___热，……舒服。', options: ['挺', '很', '比较', '不太', '有点儿'], answer: '不太', vi: 'Hôm nay 25 độ, không nóng lắm…', explain: '“不太 + tính từ”: không… lắm (bài 11).' },
        { q: '今天二十五度，不太热，___舒服。', options: ['挺', '很', '比较', '不太', '有点儿'], answer: '很', also: ['挺', '比较'], vi: 'Hôm nay 25 độ, không nóng lắm, rất dễ chịu.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'place',
      title: 'Đặt từ vào đúng vị trí (挺, 有点儿, 的, 辆, 还)',
      type: 'place',
      items: [
        { q: 'A那件B白毛衣C好看D的。', word: '挺', answer: 'C', vi: 'Chiếc áo len trắng kia khá đẹp.' },
        { q: '这件蓝的A颜色B深C，我喜欢D浅颜色的。', word: '有点儿', answer: 'B', vi: 'Chiếc màu xanh lam này màu hơi đậm, tôi thích màu nhạt.', explain: '“有点儿” đứng trước tính từ (深).' },
        { q: '他A不B高兴C。', word: '有点儿', answer: 'A', vi: 'Anh ấy hơi không vui.', explain: '“有点儿” đứng trước cả cụm “不高兴”.' },
        { q: '这是A我B昨天买C自行车D。', word: '的', answer: 'C', vi: 'Đây là chiếc xe đạp tôi mua hôm qua.', explain: 'Định ngữ có động từ (我昨天买) + 的 + danh từ.' },
        { q: '有A别B颜色C吗D？', word: '的', answer: 'B', vi: 'Có màu khác không?' },
        { q: '我买的A是B一C旧的D。', word: '辆', answer: 'C', vi: 'Cái tôi mua là một chiếc xe cũ.', explain: 'Số từ + lượng từ: 一辆 (旧的 = 旧的自行车).' },
        { q: 'A有B黑的、蓝的，C有D灰的、黄的。', word: '还', answer: 'C', vi: 'Có màu đen, màu xanh dương, còn có màu xám, màu vàng.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: định ngữ, cụm từ chữ “的”, 挺 · 有点儿',
      type: 'order',
      items: [
        { prompt: 'Đây là chiếc xe đạp tôi mua hôm qua.', tiles: ['这', '是', '我', '昨天', '买', '的', '自行车'], answers: ['这是我昨天买的自行车'], end: '。', vi: 'Đây là chiếc xe đạp tôi mua hôm qua.' },
        { prompt: 'Màu trắng dễ bị bẩn.', tiles: ['白', '的', '容易', '脏'], answers: ['白的容易脏'], end: '。', vi: 'Màu trắng dễ bị bẩn.' },
        { prompt: 'Bạn thích màu gì?', tiles: ['你', '喜欢', '什么', '颜色', '的'], answers: ['你喜欢什么颜色的'], end: '？', vi: 'Bạn thích màu gì?' },
        { prompt: 'Cái tôi mua là một chiếc cũ.', tiles: ['我', '买', '的', '是', '一辆', '旧的'], answers: ['我买的是一辆旧的'], end: '。', vi: 'Cái tôi mua là một chiếc xe cũ.' },
        { prompt: 'Mary là người bạn mới mà tôi quen.', tiles: ['玛丽', '是', '我', '认识', '的', '新', '朋友'], answers: ['玛丽是我认识的新朋友'], end: '。', vi: 'Mary là người bạn mới mà tôi quen.' },
        { prompt: 'Áo len của bạn khá đẹp đấy.', tiles: ['你的', '毛衣', '挺', '漂亮', '的'], answers: ['你的毛衣挺漂亮的'], end: '。', vi: 'Áo len của bạn khá đẹp đấy.' },
        { prompt: 'Hôm nay hơi lạnh.', tiles: ['今天', '有点儿', '冷'], answers: ['今天有点儿冷'], end: '。', vi: 'Hôm nay hơi lạnh.' },
      ],
    },
  ],
  write: '白喜欢就昨新别黑都没',
}
