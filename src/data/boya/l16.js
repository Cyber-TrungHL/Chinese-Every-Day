// Bài 16 · 周末你干什么 · Cuối tuần bạn làm gì?
export default {
  n: 16,
  goal: 'Kể và hỏi về các hoạt động cuối tuần; cảm thán với “太……了”, dùng động từ lặp lại (看看, 学习学习, 睡睡懒觉) cho giọng thoải mái, đặt trạng ngữ chỉ địa điểm “在 + nơi chốn” trước động từ, nói “cuối tuần trước / trước nữa” bằng 上个, 上上个, 再上个.',
  // Bài khóa trang 137–138; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 245).
  // Phiên âm giữ đúng như sách in, kể cả “xuéxí xuéxí” (động từ lặp lại) và “wánrwanr”.
  dialogs: [
    {
      scene: 'Đại Vệ hào hứng vì sắp đến cuối tuần, còn một bạn học thì thấy cuối tuần thật chán; hai bạn kể cho nhau nghe mình thường làm gì vào cuối tuần.',
      lines: [
        ['大卫', '明天又是周末，太高兴了！', 'Míngtiān yòu shì zhōumò, tài gāoxìng le!', 'Ngày mai lại là cuối tuần, vui quá!'],
        ['同学', '看起来，你很喜欢周末。', 'Kàn qǐlai, nǐ hěn xǐhuan zhōumò.', 'Xem ra, bạn rất thích cuối tuần.'],
        ['大卫', '当然喜欢啦！周末可以好好儿玩儿玩儿，你不喜欢吗？', 'Dāngrán xǐhuan la! Zhōumò kěyǐ hǎohāor wánrwanr, nǐ bù xǐhuan ma?', 'Đương nhiên là thích rồi! Cuối tuần có thể chơi thoải mái, bạn không thích à?'],
        ['同学', '我不喜欢。每个周末，我都觉得没意思。', 'Wǒ bù xǐhuan. Měi ge zhōumò, wǒ dōu juéde méi yìsi.', 'Tôi không thích. Mỗi khi cuối tuần, tôi đều cảm thấy tẻ nhạt.'],
        ['大卫', '你周末都干什么呢？', 'Nǐ zhōumò dōu gàn shénme ne?', 'Cuối tuần bạn thường làm gì?'],
        ['同学', '在宿舍里看看电视，上上网，洗洗衣服，做做作业，睡睡懒觉……', 'Zài sùshè li kànkan diànshì, shàngshang wǎng, xǐxi yīfu, zuòzuo zuòyè, shuìshui lǎnjiào……', 'Ở ký túc xá xem ti vi, lên mạng, giặt quần áo, làm bài tập, ngủ nướng...'],
        ['大卫', '你不跟朋友一起出去玩儿吗？', 'Nǐ bù gēn péngyou yìqǐ chūqu wánr ma?', 'Bạn không đi chơi với bạn bè à?'],
        ['同学', '有时候和朋友一起逛逛商店，有时候去图书馆学习学习。你周末都干什么呢？', 'Yǒu shíhou hé péngyou yìqǐ guàngguang shāngdiàn, yǒu shíhou qù túshūguǎn xuéxí xuéxí. Nǐ zhōumò dōu gàn shénme ne?', 'Có lúc cùng đi dạo cửa hàng với bạn, có lúc đi thư viện học. Cuối tuần bạn làm gì?'],
        ['大卫', '我每个周末都有不同的安排。上个周末到朋友家包饺子，上上个周末去跳舞，再上个周末去爬山……', 'Wǒ měi ge zhōumò dōu yǒu bù tóng de ānpái. Shàng ge zhōumò dào péngyou jiā bāo jiǎozi, shàng shàng ge zhōumò qù tiào wǔ, zài shàng ge zhōumò qù pá shān……', 'Mỗi cuối tuần tôi đều có những kế hoạch khác nhau. Cuối tuần trước đến nhà bạn làm sủi cảo, cuối tuần trước nữa đi nhảy múa, cuối tuần trước đó nữa thì đi leo núi...'],
        ['同学', '这个周末你干什么？', 'Zhège zhōumò nǐ gàn shénme?', 'Cuối tuần này bạn làm gì?'],
        // Sách dịch “听音乐会” (nghe hòa nhạc) gọn là “đi nghe nhạc”; giữ đúng bản dịch.
        ['大卫', '我去听音乐会。一起去，怎么样？', 'Wǒ qù tīng yīnyuèhuì. Yìqǐ qù, zěnmeyàng?', 'Tôi đi nghe nhạc. Cùng đi nhé, thế nào?'],
        ['同学', '好啊，太好了！', 'Hǎo a, tài hǎo le!', 'Được thôi, tốt quá!'],
      ],
      questions: [
        { q: '同学喜欢周末吗？', vi: 'Bạn học có thích cuối tuần không?', options: ['很喜欢周末', '不喜欢，觉得没意思', '当然喜欢啦'], answer: 1 },
        { q: '上个周末大卫干什么？', vi: 'Cuối tuần trước Đại Vệ đã làm gì?', options: ['到朋友家包饺子', '去跳舞', '去爬山'], answer: 0, explain: '上个周末 (cuối tuần trước): đến nhà bạn làm sủi cảo; 上上个周末 (cuối tuần trước nữa): đi nhảy múa; 再上个周末 (cuối tuần trước đó nữa): đi leo núi.' },
        { q: '这个周末大卫去干什么？', vi: 'Cuối tuần này Đại Vệ đi làm gì?', options: ['去图书馆学习', '去听音乐会', '去逛商店'], answer: 1, explain: 'Đại Vệ còn rủ bạn học cùng đi, và bạn ấy đồng ý: 好啊，太好了！' },
      ],
    },
  ],
  // Từ mới trang 138–139 (bài này không có 专有名词). Mục 12 “睡懒觉” có từ con “睡觉” in ngay dưới.
  // Từ loại và Hán Việt giữ đúng như sách in (跟: conj.; 逛: “cuồng”; 爬: “bà”).
  vocab: [
    ['又', 'yòu', 'adv.', 'hựu', 'lại'],
    ['了', 'le', 'part.', 'liễu', 'trợ từ'],
    ['看起来', 'kàn qǐlai', '', 'khán khởi lai', 'xem ra'],
    ['啦', 'la', 'part.', 'lạp', 'đấy, nhé, à... (trợ từ)'],
    ['可以', 'kěyǐ', 'aux.', 'khả dĩ', 'có thể'],
    ['好好儿', 'hǎohāor', 'adv.', 'hảo hảo nhi', 'thỏa thích, hết sức'],
    ['觉得', 'juéde', 'v.', 'giác đắc', 'cảm thấy'],
    ['没意思', 'méi yìsi', '', 'một ý tứ', 'buồn chán, vô vị'],
    ['电视', 'diànshì', 'n.', 'điện thị', 'ti vi, vô tuyến'],
    ['上网', 'shàng wǎng', '', 'thượng võng', 'lên mạng'],
    ['洗', 'xǐ', 'v.', 'tẩy', 'giặt, rửa'],
    ['睡懒觉', 'shuì lǎnjiào', '', 'thụy lãn giác', 'ngủ nướng'],
    ['睡觉', 'shuì jiào', '', 'thụy giác', 'ngủ'],
    ['跟', 'gēn', 'conj.', 'cân', 'và'],
    ['出去', 'chūqu', '', 'xuất khứ', 'đi ra ngoài'],
    ['逛', 'guàng', 'v.', 'cuồng', 'đi dạo, đi chơi'],
    ['学习', 'xuéxí', 'v.', 'học tập', 'học tập'],
    ['不同', 'bù tóng', '', 'bất đồng', 'không giống nhau'],
    ['安排', 'ānpái', 'v.', 'an bài', 'sắp xếp'],
    ['上', 'shàng', 'n.', 'thượng', 'trước'],
    ['包', 'bāo', 'v.', 'bao', 'gói'],
    ['饺子', 'jiǎozi', 'n.', 'giảo tử', 'sủi cảo'],
    ['跳舞', 'tiào wǔ', '', 'khiêu vũ', 'khiêu vũ, nhảy múa'],
    ['爬', 'pá', 'v.', 'bà', 'leo, trèo'],
    ['山', 'shān', 'n.', 'sơn', 'núi'],
    ['听', 'tīng', 'v.', 'thính', 'nghe'],
    ['音乐会', 'yīnyuèhuì', 'n.', 'âm nhạc hội', 'buổi hòa nhạc'],
  ],
  names: [],
  // Điểm ngữ pháp theo đúng sách (trang 139–140; bài này không có chú thích). tip = ghi chú thêm, không có trong sách.
  // Sách không dịch các ví dụ; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '太……了',
      title: 'quá... / ... lắm',
      key: [['明天又是周末，太高兴了！', 'Míngtiān yòu shì zhōumò, tài gāoxìng le!', 'Ngày mai lại là cuối tuần, vui quá!']],
      note: '“太……了” biểu thị trình độ cao, thường dùng khi cảm thán, có lúc mang ý quá mức.',
      ex: [
        ['今天太冷了。', 'Jīntiān tài lěng le.', 'Hôm nay lạnh quá.'],
        ['这个房间太舒服了。', 'Zhège fángjiān tài shūfu le.', 'Căn phòng này dễ chịu quá.'],
        ['这件毛衣的颜色太浅了，我不喜欢。', 'Zhè jiàn máoyī de yánsè tài qiǎn le, wǒ bù xǐhuan.', 'Màu của chiếc áo len này nhạt quá, tôi không thích.'],
      ],
      tip: '“太 + tính từ + 了” có hai sắc thái: cảm thán, khen (太高兴了！太好了！太舒服了) và chê vì vượt quá mức mong muốn (太冷了, 太浅了，我不喜欢). Đừng nhầm với “不太 + tính từ” ở bài 11: 今天不太冷 = hôm nay không lạnh lắm.',
    },
    {
      zh: '动词重叠',
      title: 'Động từ lặp lại',
      key: [['周末可以好好儿玩儿玩儿，你不喜欢吗？', 'Zhōumò kěyǐ hǎohāor wánrwanr, nǐ bù xǐhuan ma?', 'Cuối tuần có thể chơi thoải mái, bạn không thích à?']],
      note: 'Động từ lặp lại biểu thị sự thoải mái, có ý tùy tiện.',
      ex: [
        ['她有时候和朋友一起逛逛商店。', 'Tā yǒu shíhou hé péngyou yìqǐ guàngguang shāngdiàn.', 'Có lúc cô ấy cùng bạn bè đi dạo cửa hàng.'],
        ['周末我在家洗洗衣服，看看电视，买买东西，做做作业，睡睡懒觉。', 'Zhōumò wǒ zài jiā xǐxi yīfu, kànkan diànshì, mǎimai dōngxi, zuòzuo zuòyè, shuìshui lǎnjiào.', 'Cuối tuần tôi ở nhà giặt giũ quần áo, xem ti vi, mua sắm chút đồ, làm bài tập, ngủ nướng.'],
        ['跳跳舞，唱唱歌，逛逛商店，都很有意思。', 'Tiàotiao wǔ, chàngchang gē, guàngguang shāngdiàn, dōu hěn yǒu yìsi.', 'Nhảy nhót, hát hò, đi dạo cửa hàng, đều rất thú vị. (有意思 yǒu yìsi: thú vị, ngược với 没意思)'],
      ],
      tip: 'Cách lặp: động từ một âm tiết → AA, âm tiết sau đọc nhẹ (看看 kànkan, 逛逛 guàngguang); động từ hai âm tiết → ABAB (学习学习, 玩儿玩儿); động từ + tân ngữ (睡懒觉, 上网, 跳舞, 唱歌) chỉ lặp động từ → 睡睡懒觉, 上上网, 跳跳舞, 唱唱歌. Tiếng Việt thường dịch là “… một chút”, “… cho vui”.',
    },
    {
      zh: '地点状语',
      title: 'Trạng ngữ chỉ địa điểm',
      key: [['在宿舍里看看电视，上上网，洗洗衣服，做做作业，睡睡懒觉……', 'Zài sùshè li kànkan diànshì, shàngshang wǎng, xǐxi yīfu, zuòzuo zuòyè, shuìshui lǎnjiào……', 'Ở ký túc xá xem ti vi, lên mạng, giặt quần áo, làm bài tập, ngủ nướng...']],
      pattern: '在 + 地方 (địa điểm) + V',
      note: 'Trạng ngữ chỉ địa điểm phải đặt trước vị ngữ động từ.',
      ex: [
        ['大卫在北京大学学习汉语。', 'Dàwèi zài Běijīng Dàxué xuéxí Hànyǔ.', 'Đại Vệ học tiếng Trung ở Đại học Bắc Kinh.'],
        ['他在图书馆看书。', 'Tā zài túshūguǎn kàn shū.', 'Anh ấy đọc sách ở thư viện.'],
        ['他们在购物中心买东西。', 'Tāmen zài gòuwù zhōngxīn mǎi dōngxi.', 'Họ mua đồ ở trung tâm thương mại.'],
        ['玛丽在酒吧唱歌。', 'Mǎlì zài jiǔbā chàng gē.', 'Mary hát ở quán bar.'],
      ],
      tip: 'Ngược với tiếng Việt: tiếng Việt nói “đọc sách ở thư viện”, tiếng Trung nói 他在图书馆看书, không nói 他看书在图书馆. Từ chỉ thời gian thường đứng trước cụm “在 + nơi chốn”: 晚上我在宿舍看看书 (câu mẫu bài tập 五). Phủ định đặt “不” trước “在”: 他不在图书馆看书.',
    },
  ],
  // 朗读 trang 140–141: bảng n · l · f · h với an · en · ang · eng · in · ing (ô trống là tổ hợp không có), rồi 16 từ.
  // Thứ tự từ: đọc theo hàng như sách in (hàng 1–2 mỗi hàng 4 từ, hàng 3–6 mỗi hàng 2 từ). Nghĩa tiếng Việt do trang web soạn.
  sounds: {
    table: {
      cols: ['n', 'l', 'f', 'h'],
      rows: ['an', 'en', 'ang', 'eng', 'in', 'ing'],
      cells: [
        ['nan', 'lan', 'fan', 'han'],
        ['nen', '', 'fen', 'hen'],
        ['nang', 'lang', 'fang', 'hang'],
        ['neng', 'leng', 'feng', 'heng'],
        ['nin', 'lin', '', ''],
        ['ning', 'ling', '', ''],
      ],
    },
    words: [
      ['chángzhēng', '长征', 'trường chinh, cuộc hành quân dài'], ['chénggōng', '成功', 'thành công'], ['Nánjīng', '南京', 'Nam Kinh'], ['fénshāo', '焚烧', 'đốt cháy, thiêu hủy'],
      ['fángjiān', '房间', 'căn phòng'], ['lúntāi', '轮胎', 'lốp xe'], ['qíngtiān', '晴天', 'trời nắng'], ['míngē', '民歌', 'dân ca'],
      ['bàngōngtīng', '办公厅', 'văn phòng (của cơ quan)'], ['jīngshénbìng', '精神病', 'bệnh tâm thần'],
      ['fàngdàjìng', '放大镜', 'kính lúp'], ['chácāntīng', '茶餐厅', 'quán trà – ăn uống (kiểu Hồng Kông)'],
      ['dà chéngshì', '大城市', 'thành phố lớn'], ['dēngxīnróng', '灯芯绒', 'vải nhung kẻ'],
      ['chéngqiān-shàngwàn', '成千上万', 'hàng nghìn hàng vạn, rất nhiều'], ['mǎnmiàn-chūnfēng', '满面春风', 'mặt mày hớn hở'],
    ],
  },
  // 替换练习 trang 141
  subs: [
    { lines: ['我在{0}{1}。'], rows: [['图书馆', '看书'], ['购物中心', '买衣服'], ['银行', '换钱'], ['酒吧', '喝啤酒'], ['宿舍', '洗衣服'], ['教室', '学习汉语']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 140,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __ian__un　__ei__ui　__ie__un　__ei__an　__u__i', '2. ch__sh__　Ch__J__　x__x__　x__q__　b__sh__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 141, kind: 'subs' },
    {
      n: '三', zh: '根据例子填表', vi: 'Điền vào bảng theo mẫu', page: 141, sets: ['table'],
      example: '例：再上个月 · 上上个月 · 上个月 · 这个月 · 下个月 · 下下个月 · 再下个月',
      note: 'Sách in bảng 3 hàng × 7 cột. Hàng đầu là mẫu với “月” (yuè: tháng): 再上个月 · 上上个月 · 上个月 · 这个月 · 下个月 · 下下个月 · 再下个月. Hàng thứ hai chỉ cho sẵn “这个星期”, hàng thứ ba chỉ cho sẵn “这个周末”; các ô còn lại để trống. Ở đây mỗi ô trống là một câu chọn đáp án.',
    },
    { n: '四', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 142, sets: ['fill'] },
    {
      n: '五', zh: '模仿例句造句', vi: 'Đặt câu theo mẫu', page: 142, sets: ['redup'],
      example: '例：看书 → 看看书 → 晚上我在宿舍看看书。',
      note: 'Sách chỉ cho sẵn “听听音乐” ở câu 1, các ô còn lại để trống. Ở đây mỗi câu có một câu gợi ý theo mẫu “thời gian + 我 + 在 + nơi chốn + động từ lặp lại” (nghĩa tiếng Việt ghi trong ngoặc); bạn có thể tự đặt câu khác.',
    },
    { n: '六', page: 142, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'table',
      title: 'Điền vào bảng: 星期 · 周末 theo mẫu 再上个月 … 再下个月',
      type: 'mcq',
      items: [
        { group: '星期', q: '再上个月 → ______', options: ['再上个星期', '上上个星期', '再下个星期'], answer: 0, say: '再上个星期', vi: 'tuần trước đó nữa (cách đây ba tuần)', explain: '“上” (shàng): trước; “下” (xià): sau. 上个 → trước, 上上个 → trước nữa, 再上个 → trước đó nữa (bài khóa: 上个周末… 上上个周末… 再上个周末…).' },
        { group: '星期', q: '上上个月 → ______', options: ['上个星期', '上上个星期', '下下个星期'], answer: 1, say: '上上个星期', vi: 'tuần trước nữa' },
        { group: '星期', q: '上个月 → ______', options: ['下个星期', '上上个星期', '上个星期'], answer: 2, say: '上个星期', vi: 'tuần trước' },
        { group: '星期', q: '下个月 → ______', options: ['下个星期', '上个星期', '下下个星期'], answer: 0, say: '下个星期', vi: 'tuần sau' },
        { group: '星期', q: '下下个月 → ______', options: ['下个星期', '下下个星期', '上上个星期'], answer: 1, say: '下下个星期', vi: 'tuần sau nữa' },
        { group: '星期', q: '再下个月 → ______', options: ['下下个星期', '再上个星期', '再下个星期'], answer: 2, say: '再下个星期', vi: 'tuần sau đó nữa (ba tuần sau)' },
        { group: '周末', q: '再上个月 → ______', options: ['再下个周末', '再上个周末', '上上个周末'], answer: 1, say: '再上个周末', vi: 'cuối tuần trước đó nữa', explain: 'Giống bài khóa: 再上个周末去爬山 (cuối tuần trước đó nữa đi leo núi).' },
        { group: '周末', q: '上上个月 → ______', options: ['上上个周末', '下下个周末', '上个周末'], answer: 0, say: '上上个周末', vi: 'cuối tuần trước nữa', explain: 'Bài khóa: 上上个周末去跳舞 (cuối tuần trước nữa đi nhảy múa).' },
        { group: '周末', q: '上个月 → ______', options: ['上上个周末', '下个周末', '上个周末'], answer: 2, say: '上个周末', vi: 'cuối tuần trước', explain: 'Bài khóa: 上个周末到朋友家包饺子 (cuối tuần trước đến nhà bạn làm sủi cảo).' },
        { group: '周末', q: '下个月 → ______', options: ['上个周末', '下个周末', '下下个周末'], answer: 1, say: '下个周末', vi: 'cuối tuần sau' },
        { group: '周末', q: '下下个月 → ______', options: ['下下个周末', '上上个周末', '下个周末'], answer: 0, say: '下下个周末', vi: 'cuối tuần sau nữa' },
        { group: '周末', q: '再下个月 → ______', options: ['再上个周末', '下下个周末', '再下个周末'], answer: 2, say: '再下个周末', vi: 'cuối tuần sau đó nữa' },
      ],
    },
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 好好儿 · 看起来 · 觉得 · 安排 · 高兴 · 没意思',
      type: 'fill',
      items: [
        { q: '你送我生日礼物，我很___。', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '高兴', vi: 'Bạn tặng tôi quà sinh nhật, tôi rất vui.' },
        { q: '这个电影___，我不太喜欢。', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '没意思', vi: 'Bộ phim này chán, tôi không thích lắm.' },
        { q: '这个周末你有什么___？', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '安排', vi: 'Cuối tuần này bạn có kế hoạch gì?', explain: '“安排” ở đây dùng như danh từ: sự sắp xếp, kế hoạch (bài khóa: 我每个周末都有不同的安排).' },
        { q: '我___购物中心的衣服有点儿贵。', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '觉得', vi: 'Tôi thấy quần áo ở trung tâm thương mại hơi đắt.' },
        { q: '每天很忙，周末我要___睡睡懒觉。', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '好好儿', vi: 'Ngày nào cũng bận, cuối tuần tôi phải ngủ nướng một trận cho đã.', explain: '“好好儿” đứng trước động từ, thường đi với động từ lặp lại: 好好儿玩儿玩儿, 好好儿睡睡懒觉.' },
        { q: '今天的天气___不太好，可能（kěnéng, có thể）下雨。', options: ['好好儿', '看起来', '觉得', '安排', '高兴', '没意思'], answer: '看起来', vi: 'Thời tiết hôm nay xem ra không tốt lắm, có thể sẽ mưa.' },
      ],
    },
    {
      id: 'redup',
      title: 'Đặt câu theo mẫu: động từ lặp lại + “在 + nơi chốn”',
      type: 'order',
      items: [
        { prompt: '1. 听音乐 → 听听音乐 → ？（Buổi tối tôi nghe nhạc trong phòng.）', tiles: ['晚上', '我', '在房间里', '听', '听', '音乐'], answers: ['晚上我在房间里听听音乐', '我晚上在房间里听听音乐'], end: '。', vi: 'Buổi tối tôi nghe nhạc trong phòng.' },
        { prompt: '2. 逛商店 → ？ → ？（Cuối tuần tôi đi dạo cửa hàng ở trung tâm thương mại.）', tiles: ['周末', '我', '在购物中心', '逛', '逛', '商店'], answers: ['周末我在购物中心逛逛商店', '我周末在购物中心逛逛商店'], end: '。', vi: 'Cuối tuần tôi đi dạo cửa hàng ở trung tâm thương mại.' },
        { prompt: '3. 洗衣服 → ？ → ？（Sáng thứ Bảy tôi giặt quần áo ở ký túc xá.）', tiles: ['星期六上午', '我', '在宿舍', '洗', '洗', '衣服'], answers: ['星期六上午我在宿舍洗洗衣服', '我星期六上午在宿舍洗洗衣服'], end: '。', vi: 'Sáng thứ Bảy tôi giặt quần áo ở ký túc xá.' },
        { prompt: '4. 睡懒觉 → ？ → ？（Chủ nhật tôi ngủ nướng ở nhà.）', tiles: ['星期天', '我', '在家', '睡', '睡', '懒觉'], answers: ['星期天我在家睡睡懒觉', '我星期天在家睡睡懒觉'], end: '。', vi: 'Chủ nhật tôi ngủ nướng ở nhà.', explain: '“睡懒觉” là động từ + tân ngữ nên chỉ lặp động từ “睡”: 睡睡懒觉 (không nói 睡懒觉睡懒觉).' },
        { prompt: '5. 看电视 → ？ → ？（Buổi tối tôi xem ti vi ở ký túc xá.）', tiles: ['晚上', '我', '在宿舍里', '看', '看', '电视'], answers: ['晚上我在宿舍里看看电视', '我晚上在宿舍里看看电视'], end: '。', vi: 'Buổi tối tôi xem ti vi ở ký túc xá.' },
        { prompt: '6. 上网 → ？ → ？（Buổi chiều tôi lên mạng ở thư viện.）', tiles: ['下午', '我', '在图书馆', '上', '上', '网'], answers: ['下午我在图书馆上上网', '我下午在图书馆上上网'], end: '。', vi: 'Buổi chiều tôi lên mạng ở thư viện.', explain: '“上网” cũng là động từ + tân ngữ: lặp “上” → 上上网 (bài khóa: 上上网).' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'place',
      title: 'Đặt từ vào đúng vị trí (又, 太, 在 + nơi chốn, 好好儿, 出去, 都, 跟)',
      type: 'place',
      items: [
        { q: '明天A是周末，B太C高兴D了！', word: '又', answer: 'A', vi: 'Ngày mai lại là cuối tuần, vui quá!', explain: '“又” là phó từ, đứng trước động từ (是).' },
        { q: 'A今天B冷C了D。', word: '太', answer: 'B', vi: 'Hôm nay lạnh quá.', explain: '“太” đứng trước tính từ, “了” ở cuối: 太冷了.' },
        { q: '大卫A学习B汉语C。', word: '在北京大学', answer: 'A', vi: 'Đại Vệ học tiếng Trung ở Đại học Bắc Kinh.', explain: 'Trạng ngữ chỉ địa điểm “在 + nơi chốn” đặt trước động từ (学习).' },
        { q: 'A他们B买C东西D。', word: '在购物中心', answer: 'B', vi: 'Họ mua đồ ở trung tâm thương mại.' },
        { q: '周末可以A玩儿B玩儿C，你D不喜欢吗？', word: '好好儿', answer: 'A', vi: 'Cuối tuần có thể chơi thoải mái, bạn không thích à?', explain: '“好好儿” là phó từ, đứng trước động từ: 好好儿玩儿玩儿.' },
        { q: '你不跟A朋友B一起C玩儿D吗？', word: '出去', answer: 'C', vi: 'Bạn không đi chơi với bạn bè à?', explain: '出去玩儿: đi ra ngoài chơi (câu liên động, bài 13).' },
        { q: '我A每个B周末C有D不同的安排。', word: '都', answer: 'C', vi: 'Mỗi cuối tuần tôi đều có những kế hoạch khác nhau.', explain: '每……都……: “都” đứng ngay trước động từ (bài 12).' },
        { q: '有时候A我B朋友C一起D逛逛商店。', word: '跟', answer: 'B', vi: 'Có lúc tôi cùng bạn bè đi dạo cửa hàng.', explain: '跟 / 和 + người + 一起 + động từ: cùng ai làm gì.' },
      ],
    },
    {
      id: 'grammar',
      title: 'Chọn đáp án đúng: 太……了 · động từ lặp lại · trạng ngữ chỉ địa điểm',
      type: 'mcq',
      items: [
        { q: 'Chọn câu đúng: “Anh ấy đọc sách ở thư viện.”', options: ['他看书在图书馆。', '他在图书馆看书。', '他图书馆在看书。'], answer: 1, say: '他在图书馆看书。', explain: '“在 + nơi chốn” đặt trước động từ, khác trật tự tiếng Việt.' },
        { q: 'Chọn câu đúng: “Mary hát ở quán bar.”', options: ['玛丽在酒吧唱歌。', '玛丽唱歌在酒吧。', '在酒吧玛丽唱歌在。'], answer: 0, say: '玛丽在酒吧唱歌。' },
        { q: 'Động từ lặp lại của “学习” là:', options: ['学学习习', '学习学习', '学习习'], answer: 1, say: '学习学习', explain: 'Động từ hai âm tiết lặp theo kiểu ABAB (bài khóa: 去图书馆学习学习).' },
        { q: 'Động từ lặp lại của “睡懒觉” là:', options: ['睡懒觉睡懒觉', '睡懒懒觉', '睡睡懒觉'], answer: 2, say: '睡睡懒觉', explain: 'Động từ + tân ngữ chỉ lặp động từ: 睡睡懒觉, 上上网, 跳跳舞, 唱唱歌.' },
        { q: '周末我要在家______。', options: ['看看电视', '看电视看电视', '看看电视电视'], answer: 0, say: '周末我要在家看看电视。', vi: 'Cuối tuần tôi sẽ ở nhà xem ti vi một chút.' },
        { q: 'A：明天我们去听音乐会，怎么样？\nB：好啊，______！', options: ['太好了', '好太了', '太了好'], answer: 0, say: '好啊，太好了！', vi: 'Được thôi, tốt quá!', explain: '“太 + tính từ + 了” dùng để cảm thán.' },
        { q: '这件毛衣的颜色______，我不喜欢。', options: ['浅太了', '太浅了', '太了浅'], answer: 1, say: '这件毛衣的颜色太浅了，我不喜欢。', vi: 'Màu của chiếc áo len này nhạt quá, tôi không thích.', explain: '“太……了” có lúc mang ý quá mức (chê).' },
        { q: 'Chọn câu đúng: “Cuối tuần trước tôi đến nhà bạn làm sủi cảo.”', options: ['上个周末我到朋友家包饺子。', '上个周末我包饺子到朋友家。', '我包饺子上个周末到朋友家。'], answer: 0, say: '上个周末我到朋友家包饺子。', explain: 'Thời gian đứng đầu (hoặc sau chủ ngữ); việc đi đến đâu (到朋友家) đứng trước việc làm ở đó (包饺子).' },
      ],
    },
  ],
  write: '又高兴来洗跟出去店山',
}
