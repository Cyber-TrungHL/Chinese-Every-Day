// Bài 28 · 考得怎么样 · Thi cử như thế nào?

const MW = ['门', '道', '个', '本', '种', '节']
const BANK1 = ['放松', '紧张', '难', '慢', '确实', '够']
const BANK2 = ['编', '答', '记', '借', '解决', '帮助', '告诉']

// 绕口令 trang 223: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
// Dòng 4: sách in phiên âm “jǐyú” cho 鲫鱼 (lỗi in, 鲫 đọc là jì); ở đây sửa thành “jìyú”.
const RAOKOULING = [
  ['小徐和小菊，', 'Xiǎo Xú hé Xiǎojú,', 'Tiểu Từ và Tiểu Cúc,'],
  ['渠边下象棋。', 'Qú biān xià xiàngqí.', 'chơi cờ tướng bên bờ mương.'],
  ['跳到渠里去摸鱼，', 'Tiàodào qú li qù mō yú,', 'Nhảy xuống mương mò cá,'],
  ['摸条鲫鱼哄小菊。', 'Mō tiáo jìyú hǒng Xiǎojú.', 'mò được con cá diếc để dỗ Tiểu Cúc.'],
  ['小菊故意气小徐，', 'Xiǎojú gùyì qì Xiǎo Xú,', 'Tiểu Cúc cố ý chọc tức Tiểu Từ:'],
  ['我要继续下象棋。', 'Wǒ yào jìxù xià xiàngqí.', '“Tớ muốn chơi cờ tướng tiếp.”'],
]

