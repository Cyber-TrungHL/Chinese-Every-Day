// Bài 13 · 我去图书馆还书 · Tôi đi thư viện trả sách
export default {
  n: 13,
  goal: 'Nói mình đi đâu làm gì (câu liên động), kể việc theo thứ tự với “先……，然后……”, rủ người khác bằng “咱们”, hỏi bằng câu hỏi chính phản “A 不 A” / “V 不 V”.',
  // Bài khóa trang 116–117; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 243–244).
  dialogs: [
    {
      scene: 'Đại Vệ gặp Lý Quân ngoài đường, hai bạn hỏi nhau đi đâu.',
      lines: [
        ['大卫', '你好，李军。你去哪儿？', 'Nǐ hǎo, Lǐ Jūn. Nǐ qù nǎr?', 'Chào bạn, Lý Quân. Bạn đi đâu đấy?'],
        ['李军', '我去图书馆还书，你呢？', 'Wǒ qù túshūguǎn huán shū, nǐ ne?', 'Tôi đi thư viện trả sách, còn bạn?'],
        ['大卫', '我先去银行换钱，然后去商店买东西。', 'Wǒ xiān qù yínháng huàn qián, ránhòu qù shāngdiàn mǎi dōngxi.', 'Tôi đi ngân hàng đổi tiền, sau đó đi cửa hàng mua đồ.'],
        ['李军', '我也要去银行，咱们一起去吧！', 'Wǒ yě yào qù yínháng, zánmen yìqǐ qù ba!', 'Tôi cũng muốn đi ngân hàng, chúng ta cùng đi nhé!'],
        ['大卫', '你不去图书馆吗？', 'Nǐ bú qù túshūguǎn ma?', 'Bạn không đi thư viện nữa à?'],
        ['李军', '没关系，图书馆不关门。', 'Méi guānxi, túshūguǎn bù guān mén.', 'Không sao, thư viện không đóng cửa.'],
      ],
      questions: [
        { q: '李军去图书馆做什么？', vi: 'Lý Quân đến thư viện làm gì?', options: ['还书', '做作业', '上课'], answer: 0 },
        { q: '大卫先去哪儿，然后去哪儿？', vi: 'Đại Vệ đi đâu trước, sau đó đi đâu?', options: ['先去银行，然后去商店', '先去商店，然后去银行', '先去图书馆，然后去银行'], answer: 0 },
        { q: 'Vì sao Lý Quân không đi thư viện trước mà đi ngân hàng cùng Đại Vệ?', options: ['Vì thư viện không đóng cửa, lúc khác đi trả sách cũng được.', 'Vì Lý Quân không có sách để trả.', 'Vì ngân hàng sắp đóng cửa.'], answer: 0 },
      ],
    },
    {
      scene: 'Mary và Nakamura vừa ăn cơm vừa bàn chuyện ngày chủ nhật.',
      lines: [
        ['玛丽', '中村，明天是星期天，你打算干什么？', 'Zhōngcūn, míngtiān shì xīngqītiān, nǐ dǎsuàn gàn shénme?', 'Nakamura, ngày mai là chủ nhật, bạn định làm gì?'],
        ['中村', '我打算去商店买东西。', 'Wǒ dǎsuàn qù shāngdiàn mǎi dōngxi.', 'Tôi định đi cửa hàng mua đồ.'],
        ['玛丽', '是学校的商店吗？', 'Shì xuéxiào de shāngdiàn ma?', 'Là cửa hàng của trường học phải không?'],
        ['中村', '不，是购物中心。', 'Bù, shì gòuwù zhōngxīn.', 'Không, là trung tâm thương mại.'],
        ['玛丽', '那儿的东西贵不贵？', 'Nàr de dōngxi guì bu guì?', 'Đồ ở đó đắt không?'],
        ['中村', '还可以。那儿的东西非常多，质量也不错。', 'Hái kěyǐ. Nàr de dōngxi fēicháng duō, zhìliàng yě búcuò.', 'Cũng được, đồ ở đó nhiều vô cùng, chất lượng cũng tốt.'],
        ['玛丽', '我正打算买衣服呢，明天和你一起去，好不好？', 'Wǒ zhèng dǎsuàn mǎi yīfu ne, míngtiān hé nǐ yìqǐ qù, hǎo bu hǎo?', 'Tôi đang định mua quần áo, ngày mai bạn cùng tôi đi nhé, được không?'],
        ['中村', '好啊！', 'Hǎo a!', 'Được chứ!'],
        ['玛丽', '咱们几点去？', 'Zánmen jǐ diǎn qù?', 'Chúng ta đi lúc mấy giờ?'],
        ['中村', '购物中心九点开门，咱们十点去吧。', 'Gòuwù zhōngxīn jiǔ diǎn kāi mén, zánmen shí diǎn qù ba.', 'Trung tâm thương mại 9 giờ mở cửa, 10 giờ chúng ta đi nhé.'],
      ],
      questions: [
        { q: '中村明天打算干什么？', vi: 'Ngày mai Nakamura định làm gì?', options: ['去学校的商店买东西', '去购物中心买东西', '去银行换钱'], answer: 1 },
        { q: '购物中心的东西怎么样？', vi: 'Đồ ở trung tâm thương mại thế nào?', options: ['非常贵，质量不太好', '非常多，质量也不错', '不太多，质量还可以'], answer: 1 },
        { q: '玛丽和中村几点去购物中心？', vi: 'Mary và Nakamura mấy giờ đi trung tâm thương mại?', options: ['九点', '十点', '十一点'], answer: 1, explain: 'Trung tâm thương mại 9 giờ mở cửa, hai bạn hẹn 10 giờ đi.' },
      ],
    },
  ],
  // Từ mới trang 117–118 (bài này không có 专有名词). Từ con in dưới một từ (关, 购物, 中心, 开) giữ đúng thứ tự sách.
  vocab: [
    ['还', 'huán', 'v.', 'hoàn', 'trả, trả lại'],
    ['先', 'xiān', 'adv.', 'tiên', 'đầu tiên, trước tiên'],
    ['银行', 'yínháng', 'n.', 'ngân hàng', 'ngân hàng'],
    ['换', 'huàn', 'v.', 'hoán', 'thay, đổi'],
    ['然后', 'ránhòu', 'conj.', 'nhiên hậu', 'sau đó'],
    ['商店', 'shāngdiàn', 'n.', 'thương điếm', 'cửa hàng'],
    ['东西', 'dōngxi', 'n.', 'đông tây', 'đồ vật, đồ, thứ'],
    ['咱们', 'zánmen', 'pron.', 'tha môn', 'chúng ta, chúng mình'],
    ['一起', 'yìqǐ', 'adv.', 'nhất khởi', 'cùng, cùng nhau'],
    ['关门', 'guān mén', '', 'quan môn', 'đóng cửa'],
    ['关', 'guān', 'v.', 'quan', 'đóng'],
    ['星期天', 'xīngqītiān', 'n.', 'tinh kỳ thiên', 'chủ nhật'],
    ['打算', 'dǎsuàn', 'v.', 'đả toán', 'dự định'],
    ['购物中心', 'gòuwù zhōngxīn', '', 'cấu vật trung tâm', 'trung tâm thương mại'],
    ['购物', 'gòu wù', '', 'cấu vật', 'mua sắm'],
    ['中心', 'zhōngxīn', 'n.', 'trung tâm', 'trung tâm'],
    ['贵', 'guì', 'adj.', 'quý', 'đắt, quý'],
    ['还可以', 'hái kěyǐ', '', 'hoàn khả dĩ', 'bình thường, tạm được'],
    ['非常', 'fēicháng', 'adv.', 'phi thường', 'rất, vô cùng, cực kỳ'],
    ['质量', 'zhìliàng', 'n.', 'chất lượng', 'chất lượng'],
    ['不错', 'búcuò', 'adj.', 'bất thác', 'tốt, không tồi'],
    ['正', 'zhèng', 'adv.', 'chính', 'đúng lúc'],
    ['衣服', 'yīfu', 'n.', 'y phục', 'quần áo'],
    ['开门', 'kāi mén', '', 'khai môn', 'mở cửa'],
    ['开', 'kāi', 'v.', 'khai', 'mở'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 118–120). tip = ghi chú thêm, không có trong sách.
  // Nghĩa tiếng Việt của các ví dụ: sách không dịch, do trang web soạn.
  notes: [
    {
      zh: '还可以',
      // Sách in in đậm “cũng được” sau “还可以”.
      title: 'Cũng được',
      body: 'Ý nói không tốt lắm, cũng không tệ lắm, thường dùng để trả lời câu hỏi “怎么样”.',
      ex: [
        { ab: [['A', '这本汉语书怎么样？', 'Zhè běn Hànyǔ shū zěnmeyàng?', 'Quyển sách tiếng Trung này thế nào?'], ['B', '还可以。', 'Hái kěyǐ.', 'Cũng được.']] },
        { ab: [['A', '今天的天气怎么样？', 'Jīntiān de tiānqì zěnmeyàng?', 'Thời tiết hôm nay thế nào?'], ['B', '还可以。', 'Hái kěyǐ.', 'Cũng được.']] },
      ],
    },
  ],
  grammar: [
    {
      zh: '连动句',
      title: 'Câu liên động',
      key: [['我去图书馆还书。', 'Wǒ qù túshūguǎn huán shū.', 'Tôi đi thư viện trả sách.']],
      pattern: 'S + VP₁ + VP₂',
      note: 'Câu liên động có dạng “S + VP₁ + VP₂”, trong đó VP₂ có thể là mục đích của VP₁.',
      ex: [
        ['我去商店买东西。', 'Wǒ qù shāngdiàn mǎi dōngxi.', 'Tôi đi cửa hàng mua đồ.'],
        ['大卫去银行换钱。', 'Dàwèi qù yínháng huàn qián.', 'Đại Vệ đi ngân hàng đổi tiền.'],
        ['玛丽去图书馆做作业。', 'Mǎlì qù túshūguǎn zuò zuòyè.', 'Mary đến thư viện làm bài tập.'],
        ['学生们去教学楼上课。', 'Xuéshengmen qù jiàoxuélóu shàng kè.', 'Các học sinh đến tòa nhà giảng đường lên lớp.'],
      ],
      tip: 'Phủ định đặt “不” trước động từ thứ nhất: 我不去图书馆还书。 Muốn hỏi người khác đi đâu làm gì thì dùng “干什么”: 你去图书馆干什么？',
    },
    {
      zh: '先……，然后……',
      title: 'Đầu tiên... sau đó...',
      key: [['我先去银行换钱，然后去商店买东西。', 'Wǒ xiān qù yínháng huàn qián, ránhòu qù shāngdiàn mǎi dōngxi.', 'Tôi đi ngân hàng đổi tiền trước, sau đó đi cửa hàng mua đồ.']],
      note: 'Biểu thị thứ tự trước sau về thời gian của động tác.',
      ex: [
        ['明天我先去银行，然后去上课。', 'Míngtiān wǒ xiān qù yínháng, ránhòu qù shàng kè.', 'Ngày mai tôi đi ngân hàng trước, sau đó đi học.'],
        ['李军先去电影院，然后回宿舍。', 'Lǐ Jūn xiān qù diànyǐngyuàn, ránhòu huí sùshè.', 'Lý Quân đến rạp chiếu phim trước, sau đó về ký túc xá.'],
        ['刘老师先去图书馆还书，然后去教室上课。', 'Liú lǎoshī xiān qù túshūguǎn huán shū, ránhòu qù jiàoshì shàng kè.', 'Thầy Lưu đến thư viện trả sách trước, sau đó đến phòng học lên lớp.'],
        ['安娜先去商店买衣服，然后去书店买词典。', 'Ānnà xiān qù shāngdiàn mǎi yīfu, ránhòu qù shūdiàn mǎi cídiǎn.', 'Anna đi cửa hàng mua quần áo trước, sau đó đến hiệu sách mua từ điển.'],
      ],
      tip: '“先” là phó từ, đứng sau chủ ngữ và trước động từ (我先去…, không nói 先我去…); tiếng Việt thường nói “trước” ở cuối: “đi ngân hàng trước”.',
    },
    {
      zh: '“咱们”和“我们”',
      // Tiêu đề tiếng Việt in trong sách đảo thứ tự: “我们” và “咱们”.
      title: '“我们” và “咱们”',
      key: [['咱们一起去吧！', 'Zánmen yìqǐ qù ba!', 'Chúng ta cùng đi nhé!']],
      note: '“咱们” thường bao gồm cả người nói và người nghe, như ví dụ ① ②, “我们” có thể bao gồm cả người nói và người nghe như ví dụ ③, cũng có thể không bao gồm người nghe, như ví dụ ④.',
      ex: [
        ['玛丽，晚上咱们去看电影吧。', 'Mǎlì, wǎnshang zánmen qù kàn diànyǐng ba.', 'Mary, buổi tối chúng ta đi xem phim nhé.'],
        ['明天是星期天，咱们去酒吧喝啤酒，好吗？', 'Míngtiān shì xīngqītiān, zánmen qù jiǔbā hē píjiǔ, hǎo ma?', 'Ngày mai là chủ nhật, chúng ta đi quán bar uống bia, được không?'],
        ['中村，下午我们一起去图书馆，好吗？', 'Zhōngcūn, xiàwǔ wǒmen yìqǐ qù túshūguǎn, hǎo ma?', 'Nakamura, buổi chiều chúng ta cùng đi thư viện, được không?'],
        ['你去学校的商店，我们去购物中心，好不好？', 'Nǐ qù xuéxiào de shāngdiàn, wǒmen qù gòuwù zhōngxīn, hǎo bu hǎo?', 'Bạn đi cửa hàng của trường, chúng tôi đi trung tâm thương mại, được không?'],
      ],
      tip: '“咱们” luôn dịch là “chúng ta”. “我们” dịch là “chúng ta” khi gồm người nghe, là “chúng tôi” khi không gồm người nghe (ví dụ ④).',
    },
    {
      // Sách in: “A（adjective）不 A”和“V（verb）不 V”; ở đây ghi theo mục lục.
      zh: '“A 不 A”和“V 不 V”',
      title: '“A 不 A” và “V 不 V”',
      key: [['那儿的东西贵不贵？', 'Nàr de dōngxi guì bu guì?', 'Đồ ở đó đắt không?']],
      note: '“A 不 A”, “V 不 V” là câu hỏi chính phản, ý nghĩa tương đương với “A 吗” hoặc “V 吗”.',
      // Sách đánh số ví dụ ①②③ rồi ⑤⑥ (không có ④); trang web đánh số liền ①–⑤.
      parts: [
        {
          zh: '“A 不 A”“V 不 V”（=“A 吗”“V 吗”）',
          vi: 'Câu hỏi chính phản, nghĩa tương đương câu hỏi với “吗”',
          ex: [
            { ab: [['', '北京的冬天冷不冷？', 'Běijīng de dōngtiān lěng bu lěng?', 'Mùa đông ở Bắc Kinh có lạnh không?', '北京的冬天冷吗？']] },
            { ab: [['', '你买不买东西？', 'Nǐ mǎi bu mǎi dōngxi?', 'Bạn có mua đồ không?', '你买东西吗？']] },
            { ab: [['', '你是不是美国人？', 'Nǐ shì bu shì Měiguó rén?', 'Bạn có phải người Mỹ không?', '你是美国人吗？']] },
          ],
        },
        {
          zh: '正反问句的句尾不用“吗”',
          vi: 'Cuối câu hỏi chính phản không dùng “吗”. Ví dụ:',
          ex: [
            ['北京的冬天冷不冷吗？', 'Běijīng de dōngtiān lěng bu lěng ma?', '（×）Câu sai. Nói: 北京的冬天冷不冷？'],
            ['你是不是中国人吗？', 'Nǐ shì bu shì Zhōngguó rén ma?', '（×）Câu sai. Nói: 你是不是中国人？ hoặc 你是中国人吗？'],
          ],
        },
      ],
      tip: 'Không dùng phó từ chỉ mức độ (很, 比较, 非常, 不太…) trong câu hỏi chính phản: 北京的冬天比较冷 → 北京的冬天冷不冷？ Động từ có tân ngữ thường chỉ lặp động từ: 开不开门, 喝不喝咖啡. Chữ “不” ở giữa đọc nhẹ: guì bu guì, hǎo bu hǎo.',
    },
  ],
  sounds: {
    // Bảng trang 120: chỉ in các ô có âm tiết (san, shan, sen, shen, xin).
    table: { cols: ['s', 'x', 'sh'], rows: ['an', 'en', 'in'], cells: [['san', '', 'shan'], ['sen', '', 'shen'], ['', 'xin', '']] },
    words: [
      ['Hànyǔ', '汉语', 'tiếng Hán, tiếng Trung'], ['bànfǎ', '办法', 'cách, biện pháp'], ['Rìběn', '日本', 'Nhật Bản'], ['xiàwǔ', '下午', 'buổi chiều'],
      ['xiàoguǒ', '效果', 'hiệu quả'], ['xià xuě', '下雪', 'tuyết rơi'], ['lìshǐ', '历史', 'lịch sử'], ['diànyǐng', '电影', 'phim, điện ảnh'],
      ['shàng wǎng', '上网', 'lên mạng'], ['hèkǎ', '贺卡', 'thiệp chúc mừng'],
    ],
  },
  // 替换练习 trang 121
  subs: [
    { lines: ['A：你去哪儿？', 'B：我{0}。'], rows: [['去银行换钱'], ['去商店买东西'], ['去教室上课'], ['去图书馆还书'], ['去书店买词典']] },
    { lines: ['A：明天是星期六，你打算干什么？', 'B：我打算{0}。'], rows: [['去购物中心买衣服'], ['去清华大学玩儿'], ['去酒吧喝啤酒'], ['去电影院看电影'], ['在房间里做作业']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 120,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __ai__an　__ang__u　__ian__ia　__en__in　__iu__an', '2. s__c__　sh__x__　sh__j__　ch__ch__　zh__sh__m__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 121, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 121, sets: ['fill'] },
    { n: '四', zh: '把下列句子改成“A 不 A”或“V 不 V”问句', vi: 'Dùng mẫu câu “A 不 A” hoặc “V 不 V” viết lại các câu sau', page: 122, sets: ['abq'], note: 'Phần gạch chân trong sách được đánh dấu bằng 【】.' },
    { n: '五', zh: '用“我们”“你们”或“咱们”填空', vi: 'Dùng “我们”, “你们”, “咱们” điền vào chỗ trống', page: 122, sets: ['pron'] },
    { n: '六', page: 122, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 换 · 还 · 打算 · 贵 · 关门 · 开门',
      type: 'fill',
      items: [
        { q: '学校的商店上午八点___。', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '开门', vi: 'Cửa hàng của trường 8 giờ sáng mở cửa.' },
        { q: '我下午去银行___钱。', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '换', vi: 'Buổi chiều tôi đi ngân hàng đổi tiền.' },
        { q: '你知道酒吧晚上几点___吗？', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '关门', also: ['开门'], vi: 'Bạn có biết quán bar buổi tối mấy giờ đóng cửa không?', explain: 'Mỗi từ trong khung dùng một lần; “开门” đã dùng ở câu 1 nên ở đây là “关门”. Nói “几点开门” cũng đúng nghĩa.' },
        { q: '今天晚上你___干什么？', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '打算', vi: 'Tối nay bạn định làm gì?' },
        { q: '一瓶啤酒三块钱，不___。', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '贵', vi: 'Một chai bia ba đồng, không đắt.' },
        { q: '我去图书馆___书。', options: ['换', '还', '打算', '贵', '关门', '开门'], answer: '还', vi: 'Tôi đi thư viện trả sách.', explain: '“还书” (huán shū): trả sách. Ở đây “还” đọc là huán, khác với “还” (hái) trong “还有”, “还可以”.' },
      ],
    },
    {
      id: 'abq',
      title: 'Đổi thành câu hỏi “A 不 A” / “V 不 V” (phần 【】 là phần gạch chân)',
      type: 'order',
      items: [
        { prompt: '玛丽晚上【去酒吧】。', tiles: ['玛丽', '晚上', '去', '不', '去', '酒吧'], answers: ['玛丽晚上去不去酒吧', '晚上玛丽去不去酒吧'], end: '？', vi: 'Buổi tối Mary có đi quán bar không?' },
        { prompt: '中村【不喝咖啡】。', tiles: ['中村', '喝', '不', '喝', '咖啡'], answers: ['中村喝不喝咖啡'], end: '？', vi: 'Nakamura có uống cà phê không?', explain: 'Câu phủ định cũng đổi được: bỏ “不” ở đầu, dùng V 不 V → 喝不喝.' },
        { prompt: '北京的冬天【比较冷】。', tiles: ['北京的', '冬天', '冷', '不', '冷'], answers: ['北京的冬天冷不冷'], end: '？', vi: 'Mùa đông ở Bắc Kinh có lạnh không?', explain: 'Bỏ phó từ chỉ mức độ “比较”: không nói “比较冷不冷”.' },
        { prompt: '购物中心的东西【不太贵】。', tiles: ['购物中心的', '东西', '贵', '不', '贵'], answers: ['购物中心的东西贵不贵'], end: '？', vi: 'Đồ ở trung tâm thương mại có đắt không?', explain: 'Bỏ “不太”, dùng A 不 A: 贵不贵.' },
        { prompt: '学校的书店晚上【不开门】。', tiles: ['学校的', '书店', '晚上', '开', '不', '开门'], answers: ['学校的书店晚上开不开门', '晚上学校的书店开不开门'], end: '？', vi: 'Buổi tối hiệu sách của trường có mở cửa không?', explain: '“开门” là động từ + tân ngữ nên chỉ lặp động từ “开”: 开不开门.' },
      ],
    },
    {
      id: 'pron',
      title: 'Điền “我们”, “你们” hoặc “咱们”',
      type: 'fill',
      items: [
        { group: '1', q: 'A：今天天气很好，___去玩儿吧。\nB：好啊。', options: ['我们', '你们', '咱们'], answer: '咱们', also: ['我们'], vi: 'Hôm nay trời rất đẹp, chúng ta đi chơi đi. — Được thôi.', explain: 'A rủ cả người nghe nên dùng “咱们”; “我们” cũng có thể gồm người nghe nên cũng được.' },
        { group: '2', q: 'A：玛丽，明天没有课，___晚上去酒吧，好吗？', options: ['我们', '你们', '咱们'], answer: '咱们', also: ['我们'], vi: 'Mary, ngày mai không có tiết học, buổi tối chúng ta đi quán bar nhé, được không?', explain: 'A rủ cả Mary đi nên dùng “咱们” (hoặc “我们”).' },
        { group: '2', q: 'A：玛丽，明天没有课，咱们晚上去酒吧，好吗？\nB：对不起，我有作业，___去吧。', options: ['我们', '你们', '咱们'], answer: '你们', vi: 'Xin lỗi, tôi có bài tập, các bạn đi đi.', explain: 'Mary không đi, chỉ người nghe đi nên dùng “你们”.' },
        { group: '3', q: 'A：大卫，明天___打算去看电影，你去吗？\nB：当然去。', options: ['我们', '你们', '咱们'], answer: '我们', vi: 'Đại Vệ, ngày mai chúng tôi định đi xem phim, bạn có đi không? — Tất nhiên là đi.', explain: 'A còn hỏi “你去吗？” nên Đại Vệ chưa nằm trong nhóm: dùng “我们” (không gồm người nghe), không dùng “咱们”.' },
        { group: '4', q: 'A：玛丽，你知道___学校有多少留学生吗？\nB：听说有两百多个。', options: ['我们', '你们', '咱们'], answer: '咱们', also: ['我们'], vi: 'Mary, bạn có biết trường chúng ta có bao nhiêu du học sinh không? — Nghe nói có hơn hai trăm.', explain: 'A và Mary học cùng trường nên nói “咱们学校” (hoặc “我们学校”). Nếu A hỏi về trường khác của Mary thì mới nói “你们学校”.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'liandong',
      title: 'Sắp xếp thành câu: câu liên động và “先……，然后……”',
      type: 'order',
      items: [
        { prompt: 'Tôi đi ngân hàng đổi tiền.', tiles: ['我', '去', '银行', '换', '钱'], answers: ['我去银行换钱'], end: '。', vi: 'Tôi đi ngân hàng đổi tiền.' },
        { prompt: 'Mary đến thư viện làm bài tập.', tiles: ['玛丽', '去', '图书馆', '做', '作业'], answers: ['玛丽去图书馆做作业'], end: '。', vi: 'Mary đến thư viện làm bài tập.' },
        { prompt: 'Chủ nhật tôi định đến Đại học Thanh Hoa chơi.', tiles: ['星期天', '我', '打算', '去', '清华大学', '玩儿'], answers: ['星期天我打算去清华大学玩儿', '我星期天打算去清华大学玩儿'], end: '。', vi: 'Chủ nhật tôi định đến Đại học Thanh Hoa chơi.' },
        { prompt: 'Đại Vệ đi ngân hàng đổi tiền trước, sau đó đi cửa hàng mua đồ.', tiles: ['大卫', '先', '去银行', '换钱', '然后', '去商店', '买东西'], answers: ['大卫先去银行换钱，然后去商店买东西'], end: '。', vi: 'Đại Vệ đi ngân hàng đổi tiền trước, sau đó đi cửa hàng mua đồ.' },
        { prompt: 'Chúng ta đến thư viện trả sách trước, sau đó về ký túc xá nhé!', tiles: ['咱们', '先', '去图书馆', '还书', '然后', '回宿舍', '吧'], answers: ['咱们先去图书馆还书，然后回宿舍吧'], end: '！', vi: 'Chúng ta đến thư viện trả sách trước, sau đó về ký túc xá nhé!' },
      ],
    },
    {
      id: 'zhengfan',
      title: 'Chọn câu đúng: câu hỏi chính phản, “还可以”, “咱们 / 我们”',
      type: 'mcq',
      items: [
        { q: 'Hỏi: “Quần áo ở đó có đắt không?”', options: ['那儿的衣服贵不贵？', '那儿的衣服贵不贵吗？', '那儿的衣服很贵不贵？'], answer: 0, say: '那儿的衣服贵不贵？', explain: 'Câu hỏi chính phản không thêm “吗” và không dùng “很” trước A 不 A.' },
        { q: 'Hỏi: “Bạn có phải là du học sinh không?”', options: ['你是不是留学生吗？', '你是不是留学生？', '你不是是留学生？'], answer: 1, say: '你是不是留学生？' },
        { q: 'Hỏi: “Chủ nhật bạn có đi ngân hàng không?”', options: ['星期天你去不去银行？', '星期天你去银行不吗？', '星期天你不去不银行？'], answer: 0, say: '星期天你去不去银行？' },
        { q: '这个购物中心的东西【非常多】。', sub: 'Đổi thành câu hỏi chính phản.', options: ['这个购物中心的东西多不多？', '这个购物中心的东西非常多不多？', '这个购物中心的东西多不多吗？'], answer: 0, say: '这个购物中心的东西多不多？', explain: 'Bỏ phó từ chỉ mức độ “非常”.' },
        { q: 'A：明天我们一起去，______？\nB：好啊！', options: ['好不好', '好不好吗', '好吗不好'], answer: 0, say: '明天我们一起去，好不好？' },
        { q: 'A：那儿的东西怎么样？\nB：______。不太贵，质量也不错。', options: ['还可以', '可以不可以', '还可以吗'], answer: 0, say: '还可以。不太贵，质量也不错。', explain: '“还可以”: không tốt lắm cũng không tệ lắm, thường dùng để trả lời câu hỏi “怎么样”.' },
        { q: 'Lý Quân rủ Đại Vệ: 我也要去银行，______一起去吧！', options: ['咱们', '你们', '他们'], answer: 0, say: '我也要去银行，咱们一起去吧！', explain: 'Rủ người nghe cùng làm gì thì dùng “咱们” (gồm cả người nói và người nghe).' },
        { q: 'A nói với B (B không đi cùng): 你去学校的商店，______去购物中心。', options: ['我们', '咱们', '你们'], answer: 0, say: '你去学校的商店，我们去购物中心。', explain: '“我们” ở đây không gồm người nghe nên không dùng “咱们”.' },
      ],
    },
  ],
  write: '我先买们关门星期贵开',
}
