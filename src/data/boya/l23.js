// Bài 23 · 你学了多长时间汉语 · Bạn học tiếng Trung bao lâu rồi?

const BANK = ['用', '破', '堵', '写', '学', '坏', '迟到', '翻译', '着急', '倒霉']

// 绕口令 trang 189: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
const RAOKOULING = [
  ['胡师傅，刻石虎。', 'Hú shīfu, kè shíhǔ.', 'Bác thợ Hồ khắc hổ đá.'],
  ['他的夫人做西服。', 'Tā de fūren zuò xīfú.', 'Vợ của bác may âu phục.'],
  ['石虎销路好，', 'Shíhǔ xiāolù hǎo,', 'Hổ đá bán chạy,'],
  ['西服难售出，', 'Xīfú nán shòuchū,', 'âu phục khó bán ra,'],
  ['胡师傅的夫人服了胡师傅。', 'Hú shīfu de fūren fú le Hú shīfu.', 'vợ bác thợ Hồ phải chịu phục bác thợ Hồ.'],
]

export default {
  n: 23,
  goal: 'Hỏi và nói một việc đã kéo dài bao lâu bằng “V + 了 + thời lượng (+ danh từ)” và “多长时间”; dùng “tính từ + 了” để nói trạng thái đã thay đổi; nắm 4 cách dùng của “就” (sớm / nhanh, nhấn mạnh, hai việc nối tiếp, “如果……，就……”); xin lỗi khi đến muộn và nói về việc học ngoại ngữ.',
  // Bài khóa trang 184–185; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 248).
  // Câu 2 hội thoại 1: phiên âm sách in “Měi guānxi” (lỗi in); ở đây sửa thành “Méi guānxi” như các bài trước.
  dialogs: [
    {
      scene: 'Trương Hồng đợi Mary ở cổng công viên (欢乐公园); Mary đến muộn vì xe đạp bị hỏng, thủng săm.',
      lines: [
        ['玛丽', '对不起，我迟到了。', 'Duìbuqǐ, wǒ chídào le.', 'Xin lỗi, tôi đến muộn rồi.'],
        ['张红', '没关系。路上堵车了吗？', 'Méi guānxi. Lùshang dǔ chē le ma?', 'Không sao. Trên đường bị kẹt xe à?'],
        ['玛丽', '没有。我的自行车坏了，轮胎破了。', 'Méiyǒu. Wǒ de zìxíngchē huài le, lúntāi pò le.', 'Không có, xe đạp của tôi bị hỏng, bị thủng săm.'],
        ['张红', '是吗？真倒霉。换轮胎换了多长时间？', 'Shì ma? Zhēn dǎoméi. Huàn lúntāi huàn le duō cháng shíjiān?', 'Thế à? Thật không may. Thay săm mất bao nhiêu thời gian?'],
        ['玛丽', '大概换了半个小时。平时一个钟头就能到，可是今天我花了一个半小时。你等了多长时间？', 'Dàgài huàn le bàn ge xiǎoshí. Píngshí yí ge zhōngtóu jiù néng dào, kěshì jīntiān wǒ huā le yí ge bàn xiǎoshí. Nǐ děng le duō cháng shíjiān?', 'Khoảng nửa tiếng. Bình thường một tiếng đồng hồ đã đến rồi, nhưng hôm nay tôi đi mất một tiếng rưỡi. Bạn đợi bao lâu rồi?'],
        ['张红', '大概二十分钟吧。', 'Dàgài èrshí fēnzhōng ba.', 'Khoảng 20 phút rồi.'],
        ['玛丽', '着急了吧？真对不起。', 'Zháojí le ba? Zhēn duìbuqǐ.', 'Sốt ruột rồi nhỉ? Thật có lỗi với bạn quá.'],
        ['张红', '没事儿。', 'Méishìr.', 'Không sao.'],
      ],
      questions: [
        { q: '玛丽为什么迟到了？', vi: 'Vì sao Mary đến muộn?', options: ['她的自行车坏了，轮胎破了。', '路上堵车了。', '她睡懒觉了。'], answer: 0, explain: 'Trương Hồng hỏi “路上堵车了吗？”, Mary trả lời: 没有。我的自行车坏了，轮胎破了。' },
        { q: '换轮胎换了多长时间？', vi: 'Thay săm mất bao lâu?', options: ['大概半个小时', '一个钟头', '一个半小时'], answer: 0, explain: 'Một tiếng rưỡi là thời gian Mary đi cả quãng đường hôm nay; bình thường chỉ mất một tiếng.' },
        { q: '张红等了多长时间？', vi: 'Trương Hồng đã đợi bao lâu?', options: ['大概二十分钟', '大概半个小时', '一个半小时'], answer: 0 },
      ],
    },
    {
      scene: 'Mary và Trương Hồng ngồi trên bãi cỏ, nói chuyện về việc học tiếng Anh, tiếng Trung và dự định học tập.',
      lines: [
        ['玛丽', '你用英语写的作文真不错。', 'Nǐ yòng Yīngyǔ xiě de zuòwén zhēn búcuò.', 'Bài văn bạn viết bằng tiếng Anh hay thật.'],
        ['张红', '谢谢！不过，我的口语还不行。', 'Xièxie! Búguò, wǒ de kǒuyǔ hái bù xíng.', 'Cảm ơn! Nhưng khẩu ngữ của tôi vẫn chưa tốt.'],
        ['玛丽', '我看挺好的。你学了多长时间英语？', 'Wǒ kàn tǐng hǎo de. Nǐ xué le duō cháng shíjiān Yīngyǔ?', 'Tôi thấy cũng rất tốt mà. Bạn học tiếng Anh bao lâu rồi?'],
        ['张红', '我从初中开始学习，已经学了十年了。', 'Wǒ cóng chūzhōng kāishǐ xuéxí, yǐjīng xué le shí nián le.', 'Tôi bắt đầu học tiếng Anh từ cấp 2, đã học 10 năm rồi.'],
        ['玛丽', '十年？那么长时间？', 'Shí nián? Nàme cháng shíjiān?', '10 năm? Sao lâu thế?'],
        ['张红', '是啊！我的语法还可以，简单的翻译也没问题，可是不太会说。你学了多长时间汉语？', 'Shì a! Wǒ de yǔfǎ hái kěyǐ, jiǎndān de fānyì yě méi wèntí, kěshì bú tài huì shuō. Nǐ xué le duō cháng shíjiān Hànyǔ?', 'Đúng đấy. Ngữ pháp của tôi còn tạm được, phiên dịch đơn giản cũng không vấn đề gì, nhưng nói không thạo lắm. Bạn học tiếng Trung bao lâu rồi?'],
        ['玛丽', '马上就半年了。', 'Mǎshàng jiù bàn nián le.', 'Sắp được nửa năm rồi.'],
        ['张红', '下学期你还在北京学习吗？', 'Xià xuéqī nǐ hái zài Běijīng xuéxí ma?', 'Học kỳ sau bạn vẫn học ở Bắc Kinh chứ?'],
        ['玛丽', '当然啦，我打算在中国学习两年呢。', 'Dāngrán la, wǒ dǎsuàn zài Zhōngguó xuéxí liǎng nián ne.', 'Đương nhiên rồi, tôi định học ở Trung Quốc 2 năm cơ.'],
      ],
      questions: [
        { q: '张红学了多长时间英语？', vi: 'Trương Hồng học tiếng Anh bao lâu rồi?', options: ['十年了', '半年了', '两年了'], answer: 0, explain: '张红：我从初中开始学习，已经学了十年了。' },
        { q: '张红觉得自己的英语怎么样？', vi: 'Trương Hồng thấy tiếng Anh của mình thế nào?', options: ['语法还可以，可是不太会说。', '口语很好，可是语法不太好。', '不会翻译，也不太会说。'], answer: 0 },
        { q: '玛丽打算在中国学习多长时间？', vi: 'Mary định học ở Trung Quốc bao lâu?', options: ['两年', '半年', '十年'], answer: 0, explain: 'Mary mới học tiếng Trung gần nửa năm (马上就半年了), và định học ở Trung Quốc 2 năm.' },
      ],
    },
  ],
  // Từ mới trang 186–187 (24 từ; “堵” là từ con in dưới “堵车”, giữ đúng thứ tự sách). Bài này không có 专有名词.
  // 那么: cột nghĩa tiếng Việt của sách in “thế thì”, còn cột tiếng Anh là “that (as in ‘to that degree…’)”;
  // ở đây thêm nghĩa dùng trong bài (那么长时间) trong ngoặc. Hán Việt “ná ma”, “trước cấp” giữ đúng như sách.
  vocab: [
    ['迟到', 'chídào', 'v.', 'trì đáo', 'đến muộn'],
    ['堵车', 'dǔ chē', '', 'đổ xa', 'kẹt xe, tắc đường'],
    ['堵', 'dǔ', 'v.', 'đổ', 'tắc'],
    ['坏', 'huài', 'v.', 'hoại', 'hỏng'],
    ['轮胎', 'lúntāi', 'n.', 'luân thai', 'săm xe'],
    ['破', 'pò', 'v.', 'phá', 'thủng, rách, vỡ'],
    ['倒霉', 'dǎoméi', 'adj.', 'đảo mai', 'không may, xui xẻo'],
    ['小时', 'xiǎoshí', 'n.', 'tiểu thời', 'tiếng đồng hồ'],
    ['平时', 'píngshí', 'n.', 'bình thời', 'lúc bình thường'],
    ['钟头', 'zhōngtóu', 'n.', 'chung đầu', 'tiếng đồng hồ'],
    ['着急', 'zháojí', 'adj.', 'trước cấp', 'lo lắng, sốt ruột'],
    ['用', 'yòng', 'v.', 'dụng', 'dùng, sử dụng'],
    ['写', 'xiě', 'v.', 'tả', 'viết'],
    ['作文', 'zuòwén', 'n.', 'tác văn', 'bài văn'],
    ['口语', 'kǒuyǔ', 'n.', 'khẩu ngữ', 'khẩu ngữ'],
    ['看', 'kàn', 'v.', 'khan, khán', 'xem, thấy'],
    ['学', 'xué', 'v.', 'học', 'học'],
    ['初中', 'chūzhōng', 'n.', 'sơ trung', 'Trung học cơ sở'],
    ['那么', 'nàme', 'pron.', 'ná ma', 'thế thì (trong bài: như thế, đến thế — 那么长时间)'],
    ['语法', 'yǔfǎ', 'n.', 'ngữ pháp', 'ngữ pháp'],
    ['简单', 'jiǎndān', 'adj.', 'giản đơn', 'đơn giản'],
    ['翻译', 'fānyì', 'v.', 'phiên dịch', 'phiên dịch'],
    ['马上', 'mǎshàng', 'adv.', 'mã thượng', 'lập tức, ngay tức khắc'],
    ['下', 'xià', 'n.', 'hạ', 'sau, tiếp'],
    ['学期', 'xuéqī', 'n.', 'học kỳ', 'học kỳ'],
  ],
  names: [],
  // Bài này không có phần 注释 (chú thích).
  notes: [],
  // Điểm ngữ pháp theo đúng sách (trang 187–188). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ sách không dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  grammar: [
    {
      zh: '了（4）：V + 了 + 时间词（+ NP）',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (4): Động từ + 了 + từ chỉ thời gian (+ cụm danh từ)',
      key: [['换轮胎换了多长时间？', 'Huàn lúntāi huàn le duō cháng shíjiān?', 'Thay săm mất bao nhiêu thời gian?']],
      pattern: 'V + 了 + 时间词（+ NP）',
      note: 'Động từ + 了 + từ chỉ thời gian (+ NP): biểu thị thời gian duy trì của động tác đã hoàn thành. Khi đặt câu hỏi dùng “多长时间”.',
      ex: [
        ['弟弟已经看了四十分钟电视。', 'Dìdi yǐjing kàn le sìshí fēnzhōng diànshì.', 'Em trai đã xem tivi 40 phút rồi.'],
        ['他们喝了一个小时（酒）。', 'Tāmen hē le yí ge xiǎoshí (jiǔ).', 'Họ đã uống (rượu) một tiếng đồng hồ.'],
        { ab: [
          ['A', '你学了多长时间英语？', 'Nǐ xué le duō cháng shíjiān Yīngyǔ?', 'Bạn đã học tiếng Anh bao lâu?'],
          ['B', '我学了差不多十年英语。', 'Wǒ xué le chàbuduō shí nián Yīngyǔ.', 'Tôi đã học tiếng Anh gần mười năm.'],
        ] },
      ],
      tip: 'Thời lượng (十分钟, 半个小时, 十年…) đứng sau “V + 了” và trước tân ngữ: 学了十年英语, 看了四十分钟电视 (không nói 学英语了十年). Cũng có thể lặp lại động từ: V + tân ngữ + V + 了 + thời lượng, như bài khóa: 换轮胎换了多长时间？ Với động từ li hợp như 睡觉, 跳舞, thời lượng chen vào giữa: 睡了半个小时觉, 跳了二十分钟舞. Nếu cuối câu có thêm “了” (已经学了十年了) thì việc đó vẫn còn tiếp diễn đến bây giờ — Trương Hồng vẫn đang học tiếng Anh; không có “了” cuối câu (学了十年英语) chỉ nói việc ấy đã kéo dài bao lâu.',
    },
    {
      zh: '了（5）：adj. + 了',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (5): Tính từ + 了',
      key: [['我的自行车坏了，轮胎破了。', 'Wǒ de zìxíngchē huài le, lúntāi pò le.', 'Xe đạp của tôi bị hỏng, bị thủng săm.']],
      pattern: 'adj. + 了',
      note: 'Tính từ + 了: biểu thị tình huống phát sinh thay đổi.',
      ex: [
        ['夏天到了，天气热了。', 'Xiàtiān dào le, tiānqì rè le.', 'Mùa hè đến rồi, trời nóng lên rồi.'],
        ['学习了两个小时，我累了。', 'Xuéxí le liǎng ge xiǎoshí, wǒ lèi le.', 'Học hai tiếng đồng hồ, tôi mệt rồi.'],
        ['住了一个月医院，妈妈的病好了。', 'Zhù le yí ge yuè yīyuàn, māma de bìng hǎo le.', 'Nằm viện một tháng, bệnh của mẹ đã khỏi rồi.'],
      ],
      tip: 'So sánh: 天气很热 chỉ miêu tả trạng thái (trời nóng); 天气热了 nói trạng thái đã thay đổi (trước chưa nóng, bây giờ nóng rồi). Muốn nói “không còn … nữa” thì dùng “不 + tính từ + 了”: 喝了一杯咖啡，我不困了 (giống “不 + VP + 了” ở bài 22). Vế trước thường nói nguyên nhân bằng “V + 了 + thời lượng / số lượng”: 学习了两个小时，我累了.',
    },
    {
      zh: '“就”的小结',
      title: 'Tổng kết về “就”',
      key: [['平时一个钟头就能到。', 'Píngshí yí ge zhōngtóu jiù néng dào.', 'Bình thường một tiếng đồng hồ đã đến rồi.']],
      parts: [
        {
          zh: '时间 + 就 + V：强调动作完成得早或所用时间很短。',
          vi: 'Thời gian + 就 + động từ: nhấn mạnh động tác hoàn thành sớm hoặc thời gian đã sử dụng rất ngắn.',
          ex: [
            ['玛丽早上六点就起床了。', 'Mǎlì zǎoshang liù diǎn jiù qǐ chuáng le.', 'Mary 6 giờ sáng đã dậy rồi.'],
            ['学骑车很容易，一天就会了。', 'Xué qí chē hěn róngyì, yì tiān jiù huì le.', 'Học đi xe đạp rất dễ, một ngày là biết rồi. (骑车 qí chē: đi xe đạp; 容易 róngyì: dễ)'],
            ['等我一下儿，我马上就来。', 'Děng wǒ yíxiàr, wǒ mǎshàng jiù lái.', 'Đợi tôi một chút, tôi đến ngay đây.'],
          ],
        },
        {
          zh: '表示强调。',
          vi: 'Biểu thị nhấn mạnh.',
          ex: [
            ['质量不错，也不贵，就买它吧。', 'Zhìliàng búcuò, yě bú guì, jiù mǎi tā ba.', 'Chất lượng khá tốt, cũng không đắt, mua nó luôn đi. (它 tā: nó)'],
            ['那座白楼就是图书馆。', 'Nà zuò bái lóu jiù shì túshūguǎn.', 'Tòa nhà màu trắng kia chính là thư viện. (座 zuò: lượng từ của tòa nhà)'],
          ],
        },
        {
          zh: '表示前后事情紧接着。',
          vi: 'Biểu thị hai sự việc xảy ra liên tiếp.',
          ex: [
            ['我去找他，他不在家，我就回来了。', 'Wǒ qù zhǎo tā, tā bú zài jiā, wǒ jiù huílai le.', 'Tôi đi tìm anh ấy, anh ấy không có nhà, thế là tôi quay về.'],
            ['工作以后这个毛病就改了。', 'Gōngzuò yǐhòu zhège máobing jiù gǎi le.', 'Sau khi đi làm, tật xấu này sửa được rồi.'],
          ],
        },
        {
          zh: '用在固定格式中，如“如果……，就……”。',
          vi: 'Dùng trong kết cấu cố định, như “如果……，就……” (nếu… thì…).',
          ex: [
            ['如果有时间的话，我就去看电影。', 'Rúguǒ yǒu shíjiān dehuà, wǒ jiù qù kàn diànyǐng.', 'Nếu có thời gian thì tôi sẽ đi xem phim.'],
          ],
        },
      ],
      tip: '“就” là phó từ, luôn đứng sau chủ ngữ, trước động từ / vị ngữ: 我就回来了, 我马上就来 (không nói 就我回来了). Cách dùng (1) giống bài 19 (“就” – “才”): 平时一个钟头就能到 (nhanh), còn hôm nay Mary đi mất một tiếng rưỡi thì có thể nói 今天一个半小时才到 (chậm). Cách dùng (2) “就是” = chính là (bài 17); cách dùng (4) đã gặp ở bài 18: 如果……（的话），就…….',
    },
  ],
  // Sách không có phần 朗读 từ / âm tiết ở bài này. `sounds` lấy các từ trong bài vè (绕口令) trang 189,
  // chỉ dùng cho phần luyện nghe mở rộng (phân biệt h – f, sh – x); nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['Hú shīfu', '胡师傅', 'bác thợ Hồ'], ['kè', '刻', 'khắc, chạm khắc'], ['shíhǔ', '石虎', 'hổ đá'], ['fūren', '夫人', 'phu nhân, vợ'],
      ['xīfú', '西服', 'âu phục, com-lê'], ['xiāolù', '销路', 'đầu ra, thị trường tiêu thụ'], ['nán', '难', 'khó'], ['shòuchū', '售出', 'bán ra'],
    ],
  },
  // 替换练习: câu mẫu in ở trang 189; các phương án thay thế in thành bảng ở trang 188, ngay dưới tiêu đề mục 一 语音练习
  // (bản tiếng Việt in tách ra hai trang). Cột trái thay cho câu 1, cột phải thay cho câu 2, giữ đúng thứ tự in.
  subs: [
    {
      lines: ['我{0}了{1}。'],
      rows: [['学', '十年英语'], ['看', '十分钟电视'], ['睡', '半个小时觉'], ['唱', '一个小时歌'], ['做', '一个晚上作业'], ['洗', '一天衣服']],
      note: 'Bảng phương án thay thế in ở trang 188 (dưới tiêu đề mục 一). 唱歌 chàng gē: hát; 洗衣服 xǐ yīfu: giặt quần áo. Với động từ li hợp (睡觉, 唱歌), thời lượng chen vào giữa: 睡了半个小时觉, 唱了一个小时歌.',
    },
    {
      lines: ['{0}了{1}，我{2}了。'],
      rows: [['喝', '一杯咖啡', '不困'], ['吃', '一碗饺子', '不饿'], ['走', '一个小时', '渴'], ['吃', '三天药', '好'], ['写', '两个小时作业', '累']],
      note: 'Bảng phương án thay thế in ở trang 188 (dưới tiêu đề mục 一). 困 kùn: buồn ngủ · 碗 wǎn: bát · 渴 kě: khát · 吃药 chī yào: uống thuốc. “不 + tính từ + 了” = không còn … nữa; “tính từ + 了” = đã trở nên … (trạng thái thay đổi).',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 188,
      parts: [
        { zh: '绕口令', vi: 'Bài vè', kind: 'read', sentences: RAOKOULING },
      ],
      note: 'Bảng cụm từ in ngay dưới tiêu đề mục này ở trang 188 (看 十分钟电视 · 吃 一碗饺子 不饿 …) là các phương án thay thế của mục 二 替换练习 (câu mẫu in ở trang 189), nên trang web đưa bảng đó vào mục 二. Ghi chú thêm (ngoài sách): bài vè luyện phân biệt h – f (Hú, hǔ – fū, fú) và sh – x (shī, shí, shòu – xī, xiāo).',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 189, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 189, sets: ['fill'] },
    { n: '四', zh: '就画线部分提问', vi: 'Đặt câu hỏi cho từ gạch chân', page: 189, sets: ['ask'], note: 'Phần gạch chân trong sách được đánh dấu bằng 【】.' },
    { n: '五', zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', page: 190, kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 用 · 破 · 堵 · 写 · 学 · 坏 · 迟到 · 翻译 · 着急 · 倒霉',
      type: 'fill',
      items: [
        { group: '1', q: '你的毛衣___了，再买一件吧。', options: BANK, answer: '破', vi: 'Áo len của bạn rách rồi, mua cái khác đi.', explain: '“破”: thủng, rách, vỡ — quần áo bị rách nói “破了”.' },
        { group: '2', q: '我的汉语还不太好，还不能___汉语写作文。', options: BANK, answer: '用', vi: 'Tiếng Trung của tôi vẫn chưa tốt lắm, chưa thể dùng tiếng Trung để viết bài văn.', explain: '“用 + ngôn ngữ + V”: dùng … để …, như bài khóa: 你用英语写的作文真不错。' },
        { group: '3', q: '爸爸不会汉语，我给他___。', options: BANK, answer: '翻译', vi: 'Bố không biết tiếng Trung, tôi phiên dịch cho bố.' },
        { group: '4', q: 'A：你最想___什么？\nB：我最想学……汉字。', options: BANK, answer: '学', vi: 'Bạn muốn học gì nhất?' },
        { group: '4', q: 'A：你最想学什么？\nB：我最想学___汉字。', options: BANK, answer: '写', vi: 'Bạn muốn học gì nhất? — Tôi muốn học viết chữ Hán nhất.', explain: '“学写汉字”: học viết chữ Hán (学 + động từ + tân ngữ).' },
        { group: '5', q: 'A：你怎么___了？又睡懒觉了吧？\nB：不是，我的自行车……了，来学校的路上又……车了。', options: BANK, answer: '迟到', vi: 'Sao bạn lại đến muộn thế? Lại ngủ nướng rồi phải không?', explain: '“你怎么 + V + 了？”: hỏi lý do, có ý ngạc nhiên. 睡懒觉: ngủ nướng (bài 19).' },
        { group: '5', q: 'A：你怎么迟到了？又睡懒觉了吧？\nB：不是，我的自行车___了，来学校的路上又……车了。', options: BANK, answer: '坏', vi: 'Không phải, xe đạp của tôi bị hỏng…', explain: 'Giống bài khóa: 我的自行车坏了，轮胎破了。' },
        { group: '5', q: 'A：你怎么迟到了？又睡懒觉了吧？\nB：不是，我的自行车坏了，来学校的路上又___车了。', options: BANK, answer: '堵', vi: 'Không phải, xe đạp của tôi bị hỏng, trên đường đến trường lại bị tắc đường nữa.', explain: '“堵车”: tắc đường; “又” (lại) đứng trước động từ: 又堵车了.' },
        { group: '5', q: 'B：不是，我的自行车坏了，来学校的路上又堵车了。\nA：挺___的。', options: BANK, answer: '倒霉', vi: 'Xui xẻo thật đấy.', explain: '“挺 + tính từ + 的” (bài 14): 挺倒霉的. Bài khóa: 真倒霉。' },
        { group: '5', q: 'A：挺倒霉的。\nB：是啊，你___了吧？\nA：还好。', options: BANK, answer: '着急', vi: 'Đúng thế, bạn sốt ruột rồi phải không? — Cũng ổn.', explain: '“着急了” = tính từ + 了 (trạng thái thay đổi), như bài khóa: 着急了吧？真对不起。' },
      ],
    },
    {
      id: 'ask',
      title: 'Đặt câu hỏi cho phần gạch chân (phần 【】) bằng “多长时间”',
      type: 'order',
      items: [
        { prompt: '我看了【一个小时】书。', tiles: ['你', '看', '了', '多长时间', '书'], answers: ['你看了多长时间书'], end: '？', vi: 'Bạn đọc sách bao lâu?', explain: 'Thay thời lượng bằng “多长时间”, giữ nguyên vị trí (sau “V + 了”, trước tân ngữ); hỏi lại người nói nên “我” đổi thành “你”. Cũng có thể nói: 你看书看了多长时间？' },
        { prompt: '玛丽听了【半个小时】音乐。', tiles: ['玛丽', '听', '了', '多长时间', '音乐'], answers: ['玛丽听了多长时间音乐'], end: '？', vi: 'Mary nghe nhạc bao lâu?', explain: 'Cũng có thể nói: 玛丽听音乐听了多长时间？' },
        { prompt: '玛丽跳了【二十分钟】舞。', tiles: ['玛丽', '跳', '了', '多长时间', '舞'], answers: ['玛丽跳了多长时间舞'], end: '？', vi: 'Mary nhảy bao lâu?', explain: '跳舞 là động từ li hợp: “多长时间” chen vào giữa 跳了……舞. Cũng có thể nói: 玛丽跳舞跳了多长时间？' },
        { prompt: '大卫喝了【两个小时】酒。', tiles: ['大卫', '喝', '了', '多长时间', '酒'], answers: ['大卫喝了多长时间酒'], end: '？', vi: 'Đại Vệ uống rượu bao lâu?', explain: 'Hỏi thời lượng dùng “多长时间”; “多少” sẽ thành hỏi lượng rượu (喝了多少酒).' },
        { prompt: '中村学了【两年】中国文学。', tiles: ['中村', '学', '了', '多长时间', '中国', '文学'], answers: ['中村学了多长时间中国文学'], end: '？', vi: 'Nakamura học văn học Trung Quốc bao lâu? (文学 wénxué: văn học)' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: V + 了 + thời lượng · tính từ + 了 · 就',
      type: 'mcq',
      items: [
        { q: 'Chọn câu đúng: “Tôi đã học tiếng Trung nửa năm.”', options: ['我学了半年汉语。', '我学汉语了半年。', '我半年学了汉语。'], answer: 0, say: '我学了半年汉语。', explain: 'Thời lượng đứng sau “V + 了”, trước tân ngữ: V + 了 + thời lượng + N.' },
        { q: 'A：你等了___？\nB：大概二十分钟吧。', options: ['多长时间', '几点', '多少钱'], answer: 0, say: '你等了多长时间？', vi: 'Bạn đợi bao lâu rồi?', explain: 'Hỏi thời lượng dùng “多长时间”; “几点” hỏi giờ (mấy giờ).' },
        { q: 'Chọn câu đúng: “Hôm qua Mary nhảy hai mươi phút.”', options: ['玛丽昨天跳了二十分钟舞。', '玛丽昨天跳舞了二十分钟。', '玛丽昨天二十分钟跳了舞。'], answer: 0, say: '玛丽昨天跳了二十分钟舞。', explain: '跳舞 là động từ li hợp: thời lượng chen vào giữa 跳了……舞 (giống 睡了半个小时觉).' },
        { q: '换轮胎___多长时间？', options: ['换了', '了换', '了'], answer: 0, say: '换轮胎换了多长时间？', vi: 'Thay săm mất bao lâu?', explain: 'Động từ có tân ngữ (换轮胎) thì có thể lặp lại động từ: V + tân ngữ + V + 了 + thời lượng.' },
        { q: 'A：你学了多长时间英语？\nB：我从初中开始学习，已经学了十年___。', options: ['了', '吗', '的'], answer: 0, say: '我从初中开始学习，已经学了十年了。', vi: 'Tôi bắt đầu học từ cấp 2, đã học 10 năm rồi.', explain: 'Cuối câu có thêm “了”: việc học vẫn còn tiếp tục đến bây giờ.' },
        { q: '喝了一杯咖啡，我___了。', options: ['不困', '没困', '困不'], answer: 0, say: '喝了一杯咖啡，我不困了。', vi: 'Uống một cốc cà phê, tôi không buồn ngủ nữa. (困 kùn: buồn ngủ)', explain: '“不 + tính từ + 了”: không còn… nữa (trạng thái đã thay đổi).' },
        { q: 'Chọn câu đúng: “Trời nóng lên rồi.”', options: ['天气热了。', '天气热。', '天气没热了。'], answer: 0, say: '天气热了。', explain: '“Tính từ + 了” biểu thị tình huống thay đổi: trước không nóng, giờ nóng rồi.' },
        { q: '从这儿到学校很近，走十分钟___到了。', options: ['就', '才', '还'], answer: 0, say: '从这儿到学校很近，走十分钟就到了。', vi: 'Từ đây đến trường rất gần, đi bộ mười phút là tới.', explain: 'Thời gian + 就 + V: nhấn mạnh thời gian dùng rất ngắn (cách dùng 1). Sau “才” không dùng “了”.' },
        { q: '平时一个钟头就能到，今天我一个半小时___到。', options: ['才', '就', '还'], answer: 0, say: '平时一个钟头就能到，今天我一个半小时才到。', vi: 'Bình thường một tiếng là đến, hôm nay tôi mất một tiếng rưỡi mới đến.', explain: 'Chậm hơn bình thường → “才” (bài 19).' },
        { q: '这件毛衣质量不错，也不贵，___买这件吧。', options: ['就', '才', '还'], answer: 0, say: '这件毛衣质量不错，也不贵，就买这件吧。', vi: 'Cái áo len này chất lượng khá tốt, cũng không đắt, mua cái này luôn đi.', explain: '“就” biểu thị nhấn mạnh, quyết định dứt khoát (cách dùng 2).' },
        { q: '我到宿舍以后，___给妈妈打电话了。', options: ['就', '才', '没'], answer: 0, say: '我到宿舍以后，就给妈妈打电话了。', vi: 'Tôi về đến ký túc xá là gọi điện cho mẹ ngay.', explain: 'Hai việc nối tiếp nhau → “就” (cách dùng 3). “才” và “没” không đi với “了” ở cuối câu như vậy.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: câu trong bài khóa và ví dụ',
      type: 'order',
      items: [
        { prompt: 'Thay săm mất bao lâu?', tiles: ['换', '轮胎', '换', '了', '多长', '时间'], answers: ['换轮胎换了多长时间'], end: '？', vi: 'Thay săm mất bao lâu?' },
        { prompt: 'Xe đạp của tôi bị hỏng, săm bị thủng rồi.', tiles: ['我的', '自行车', '坏了', '轮胎', '破了'], answers: ['我的自行车坏了，轮胎破了'], end: '。', vi: 'Xe đạp của tôi bị hỏng, săm bị thủng rồi.' },
        { prompt: 'Bình thường một tiếng đồng hồ là đến.', tiles: ['平时', '一个', '钟头', '就', '能', '到'], answers: ['平时一个钟头就能到'], end: '。', vi: 'Bình thường một tiếng đồng hồ là đến.' },
        { prompt: 'Nhưng hôm nay tôi đi mất một tiếng rưỡi.', tiles: ['可是', '今天', '我', '花了', '一个半', '小时'], answers: ['可是今天我花了一个半小时', '可是我今天花了一个半小时'], end: '。', vi: 'Nhưng hôm nay tôi đi mất một tiếng rưỡi.' },
        { prompt: 'Bạn học tiếng Anh bao lâu rồi?', tiles: ['你', '学了', '多长时间', '英语'], answers: ['你学了多长时间英语'], end: '？', vi: 'Bạn học tiếng Anh bao lâu rồi?' },
        { prompt: 'Tôi bắt đầu học từ cấp 2, đã học mười năm rồi.', tiles: ['我', '从', '初中', '开始学习', '已经', '学了', '十年', '了'], answers: ['我从初中开始学习，已经学了十年了'], end: '。', vi: 'Tôi bắt đầu học từ cấp 2, đã học mười năm rồi.' },
        { prompt: 'Sắp được nửa năm rồi.', tiles: ['马上', '就', '半年', '了'], answers: ['马上就半年了'], end: '。', vi: 'Sắp được nửa năm rồi.' },
        { prompt: 'Nếu có thời gian thì tôi sẽ đi xem phim.', tiles: ['如果', '有时间', '的话', '我', '就', '去', '看电影'], answers: ['如果有时间的话，我就去看电影'], end: '。', vi: 'Nếu có thời gian thì tôi sẽ đi xem phim.' },
      ],
    },
  ],
  write: '路坏可着事谢口看说马',
}