export default {
  n: 28,
  goal: 'Nói về chuyện thi cử, ôn tập và cách học chữ Hán; dùng “还 / 再……就……了” (còn / thêm… nữa là…) để nói một thay đổi sắp xảy ra, bổ ngữ trạng thái với “得” (V + O + V + 得 + bổ ngữ) để miêu tả, đánh giá động tác; dùng lượng từ 门, 道 và ôn “对……来说”.',
  // Bài khóa trang 219–220; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 251).
  // Bản dịch của sách chia bài khóa thành 2 đoạn (ngăn bằng “----------”), ở đây là 2 hội thoại.
  // Câu 6 hội thoại 2: bản dịch cuối sách gộp “阅读。汉字太难了！” thành “Đọc hiểu chữ Hán khó quá!”; ở đây tách lại:
  // “阅读” là câu trả lời cho “哪道题你没做？” (phần đọc hiểu), rồi mới đến “汉字太难了！”.
  // Câu 8 hội thoại 2: bản dịch in “nhớ chứ Hán” (lỗi in) → “nhớ chữ Hán”. Câu 9: “câu truyện” (lỗi chính tả) → “câu chuyện”.
  dialogs: [
    {
      scene: 'Trước thư viện, Mary hỏi Trương Hồng về lịch thi; cả hai ôn thi mệt quá, hẹn tối nay đi thư giãn.',
      lines: [
        ['玛丽', '张红，你们什么时候开始考试？', 'Zhāng Hóng, nǐmen shénme shíhou kāishǐ kǎo shì?', 'Trương Hồng, khi nào các bạn bắt đầu thi?'],
        ['张红', '已经开始了，上个星期考了两门，这个星期还有一门就完了。', 'Yǐjīng kāishǐ le, shàng ge xīngqī kǎo le liǎng mén, zhège xīngqī hái yǒu yì mén jiù wán le.', 'Đã bắt đầu rồi, tuần trước thi 2 môn rồi, tuần này còn 1 môn nữa là xong.'],
        ['玛丽', '你们只考三门课，那么少？', 'Nǐmen zhǐ kǎo sān mén kè, nàme shǎo?', 'Các bạn chỉ thi 3 môn, ít thế à?'],
        ['张红', '我们有些课不考试，只写报告。你们什么时候考试？', 'Wǒmen yǒuxiē kè bù kǎo shì, zhǐ xiě bàogào. Nǐmen shénme shíhou kǎo shì?', 'Chúng tôi có một số môn không cần thi, chỉ viết báo cáo. Các bạn bao giờ thi?'],
        ['玛丽', '明天开始。现在我每天复习，看书看得头疼，都快累死了。', 'Míngtiān kāishǐ. Xiànzài wǒ měi tiān fùxí, kàn shū kàn de tóu téng, dōu kuài lèisǐ le.', 'Mai bắt đầu. Bây giờ tôi mỗi ngày ôn tập, đọc sách đến đau đầu, sắp mệt chết rồi.'],
        ['张红', '是啊，我也是。今天晚上去放松一下儿，怎么样？', 'Shì a, wǒ yě shì. Jīntiān wǎnshang qù fàngsōng yíxiàr, zěnmeyàng?', 'Đúng vậy, tôi cũng thế. Tối nay đi thả lỏng một chút, thế nào?'],
        ['玛丽', '好吧！一个朋友告诉我，太紧张的话，学习效果也不好。', 'Hǎo ba! Yí ge péngyou gàosu wǒ, tài jǐnzhāng dehuà, xuéxí xiàoguǒ yě bù hǎo.', 'Được thôi! Một người bạn nói với tôi, nếu căng thẳng quá, hiệu quả học tập cũng không tốt.'],
        ['张红', '对呀！会学习，也要会休息，对吧？', 'Duì ya! Huì xuéxí, yě yào huì xiūxi, duì ba?', 'Đúng rồi, biết học, cũng phải biết nghỉ ngơi, đúng không?'],
      ],
      questions: [
        { q: '这个星期张红还有几门考试？', vi: 'Tuần này Trương Hồng còn mấy môn thi?', options: ['一门', '两门', '三门'], answer: 0, explain: 'Trương Hồng nói: 上个星期考了两门，这个星期还有一门就完了。 (tổng cộng 3 môn)' },
        { q: '张红她们为什么只考三门课？', vi: 'Vì sao lớp Trương Hồng chỉ thi 3 môn?', options: ['有些课不考试，只写报告', '有些课已经考完了', '她们只有三门课'], answer: 0, explain: 'Trương Hồng: 我们有些课不考试，只写报告。' },
        { q: 'Vì sao hai người hẹn tối nay đi thư giãn?', options: ['Ôn tập đến đau đầu, mệt lắm rồi; căng thẳng quá thì học cũng không hiệu quả.', 'Hai người đã thi xong hết rồi.', 'Mary không muốn ôn tập nữa, ngày mai cô ấy không thi.'], answer: 0, explain: 'Mary: 看书看得头疼，都快累死了。……太紧张的话，学习效果也不好。' },
      ],
    },
    {
      scene: 'Sau buổi thi, Trương Hồng hỏi Mary thi thế nào; Mary thấy chữ Hán khó, Trương Hồng cho mượn sách truyện chữ Hán.',
      lines: [
        ['张红', '玛丽，考试考得怎么样？', 'Mǎlì, kǎo shì kǎo de zěnmeyàng?', 'Mary, thi cử thế nào rồi?'],
        ['玛丽', '考得不太好，有两个生词忘了怎么写，一道题没答对，还有一道题没有做。', 'Kǎo de bú tài hǎo, yǒu liǎng ge shēngcí wàng le zěnme xiě, yí dào tí méi dáduì, hái yǒu yí dào tí méiyǒu zuò.', 'Thi không tốt lắm, có 2 từ mới không nhớ viết như thế nào, có một câu trả lời không đúng, còn một câu chưa làm.'],
        ['张红', '是吗？为什么？', 'Shì ma? Wèi shénme?', 'Thế à? Tại sao thế?'],
        ['玛丽', '时间不够了。', 'Shíjiān bú gòu le.', 'Thời gian không đủ.'],
        ['张红', '哪道题你没做？', 'Nǎ dào tí nǐ méi zuò?', 'Bạn chưa làm phần nào?'],
        ['玛丽', '阅读。汉字太难了！我看汉字看得很慢，写汉字也写得很慢。', 'Yuèdú. Hànzì tài nán le! Wǒ kàn Hànzì kàn de hěn màn, xiě Hànzì yě xiě de hěn màn.', 'Phần đọc hiểu. Chữ Hán khó quá! Tôi đọc chữ Hán rất chậm, viết chữ Hán cũng rất chậm.'],
        ['张红', '对欧美人来说，汉字确实有点儿难。', 'Duì Ōu-Měi rén lái shuō, Hànzì quèshí yǒudiǎnr nán.', 'Đối với người Âu Mỹ mà nói, chữ Hán quả thực hơi khó.'],
        ['玛丽', '你有什么记汉字的好方法吗？', 'Nǐ yǒu shénme jì Hànzì de hǎo fāngfǎ ma?', 'Bạn có phương pháp nào tốt để nhớ chữ Hán không?'],
        ['张红', '我有一本给留学生编的汉字故事书，你想看吗？', 'Wǒ yǒu yì běn gěi liúxuéshēng biān de Hànzì gùshi shū, nǐ xiǎng kàn ma?', 'Tôi có một quyển sách câu chuyện chữ Hán biên tập cho du học sinh, bạn muốn đọc không?'],
        ['玛丽', '好啊，借给我看看吧，也许有帮助。', 'Hǎo a, jiè gěi wǒ kànkan ba, yěxǔ yǒu bāngzhù.', 'Tốt quá, cho tôi mượn đọc nhé, chắc sẽ hữu dụng.'],
        ['张红', '别担心，你一定能解决这个问题。', 'Bié dān xīn, nǐ yídìng néng jiějué zhège wèntí.', 'Đừng lo lắng, bạn nhất định có thể giải quyết được vấn đề này.'],
      ],
      questions: [
        { q: '玛丽考得怎么样？', vi: 'Mary thi thế nào?', options: ['考得不太好，一道题没答对，还有一道题没有做', '考得很好，题都答对了', '考得不太好，三道题没有做'], answer: 0 },
        { q: '玛丽哪道题没做？为什么？', vi: 'Mary chưa làm câu nào? Vì sao?', options: ['阅读，因为时间不够了', '阅读，因为她不会做', '写汉字，因为时间不够了'], answer: 0, explain: 'Mary nói: 时间不够了。……阅读。她看汉字看得很慢。' },
        { q: '张红怎么帮助玛丽？', vi: 'Trương Hồng giúp Mary thế nào?', options: ['借给她一本给留学生编的汉字故事书', '告诉她考试的题', '帮她写报告'], answer: 0, explain: 'Trương Hồng: 我有一本给留学生编的汉字故事书，你想看吗？' },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 221–222 (30 từ). 为什么, 担心 sách không ghi từ loại.
  // 题: cột Hán Việt của sách in “thí” (lỗi in, “thí” là âm của 试); âm Hán Việt của 题 là “đề”, ở đây sửa thành “đề”.
  vocab: [
    ['星期', 'xīngqī', 'n.', 'tinh kỳ', 'tuần lễ'],
    ['门', 'mén', 'mw.', 'môn', 'môn học (lượng từ)'],
    ['完', 'wán', 'v.', 'hoàn', 'hết, xong, kết thúc'],
    ['有些', 'yǒuxiē', 'pron.', 'hữu ta', 'một số, một vài'],
    ['报告', 'bàogào', 'n.', 'báo cáo', 'báo cáo'],
    ['得', 'de', 'part.', 'đắc', 'trợ từ kết cấu'],
    ['放松', 'fàngsōng', 'v.', 'phóng tùng', 'thả lỏng, thư giãn'],
    ['告诉', 'gàosu', 'v.', 'cáo tố', 'bảo, nói, báo cho'],
    ['紧张', 'jǐnzhāng', 'adj.', 'khẩn trương', 'căng thẳng, hồi hộp'],
    ['效果', 'xiàoguǒ', 'n.', 'hiệu quả', 'hiệu quả'],
    ['呀', 'ya', 'part.', 'nha', 'a, ô (trợ từ ngữ khí)'],
    ['道', 'dào', 'mw.', 'đạo', 'đề, câu (lượng từ)'],
    ['题', 'tí', 'n.', 'đề', 'đề thi, câu hỏi'],
    ['答', 'dá', 'v.', 'đáp', 'trả lời'],
    ['为什么', 'wèi shénme', '', 'vị thập ma', 'tại sao, vì sao'],
    ['够', 'gòu', 'v.', 'cấu', 'đủ'],
    ['阅读', 'yuèdú', 'v.', 'duyệt độc', 'đọc hiểu'],
    ['汉字', 'Hànzì', 'n.', 'Hán tự', 'chữ Hán'],
    ['难', 'nán', 'adj.', 'nan', 'khó'],
    ['慢', 'màn', 'adj.', 'mạn', 'chậm'],
    ['确实', 'quèshí', 'adv.', 'xác thực', 'thực sự'],
    ['记', 'jì', 'v.', 'ký', 'nhớ, ghi nhớ'],
    ['方法', 'fāngfǎ', 'n.', 'phương pháp', 'phương pháp'],
    ['编', 'biān', 'v.', 'biên', 'biên soạn'],
    ['故事', 'gùshi', 'n.', 'cố sự', 'câu chuyện'],
    ['借', 'jiè', 'v.', 'tá', 'mượn, vay'],
    ['也许', 'yěxǔ', 'adv.', 'dã hứa', 'có lẽ'],
    ['帮助', 'bāngzhù', 'v.', 'bang trợ', 'giúp đỡ'],
    ['担心', 'dān xīn', '', 'đảm tâm', 'lo lắng'],
    ['解决', 'jiějué', 'v.', 'giải quyết', 'giải quyết'],
  ],
  names: [['欧美', 'Ōu-Měi', 'Châu Âu và Châu Mỹ']],
  // Bài này không có 注释 (chú thích). Điểm ngữ pháp theo đúng sách (trang 222–223). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '还 / 再……就……了',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: 'Còn / thêm… nữa là… rồi',
      key: [['这个星期还有一门就完了。', 'Zhège xīngqī hái yǒu yì mén jiù wán le.', 'Tuần này còn 1 môn nữa là xong.']],
      note: '“还 / 再……就……了” biểu thị sắp phát sinh thay đổi.',
      ex: [
        ['北京大学就在前边，还有五分钟就到了。', 'Běijīng Dàxué jiù zài qiánbian, hái yǒu wǔ fēnzhōng jiù dào le.', 'Đại học Bắc Kinh ở ngay phía trước, còn 5 phút nữa là đến rồi. (前边 qiánbian: phía trước)'],
        ['还差两分钟就到八点了。', 'Hái chà liǎng fēnzhōng jiù dào bā diǎn le.', 'Còn thiếu 2 phút nữa là đến 8 giờ. (差 chà: thiếu, kém — như 差五分八点 ở bài 6)'],
        ['我再吃一个就饱了。', 'Wǒ zài chī yí ge jiù bǎo le.', 'Tôi ăn thêm một cái nữa là no rồi. (饱 bǎo: no)'],
        ['他再写一个贺卡就写完了。', 'Tā zài xiě yí ge hèkǎ jiù xiěwán le.', 'Anh ấy viết thêm một tấm thiệp nữa là viết xong rồi. (贺卡 hèkǎ: thiệp chúc mừng)'],
      ],
      tip: '“还 + 有 / 差 + số lượng” nói phần còn lại (còn… nữa): 还有一门, 还有五分钟, 还差两分钟. “再 + động từ + số lượng” nói việc làm thêm (thêm… nữa): 再吃一个, 再写一个贺卡. Vế sau “就……了” cho biết sự thay đổi sắp đến (là… rồi): 就完了, 就到了, 就饱了. “就” đứng ngay trước động từ của vế sau. Tiếng Việt thường nói “còn … nữa là …”, “… thêm … nữa là … rồi”.',
    },
    {
      zh: '带“得”的状态补语',
      title: 'Bổ ngữ trạng thái “得”',
      // Sách có hai đoạn ● ▲: đoạn đầu (kèm bảng S · V · O · V · 得 · Comp) và đoạn sau (kèm ví dụ ①–③).
      // Ba câu ● của hai đoạn gộp vào key; mỗi đoạn ▲ là một phần (parts). Các hàng của bảng là ví dụ của phần (1).
      key: [
        ['考试考得怎么样？', 'Kǎo shì kǎo de zěnmeyàng?', 'Thi cử thế nào rồi?'],
        ['我看汉字看得很慢，写汉字也写得很慢。', 'Wǒ kàn Hànzì kàn de hěn màn, xiě Hànzì yě xiě de hěn màn.', 'Tôi đọc chữ Hán rất chậm, viết chữ Hán cũng rất chậm.'],
        ['我看书看得头疼。', 'Wǒ kàn shū kàn de tóu téng.', 'Tôi đọc sách đến đau đầu.'],
      ],
      // Công thức lấy theo dòng tiêu đề của bảng trong sách.
      pattern: 'S + V + O + V + 得 + Comp',
      parts: [
        {
          zh: '用在动词后，表示动作的状态或对动作进行评价。如果宾语和补语同时出现，就得重复动词。',
          vi: 'Dùng sau động từ, biểu thị trạng thái của động tác hoặc tiến hành đánh giá (mức độ, hiệu quả) của hành động. Khi trong câu cùng xuất hiện tân ngữ và bổ ngữ, động từ cần được lặp lại.',
          ex: [
            ['我看汉字看得很慢。', 'Wǒ kàn Hànzì kàn de hěn màn.', 'Tôi đọc chữ Hán rất chậm.'],
            ['他洗衣服洗得不干净。', 'Tā xǐ yīfu xǐ de bù gānjìng.', 'Anh ấy giặt quần áo không sạch.'],
            ['他唱歌唱得挺好。', 'Tā chàng gē chàng de tǐng hǎo.', 'Anh ấy hát khá hay.'],
            ['她说汉语说得不太快。', 'Tā shuō Hànyǔ shuō de bú tài kuài.', 'Cô ấy nói tiếng Trung không nhanh lắm.'],
          ],
        },
        {
          zh: '动词后如果带宾语，再有状态补语时，必须在宾语之后、“得”和状态补语前重复动词。',
          vi: 'Nếu sau động từ có tân ngữ và bổ ngữ trạng thái, thì bắt buộc phải đặt bổ ngữ sau tân ngữ và phải lặp lại động từ trước khi thêm “得” và bổ ngữ.',
          ex: [
            ['我看书看得头疼。', 'Wǒ kàn shū kàn de tóu téng.', 'Tôi đọc sách đến đau cả đầu.'],
            ['她写字写得手疼。', 'Tā xiě zì xiě de shǒu téng.', 'Cô ấy viết chữ đến đau cả tay. (手 shǒu: tay)'],
            ['他喝酒喝得肚子不舒服。', 'Tā hē jiǔ hē de dùzi bù shūfu.', 'Anh ấy uống rượu đến mức bụng khó chịu. (肚子 dùzi: bụng)'],
          ],
        },
      ],
      tip: '“得” ở đây đọc nhẹ là “de”, khác “得 děi” (phải) ở bài 18, 25. Không có tân ngữ thì bổ ngữ đứng ngay sau “V + 得”: 考得不太好, 你走得太慢了. Có tân ngữ thì lặp lại động từ: 看汉字看得很慢 (không nói 看汉字得很慢, 看得汉字很慢). Phủ định đặt trong bổ ngữ: 洗得不干净, 说得不太快 (không nói 不洗得干净). Hỏi: V + 得 + 怎么样？ (考试考得怎么样？). Bổ ngữ có thể là tính từ (很慢, 挺好) hoặc một cụm nói kết quả, mức độ (头疼, 手疼, 肚子不舒服) — tiếng Việt thường dịch “… đến (mức) …”.',
    },
  ],
  // Sách không có phần 朗读 từ / âm tiết ở bài này. `sounds` lấy các từ trong bài vè (绕口令) trang 223,
  // chỉ dùng cho phần luyện nghe mở rộng (j · q · x với ü và i); nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['Xiǎo Xú', '小徐', 'Tiểu Từ (tên người)'], ['Xiǎojú', '小菊', 'Tiểu Cúc (tên người)'], ['qú', '渠', 'con mương, kênh dẫn nước'], ['xiàngqí', '象棋', 'cờ tướng'],
      ['mō yú', '摸鱼', 'mò cá, bắt cá'], ['jìyú', '鲫鱼', 'cá diếc'], ['gùyì', '故意', 'cố ý'], ['jìxù', '继续', 'tiếp tục'],
    ],
  },
  // 替换练习 trang 223–224
  subs: [
    {
      lines: ['他{0}{1}得很{2}。'],
      rows: [['看汉字', '看', '慢'], ['吃饭', '吃', '多'], ['写字', '写', '好'], ['骑车', '骑', '快'], ['睡觉', '睡', '早'], ['唱歌', '唱', '好']],
      note: '吃饭 chī fàn: ăn cơm · 骑车 qí chē: đi xe đạp · 唱歌 chàng gē: hát. Có tân ngữ nên lặp lại động từ: 他吃饭吃得很多 (anh ấy ăn rất nhiều).',
    },
    {
      lines: ['{0}{1}得{2}。'],
      rows: [['写字', '写', '手疼'], ['爬山', '爬', '累极了'], ['喝酒', '喝', '想吐'], ['睡觉', '睡', '头疼'], ['看书', '看', '眼睛不舒服']],
      note: 'Sách chú thích ngay trong bảng: 眼睛 (yǎnjing): đôi mắt. 爬山 pá shān: leo núi · 累极了 lèi jí le: mệt vô cùng · 想吐 xiǎng tù: buồn nôn · 手 shǒu: tay. Bổ ngữ ở đây nói kết quả, mức độ: 爬山爬得累极了 = leo núi đến mệt rã rời.',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 223,
      parts: [
        { zh: '绕口令', vi: 'Bài vè', kind: 'read', sentences: RAOKOULING },
      ],
      note: 'Ghi chú thêm (ngoài sách): bài vè luyện j · q · x đi với ü và i. Sau j, q, x, y, chữ “ü” bỏ hai chấm nhưng vẫn đọc là ü: Xú, jú, qú, yú, xù; so sánh với jì, qí, qì, xià, xiàng.',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 223, kind: 'subs' },
    {
      n: '三', zh: '量词填空', vi: 'Điền lượng từ vào chỗ trống', page: 224, sets: ['mw'],
      note: 'Sách chỉ in chỗ trống (一（ ）课 …), không cho sẵn lượng từ; ở đây có sẵn 6 lượng từ để chọn.',
    },
    {
      n: '四', zh: '写出下列词语的反义词', vi: 'Viết từ trái nghĩa của các từ sau', page: 224, sets: ['antonym'],
      note: 'Sách để trống để người học tự viết; ở đây mỗi câu chọn 1 trong 3 từ.',
    },
    { n: '五', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 224, sets: ['fill1', 'fill2'] },
    {
      n: '六', zh: '用“对……来说”回答问题', vi: 'Dùng “对 ... 来说” trả lời câu hỏi', page: 225, kind: 'speak',
      tip: 'Trả lời từng câu hỏi cho cả Mary và Nakamura bằng “对 + người + 来说，……” (bài 18), dựa vào những gì bạn biết về hai người (Mary là người Canada, đọc và viết chữ Hán chậm; Nakamura là người Nhật; bài 25: Mary ngày nào cũng chạy bộ). Nói (hoặc viết vào vở) rồi mở câu gợi ý để so.',
      note: 'Sách in bảng: cột “问题” (câu hỏi) có 4 câu; cột “人物” (nhân vật) chia hai cột 玛丽 và 中村, các ô để trống cho người học tự điền.',
      prompts: [
        ['打一小时太极拳累不累？', 'Dǎ yì xiǎoshí tàijíquán lèi bu lèi?', 'Đánh Thái cực quyền một tiếng có mệt không?'],
        ['写汉字难不难？', 'Xiě Hànzì nán bu nán?', 'Viết chữ Hán có khó không?'],
        ['做饭累不累？', 'Zuò fàn lèi bu lèi?', 'Nấu cơm có mệt không?'],
        ['八点起床早吗？', 'Bā diǎn qǐ chuáng zǎo ma?', 'Tám giờ dậy có sớm không?'],
      ],
      model: [
        ['对玛丽来说，打一小时太极拳不累，她每天都跑步。', 'Duì Mǎlì lái shuō, dǎ yì xiǎoshí tàijíquán bú lèi, tā měi tiān dōu pǎo bù.', 'Đối với Mary mà nói, đánh Thái cực quyền một tiếng không mệt, ngày nào cô ấy cũng chạy bộ.'],
        ['对中村来说，打一小时太极拳有点儿累。', 'Duì Zhōngcūn lái shuō, dǎ yì xiǎoshí tàijíquán yǒudiǎnr lèi.', 'Đối với Nakamura mà nói, đánh Thái cực quyền một tiếng hơi mệt.'],
        ['对玛丽来说，写汉字很难，她写汉字写得很慢。', 'Duì Mǎlì lái shuō, xiě Hànzì hěn nán, tā xiě Hànzì xiě de hěn màn.', 'Đối với Mary mà nói, viết chữ Hán rất khó, cô ấy viết chữ Hán rất chậm.'],
        ['对中村来说，写汉字不难，日本人也用汉字。', 'Duì Zhōngcūn lái shuō, xiě Hànzì bù nán, Rìběn rén yě yòng Hànzì.', 'Đối với Nakamura mà nói, viết chữ Hán không khó, người Nhật cũng dùng chữ Hán.'],
        ['对玛丽来说，做饭不累，她很喜欢做饭。', 'Duì Mǎlì lái shuō, zuò fàn bú lèi, tā hěn xǐhuan zuò fàn.', 'Đối với Mary mà nói, nấu cơm không mệt, cô ấy rất thích nấu cơm.'],
        ['对中村来说，做饭有点儿累，她常常在食堂吃饭。', 'Duì Zhōngcūn lái shuō, zuò fàn yǒudiǎnr lèi, tā chángcháng zài shítáng chī fàn.', 'Đối với Nakamura mà nói, nấu cơm hơi mệt, cô ấy thường ăn ở nhà ăn.'],
        ['对玛丽来说，八点起床不早，她每天早上六点就起床。', 'Duì Mǎlì lái shuō, bā diǎn qǐ chuáng bù zǎo, tā měi tiān zǎoshang liù diǎn jiù qǐ chuáng.', 'Đối với Mary mà nói, 8 giờ dậy không sớm, sáng nào cô ấy cũng 6 giờ đã dậy.'],
        ['对中村来说，八点起床很早，她喜欢睡懒觉。', 'Duì Zhōngcūn lái shuō, bā diǎn qǐ chuáng hěn zǎo, tā xǐhuan shuì lǎnjiào.', 'Đối với Nakamura mà nói, 8 giờ dậy rất sớm, cô ấy thích ngủ nướng.'],
      ],
    },
    { n: '七', page: 225, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'mw',
      title: 'Điền lượng từ: 门 · 道 · 个 · 本 · 种 · 节',
      type: 'fill',
      items: [
        { q: '一___课', options: MW, answer: '门', also: ['节'], vi: 'một môn học', explain: '“门” là lượng từ của môn học (bài khóa: 你们只考三门课). “一节课” (bài 12) cũng đúng nhưng nghĩa là “một tiết học”.' },
        { q: '一___题', options: MW, answer: '道', vi: 'một câu hỏi, một đề', explain: '“道” là lượng từ của câu hỏi, đề bài (bài khóa: 一道题没答对，还有一道题没有做).' },
        { q: '一___汉字', options: MW, answer: '个', vi: 'một chữ Hán' },
        { q: '一___故事书', options: MW, answer: '本', vi: 'một quyển sách truyện', explain: '“本” là lượng từ của sách, vở (bài khóa: 我有一本给留学生编的汉字故事书).' },
        { q: '一___方法', options: MW, answer: '个', also: ['种'], vi: 'một phương pháp', explain: '“一个方法” và “一种方法” (một loại phương pháp) đều đúng.' },
      ],
    },
    {
      id: 'antonym',
      title: 'Viết từ trái nghĩa',
      type: 'mcq',
      items: [
        { q: '1. 难——___', options: ['容易', '快', '好'], answer: 0, say: '难——容易', vi: 'khó — dễ', explain: '容易 (róngyì): dễ — đã gặp ở bài 14.' },
        { q: '2. 大——___', options: ['小', '少', '多'], answer: 0, say: '大——小', vi: 'to — nhỏ', explain: '“少” là trái nghĩa của “多” (nhiều — ít), không phải của “大”.' },
        { q: '3. 多——___', options: ['少', '小', '好'], answer: 0, say: '多——少', vi: 'nhiều — ít', explain: 'Bài khóa: 你们只考三门课，那么少？' },
        { q: '4. 快——___', options: ['慢', '晚', '难'], answer: 0, say: '快——慢', vi: 'nhanh — chậm', explain: '“慢” là từ mới của bài này: 我看汉字看得很慢. “晚” (muộn) là trái nghĩa của “早”.' },
        { q: '5. 好——___', options: ['坏', '难', '早'], answer: 0, say: '好——坏', vi: 'tốt — xấu, hỏng', explain: '坏 (huài): xấu, hỏng — bài 23: 我的自行车坏了.' },
        { q: '6. 早——___', options: ['晚', '慢', '少'], answer: 0, say: '早——晚', vi: 'sớm — muộn', explain: '晚 (wǎn): muộn — bài 24: 别太晚了.' },
        { q: '7. 对——___', options: ['错', '坏', '难'], answer: 0, say: '对——错', vi: 'đúng — sai', explain: '错 (cuò): sai. Bài khóa: 一道题没答对 (trả lời không đúng) = 一道题答错了 (trả lời sai).' },
        { q: '8. 紧张——___', options: ['放松', '着急', '累'], answer: 0, say: '紧张——放松', vi: 'căng thẳng — thả lỏng', explain: 'Bài khóa: 太紧张的话，学习效果也不好 / 今天晚上去放松一下儿. Cũng có thể dùng “轻松” (qīngsōng: nhẹ nhõm, thoải mái).' },
      ],
    },
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 放松 · 紧张 · 难 · 慢 · 确实 · 够',
      type: 'fill',
      items: [
        { group: '1', q: '快要考试了，同学们都有些___，老师让我们……点儿。', options: BANK1, answer: '紧张', vi: 'Sắp thi rồi, các bạn trong lớp đều hơi căng thẳng…', explain: '“有些” đứng trước tính từ nghĩa là “hơi, có phần” (giống 有点儿): 有些紧张.' },
        { group: '1', q: '快要考试了，同学们都有些紧张，老师让我们___点儿。', options: BANK1, answer: '放松', vi: 'Sắp thi rồi, các bạn trong lớp đều hơi căng thẳng, thầy giáo bảo chúng tôi thả lỏng một chút.', explain: '“放松（一）点儿”: thả lỏng một chút. 紧张 ↔ 放松.' },
        { group: '2', q: '我写字比较慢，时间有点儿不___。', options: BANK1, answer: '够', vi: 'Tôi viết chữ tương đối chậm, thời gian hơi không đủ.', explain: 'Bài khóa: 时间不够了。' },
        { group: '3', q: '你走得太___了，要迟到了。', options: BANK1, answer: '慢', vi: 'Bạn đi chậm quá, sắp muộn rồi.', explain: 'Bổ ngữ trạng thái: 走得太慢了 (V + 得 + bổ ngữ).' },
        { group: '4', q: '这道题太___了，我不会做。', options: BANK1, answer: '难', vi: 'Câu này khó quá, tôi không biết làm.', explain: '“太 + tính từ + 了” (bài 16), như bài khóa: 汉字太难了！' },
        { group: '5', q: '你的问题___很难，老师也不知道。', options: BANK1, answer: '确实', vi: 'Câu hỏi của bạn quả thực rất khó, thầy giáo cũng không biết.', explain: '“确实” là phó từ, đứng trước tính từ / động từ: 确实很难 (bài khóa: 汉字确实有点儿难).' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 编 · 答 · 记 · 借 · 解决 · 帮助 · 告诉',
      type: 'fill',
      items: [
        { group: '1', q: '昨天我在图书馆___了一本书，这本书是刘明老师……的。', options: BANK2, answer: '借', vi: 'Hôm qua tôi mượn một quyển sách ở thư viện…' },
        { group: '1', q: '昨天我在图书馆借了一本书，这本书是刘明老师___的。', options: BANK2, answer: '编', vi: 'Hôm qua tôi mượn một quyển sách ở thư viện, quyển sách này do thầy Lưu Minh biên soạn.', explain: 'Bài khóa: 一本给留学生编的汉字故事书.' },
        { group: '2', q: '这道题太难了，我不会___，你能……我吗？', options: BANK2, answer: '答', vi: 'Câu này khó quá, tôi không biết trả lời…', explain: 'Bài khóa: 一道题没答对.' },
        { group: '2', q: '这道题太难了，我不会答，你能___我吗？', options: BANK2, answer: '帮助', also: ['告诉'], vi: 'Câu này khó quá, tôi không biết trả lời, bạn có thể giúp tôi không?', explain: '“你能告诉我吗？” (bạn nói cho tôi được không?) cũng đúng; nhưng mỗi từ dùng một lần thì “告诉” dành cho câu 3.' },
        { group: '3', q: '中村___了玛丽一个……汉字的好方法。', options: BANK2, answer: '告诉', vi: 'Nakamura đã nói cho Mary một phương pháp hay…', explain: '“告诉 + người + việc”: nói cho ai biết điều gì (bài khóa: 一个朋友告诉我……).' },
        { group: '3', q: '中村告诉了玛丽一个___汉字的好方法。', options: BANK2, answer: '记', vi: 'Nakamura đã nói cho Mary một phương pháp hay để nhớ chữ Hán.', explain: 'Bài khóa: 你有什么记汉字的好方法吗？' },
        { group: '4', q: '你说的这个问题一定能___。', options: BANK2, answer: '解决', vi: 'Vấn đề bạn nói nhất định có thể giải quyết được.', explain: 'Bài khóa: 你一定能解决这个问题。' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: 还 / 再……就……了 · bổ ngữ trạng thái “得”',
      type: 'mcq',
      items: [
        { q: '这个星期___有一门就完了。', options: ['还', '再', '才'], answer: 0, say: '这个星期还有一门就完了。', vi: 'Tuần này còn một môn nữa là xong.', explain: '“还有 + số lượng + 就……了”: còn … nữa là … (phần còn lại).' },
        { q: '我___吃一个就饱了。', options: ['再', '还', '又'], answer: 0, say: '我再吃一个就饱了。', vi: 'Tôi ăn thêm một cái nữa là no rồi.', explain: '“再 + V + số lượng + 就……了”: làm thêm … nữa là …. “又” dùng cho việc đã lặp lại (bài 21), không dùng cho việc sắp làm.' },
        { q: '还差两分钟___到八点了。', options: ['就', '才', '都'], answer: 0, say: '还差两分钟就到八点了。', vi: 'Còn thiếu hai phút nữa là đến 8 giờ.', explain: 'Vế sau dùng “就……了”: sự thay đổi sắp xảy ra.' },
        { q: '北京大学就在前边，还有五分钟就到___。', options: ['了', '的', '吗'], answer: 0, say: '北京大学就在前边，还有五分钟就到了。', vi: 'Đại học Bắc Kinh ở ngay phía trước, còn năm phút nữa là đến rồi.' },
        { q: 'Chọn câu đúng: “Tôi đọc chữ Hán rất chậm.”', options: ['我看汉字看得很慢。', '我看汉字得很慢。', '我看得汉字很慢。'], answer: 0, say: '我看汉字看得很慢。', explain: 'Có tân ngữ (汉字) thì phải lặp lại động từ: V + O + V + 得 + bổ ngữ.' },
        { q: 'A：考试考得怎么样？\nB：考___不太好。', options: ['得', '的', '了'], answer: 0, say: '考得不太好。', vi: 'Thi không tốt lắm.', explain: 'Không có tân ngữ: V + 得 + bổ ngữ (考得不太好).' },
        { q: 'Chọn câu đúng: “Anh ấy giặt quần áo không sạch.”', options: ['他洗衣服洗得不干净。', '他洗衣服不洗得干净。', '他不洗衣服洗得干净。'], answer: 0, say: '他洗衣服洗得不干净。', explain: 'Phủ định đặt trong bổ ngữ: V + 得 + 不 + tính từ.' },
        { q: 'A：他唱歌唱得怎么样？\nB：______', options: ['他唱歌唱得挺好。', '他唱歌挺好得。', '他唱得歌挺好。'], answer: 0, say: '他唱歌唱得挺好。', vi: 'Anh ấy hát khá hay.', explain: 'Hỏi bằng “V + 得 + 怎么样？”, trả lời bằng “V + O + V + 得 + bổ ngữ”.' },
        { q: 'Chọn câu đúng: “Cô ấy viết chữ đến đau cả tay.”', options: ['她写字写得手疼。', '她写字得手疼。', '她写得字手疼。'], answer: 0, say: '她写字写得手疼。', explain: 'Bổ ngữ có thể là một cụm nói kết quả, mức độ (手疼); động từ vẫn phải lặp lại sau tân ngữ.' },
        { q: '我有一本给留学生编___汉字故事书。', options: ['的', '得', '了'], answer: 0, say: '我有一本给留学生编的汉字故事书。', vi: 'Tôi có một quyển sách truyện chữ Hán biên soạn cho du học sinh.', explain: '“的” nối định ngữ (给留学生编) với danh từ (汉字故事书); “得” đứng sau động từ, nối với bổ ngữ trạng thái.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: câu trong bài khóa và ví dụ',
      type: 'order',
      items: [
        { prompt: 'Tuần này còn một môn nữa là xong.', tiles: ['这个星期', '还有', '一门', '就', '完了'], answers: ['这个星期还有一门就完了'], end: '。', vi: 'Tuần này còn một môn nữa là xong.' },
        { prompt: 'Thi cử thế nào rồi?', tiles: ['考试', '考得', '怎么样'], answers: ['考试考得怎么样'], end: '？', vi: 'Thi cử thế nào rồi?' },
        { prompt: 'Tôi đọc sách đến đau đầu.', tiles: ['我', '看书', '看得', '头疼'], answers: ['我看书看得头疼'], end: '。', vi: 'Tôi đọc sách đến đau đầu.' },
        { prompt: 'Tôi đọc chữ Hán rất chậm, viết chữ Hán cũng rất chậm.', tiles: ['我', '看汉字', '看得很慢', '写汉字', '也', '写得', '很慢'], answers: ['我看汉字看得很慢，写汉字也写得很慢'], end: '。', vi: 'Tôi đọc chữ Hán rất chậm, viết chữ Hán cũng rất chậm.' },
        { prompt: 'Đối với người Âu Mỹ mà nói, chữ Hán quả thực hơi khó.', tiles: ['对', '欧美人', '来说', '汉字', '确实', '有点儿', '难'], answers: ['对欧美人来说，汉字确实有点儿难'], end: '。', vi: 'Đối với người Âu Mỹ mà nói, chữ Hán quả thực hơi khó.' },
        { prompt: 'Bạn có phương pháp nào tốt để nhớ chữ Hán không?', tiles: ['你', '有', '什么', '记汉字', '的', '好方法', '吗'], answers: ['你有什么记汉字的好方法吗'], end: '？', vi: 'Bạn có phương pháp nào tốt để nhớ chữ Hán không?' },
        { prompt: 'Tôi ăn thêm một cái nữa là no rồi.', tiles: ['我', '再', '吃', '一个', '就', '饱了'], answers: ['我再吃一个就饱了'], end: '。', vi: 'Tôi ăn thêm một cái nữa là no rồi.' },
        { prompt: 'Còn thiếu hai phút nữa là đến 8 giờ.', tiles: ['还差', '两分钟', '就', '到', '八点', '了'], answers: ['还差两分钟就到八点了'], end: '。', vi: 'Còn thiếu hai phút nữa là đến 8 giờ.' },
      ],
    },
  ],
  write: '写现告诉答难记借助能',
}
