// Bài 11 · 北京的冬天比较冷 · Mùa đông ở Bắc Kinh tương đối lạnh
export default {
  n: 11,
  goal: 'Hỏi và nói về thời tiết, nhiệt độ, các mùa trong năm bằng “怎么样”, “不 A 不 B” và câu vị ngữ tính từ (很 / 比较 / 不太 / 最 + tính từ); nói mình thích mùa nào.',
  // Bài khóa trang 102–103; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 243), tên “David” ghi là Đại Vệ như các bài trước.
  // Sách dịch “最冷差不多零下十五度” là “lạnh nhất tầm dưới 15 độ C”, tức là khoảng âm 15 độ (−15°C).
  dialogs: [
    {
      scene: 'Mary hỏi Nakamura về thời tiết hôm nay và ngày mai.',
      lines: [
        ['玛丽', '今天的天气怎么样？', 'Jīntiān de tiānqì zěnmeyàng?', 'Hôm nay thời tiết thế nào?'],
        ['中村', '不太好，有风，下午还有雨。', 'Bú tài hǎo, yǒu fēng, xiàwǔ hái yǒu yǔ.', 'Không tốt lắm, có gió, chiều còn có mưa.'],
        ['玛丽', '冷吗？', 'Lěng ma?', 'Lạnh không?'],
        ['中村', '不冷，二十度。', 'Bù lěng, èrshí dù.', 'Không lạnh, 20 độ.'],
        ['玛丽', '明天呢？', 'Míngtiān ne?', 'Ngày mai thì sao?'],
        ['中村', '明天是晴天。', 'Míngtiān shì qíngtiān.', 'Ngày mai trời nắng.'],
      ],
      questions: [
        { q: '今天的天气怎么样？', vi: 'Hôm nay thời tiết thế nào?', options: ['很好，是晴天。', '不太好，有风，下午还有雨。', '很冷，下雪。'], answer: 1 },
        { q: '今天冷吗？', vi: 'Hôm nay có lạnh không?', options: ['很冷，零下十五度。', '不冷，二十度。', '比较冷，零度。'], answer: 1 },
        { q: '明天的天气怎么样？', vi: 'Thời tiết ngày mai thế nào?', options: ['明天是晴天。', '明天有雨。', '明天有风。'], answer: 0 },
      ],
    },
    {
      scene: 'Đại Vệ hỏi thầy Lưu về thời tiết các mùa ở Bắc Kinh.',
      lines: [
        ['大卫', '老师，北京秋天的天气怎么样？', 'Lǎoshī, Běijīng qiūtiān de tiānqì zěnmeyàng?', 'Thầy ơi, thời tiết mùa thu ở Bắc Kinh như thế nào ạ?'],
        ['刘老师', '北京的秋天不冷不热，很舒服，是最好的季节。', 'Běijīng de qiūtiān bù lěng bú rè, hěn shūfu, shì zuì hǎo de jìjié.', 'Mùa thu ở Bắc Kinh không nóng không lạnh, rất dễ chịu, là mùa đẹp nhất trong năm.'],
        ['大卫', '冬天呢？听说北京的冬天很冷，是吗？', 'Dōngtiān ne? Tīngshuō Běijīng de dōngtiān hěn lěng, shì ma?', 'Mùa đông thì sao ạ? Nghe nói mùa đông ở Bắc Kinh rất lạnh, có đúng không ạ?'],
        ['刘老师', '对，北京的冬天比较冷，最冷差不多零下十五度。', 'Duì, Běijīng de dōngtiān bǐjiào lěng, zuì lěng chàbuduō língxià shíwǔ dù.', 'Đúng vậy, mùa đông ở Bắc Kinh khá lạnh, lạnh nhất tầm dưới 15 độ C.'],
        ['大卫', '常常下雪吗？', 'Chángcháng xià xuě ma?', 'Thường có tuyết rơi không ạ?'],
        ['刘老师', '不常下雪。大卫，你最喜欢哪个季节？', 'Bù cháng xià xuě. Dàwèi, nǐ zuì xǐhuan nǎge jìjié?', 'Không thường có tuyết rơi. Đại Vệ, em thích nhất mùa nào?'],
        ['大卫', '我喜欢夏天，我的爱好是游泳。老师，您呢？', 'Wǒ xǐhuan xiàtiān, wǒ de àihào shì yóu yǒng. Lǎoshī, nín ne?', 'Em thích mùa hè, sở thích của em là bơi lội. Thầy ơi, thầy thì sao ạ?'],
        ['刘老师', '我喜欢春天。', 'Wǒ xǐhuan chūntiān.', 'Thầy thích mùa xuân.'],
      ],
      questions: [
        { q: '北京的秋天怎么样？', vi: 'Mùa thu ở Bắc Kinh thế nào?', options: ['很冷，常常下雪。', '不冷不热，很舒服。', '很热，常常下雨。'], answer: 1 },
        { q: '北京的冬天最冷差不多多少度？', vi: 'Mùa đông ở Bắc Kinh lạnh nhất khoảng bao nhiêu độ?', options: ['零下五度', '零下十五度', '十五度'], answer: 1, explain: '零下十五度 = âm 15 độ (−15°C); “零下” là dưới 0°C.' },
        { q: '大卫最喜欢哪个季节？', vi: 'Đại Vệ thích nhất mùa nào?', options: ['春天', '夏天', '秋天'], answer: 1, explain: 'Đại Vệ thích mùa hè vì sở thích của bạn ấy là bơi lội; thầy Lưu thì thích mùa xuân.' },
      ],
    },
  ],
  // Từ mới trang 103–104.
  vocab: [
    ['天气', 'tiānqì', 'n.', 'thiên khí', 'thời tiết'],
    ['怎么样', 'zěnmeyàng', 'pron.', 'chẩm ma dạng', 'như thế nào'],
    ['不太', 'bú tài', '', 'bất thái', 'không... quá, không... lắm'],
    ['风', 'fēng', 'n.', 'phong', 'gió'],
    ['雨', 'yǔ', 'n.', 'vũ', 'mưa'],
    ['冷', 'lěng', 'adj.', 'lãnh', 'lạnh'],
    ['度', 'dù', 'mw.', 'độ', 'độ'],
    ['晴天', 'qíngtiān', 'n.', 'tình thiên', 'trời nắng'],
    ['秋天', 'qiūtiān', 'n.', 'thu thiên', 'mùa thu'],
    ['热', 'rè', 'adj.', 'nhiệt', 'nóng'],
    ['舒服', 'shūfu', 'adj.', 'thư phục', 'thoải mái, dễ chịu'],
    ['最', 'zuì', 'adv.', 'tối', 'nhất'],
    ['季节', 'jìjié', 'n.', 'quý tiết', 'mùa'],
    ['冬天', 'dōngtiān', 'n.', 'đông thiên', 'mùa đông'],
    ['比较', 'bǐjiào', 'adv.', 'tỉ giảo', 'tương đối, khá'],
    ['差不多', 'chàbuduō', 'adv.', 'sai bất đa', 'gần như, xấp xỉ'],
    ['零下', 'língxià', 'n.', 'linh hạ', 'dưới 0°C'],
    ['常常', 'chángcháng', 'adv.', 'thường thường', 'thường, thường xuyên'],
    ['下', 'xià', 'v.', 'hạ', 'xuống, rơi xuống'],
    ['雪', 'xuě', 'n.', 'tuyết', 'tuyết'],
    ['常', 'cháng', 'adv.', 'thường', 'thường thường'],
    ['喜欢', 'xǐhuan', 'v.', 'hỷ hoan', 'thích, yêu thích'],
    ['夏天', 'xiàtiān', 'n.', 'hạ thiên', 'mùa hè'],
    ['爱好', 'àihào', 'n.', 'ái hiếu', 'yêu thích, sở thích'],
    ['游泳', 'yóu yǒng', '', 'du vĩnh', 'bơi lội'],
    ['春天', 'chūntiān', 'n.', 'xuân thiên', 'mùa xuân'],
  ],
  names: [
    ['北京', 'Běijīng', 'Bắc Kinh (thủ đô của Trung Quốc)'],
  ],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 104–106). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có bản dịch; nghĩa tiếng Việt do trang web soạn. Chú giải từ mới in trong ví dụ (身体, 大, 晚, 慢) ghi ở cột tiếng Việt.
  notes: [
    {
      zh: '二十度',
      title: '20°C',
      body: 'Trong tiếng Trung đơn vị được sử dụng để chỉ nhiệt độ là °C, không phải độ F.',
      exLabel: 'Trong bài khóa',
      ex: [['不冷，二十度。', 'Bù lěng, èrshí dù.', 'Không lạnh, 20 độ.']],
      tip: 'Nhiệt độ dưới 0°C thì thêm “零下” (língxià) phía trước: 零下十五度 = −15°C (âm 15 độ). 0°C đọc là 零度 (líng dù).',
    },
  ],
  grammar: [
    {
      zh: '怎么样',
      title: 'Như thế nào',
      key: [['今天的天气怎么样？', 'Jīntiān de tiānqì zěnmeyàng?', 'Hôm nay thời tiết thế nào?']],
      note: '“怎么样” đặt ở cuối câu, dùng để hỏi tình hình thời tiết, sức khỏe, học tập...',
      ex: [
        ['北京秋天的天气怎么样？', 'Běijīng qiūtiān de tiānqì zěnmeyàng?', 'Thời tiết mùa thu ở Bắc Kinh thế nào?'],
        ['爷爷的身体怎么样？', 'Yéye de shēntǐ zěnmeyàng?', 'Sức khỏe của ông nội thế nào? (身体 shēntǐ: cơ thể, sức khỏe)'],
        ['北京大学的留学生宿舍怎么样？', 'Běijīng Dàxué de liúxuéshēng sùshè zěnmeyàng?', 'Ký túc xá du học sinh của Đại học Bắc Kinh thế nào?'],
      ],
      tip: 'Câu đã có “怎么样” thì cuối câu không thêm “吗” (không nói 天气怎么样吗？). Trả lời bằng tính từ, thường có phó từ mức độ đứng trước: 很好, 不太好, 比较冷…',
    },
    {
      zh: '不 A 不 B',
      title: 'Không A không B',
      key: [['北京的秋天不冷不热，很舒服，是最好的季节。', 'Běijīng de qiūtiān bù lěng bú rè, hěn shūfu, shì zuì hǎo de jìjié.', 'Mùa thu ở Bắc Kinh không nóng không lạnh, rất dễ chịu, là mùa đẹp nhất trong năm.']],
      note: '“不 A 不 B” biểu thị mức độ vừa phải, A và B là những tính từ trái nghĩa.',
      ex: [
        ['不大不小', 'bú dà bù xiǎo', 'không to không nhỏ, vừa vặn (大 dà: to, lớn)'],
        ['不早不晚', 'bù zǎo bù wǎn', 'không sớm không muộn, vừa đúng lúc (晚 wǎn: muộn)'],
        ['不快不慢', 'bú kuài bú màn', 'không nhanh không chậm, vừa phải (慢 màn: chậm)'],
      ],
      tip: '“不” đứng trước âm tiết thanh 4 thì đọc thành “bú”: 不热 bú rè, 不大 bú dà, 不快不慢 bú kuài bú màn; trước thanh 1, 2, 3 vẫn đọc “bù”: 不冷 bù lěng, 不早 bù zǎo.',
    },
    {
      zh: '形容词谓语',
      title: 'Vị ngữ tính từ',
      key: [['听说北京的冬天很冷。', 'Tīngshuō Běijīng de dōngtiān hěn lěng.', 'Nghe nói mùa đông ở Bắc Kinh rất lạnh.']],
      // Sách có hai đoạn ▲: đoạn đầu cho ví dụ ①–④, đoạn sau cho ví dụ ⑤–⑥.
      parts: [
        {
          zh: '汉语中的形容词做谓语时，不需要用“是”。',
          vi: 'Trong tiếng Trung, khi tính từ làm vị ngữ, không cần thêm “是”.',
          ex: [
            ['那个学校的留学生很多。', 'Nàge xuéxiào de liúxuéshēng hěn duō.', 'Du học sinh của trường đó rất đông.'],
            ['北京的冬天比较冷。', 'Běijīng de dōngtiān bǐjiào lěng.', 'Mùa đông ở Bắc Kinh tương đối lạnh.'],
            ['今天的天气不太舒服。', 'Jīntiān de tiānqì bú tài shūfu.', 'Thời tiết hôm nay không dễ chịu lắm.'],
            ['这个电影很有名。', 'Zhège diànyǐng hěn yǒumíng.', 'Bộ phim này rất nổi tiếng.'],
          ],
        },
        {
          zh: '做谓语的形容词前常常加程度副词，不加时往往有对比的意思。',
          vi: 'Khi tính từ làm vị ngữ, trước nó thường có phó từ chỉ mức độ, nếu không có phó từ chỉ mức độ thì thường có ý nghĩa so sánh.',
          ex: [
            ['我的房间大，他的房间小。', 'Wǒ de fángjiān dà, tā de fángjiān xiǎo.', 'Phòng của tôi to, phòng của anh ấy nhỏ.'],
            ['冬天冷，夏天热。', 'Dōngtiān lěng, xiàtiān rè.', 'Mùa đông lạnh, mùa hè nóng.'],
          ],
        },
      ],
      tip: 'Vì câu không có phó từ mức độ mang ý so sánh (⑤ ⑥), khi chỉ muốn miêu tả bình thường người ta hay thêm “很”; lúc đó “很” đọc nhẹ, nghĩa “rất” không mạnh lắm.',
    },
  ],
  // 朗读 trang 106
  sounds: {
    table: { cols: ['z', 'j', 'zh'], rows: ['ang', 'eng', 'ian', 'iang'], cells: [['zang', '', 'zhang'], ['zeng', '', 'zheng'], ['', 'jian', ''], ['', 'jiang', '']] },
    words: [
      ['xiàn huā', '献花', 'tặng hoa, dâng hoa'], ['zhèngshū', '证书', 'giấy chứng nhận'], ['jiànkāng', '健康', 'khỏe mạnh, sức khỏe'], ['xiàngxīn', '向心', 'hướng tâm'],
      ['chàng gē', '唱歌', 'hát'], ['nàozhōng', '闹钟', 'đồng hồ báo thức'], ['jiàqī', '假期', 'kỳ nghỉ'], ['dàngāo', '蛋糕', 'bánh ngọt, bánh kem'],
      ['fàngsōng', '放松', 'thả lỏng, thư giãn'], ['xiàtiān', '夏天', 'mùa hè'],
    ],
  },
  // 替换练习 trang 107. Bài 2: các từ thay cho A (春天 / 夏天 / 秋天) và các hàng của B đi theo cặp, theo thứ tự in trong sách.
  subs: [
    {
      lines: ['A：明天的天气怎么样？', 'B：{0}，{1}。'],
      rows: [
        ['不太好', '有风，下午还有雨'],
        ['很好', '是晴天'],
        ['上午比较好', '不过晚上有雨'],
        ['很热', '没有风，也不下雨'],
        ['比较冷', '下午有小雪'],
      ],
    },
    {
      lines: ['A：北京的{0}怎么样？', 'B：{1}，{2}。'],
      rows: [
        ['冬天', '比较冷', '最冷差不多零下十五度'],
        ['春天', '很好', '不过常常有风'],
        ['夏天', '很热', '最热差不多三十九度'],
        ['秋天', '不冷不热', '是最好的季节'],
      ],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 106,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __eng__ian　__ie__i　__ong__in　__i__u　__eng__ing', '2. sh__c__　j__q__　q__ch__　Ch__J__　q__l__'] },
      ],
    },
    {
      n: '二', zh: '读出下列温度表上的数字并用适当的词填空', vi: 'Đọc số trên nhiệt kế và điền từ thích hợp vào ô trống', page: 107, sets: ['temp'],
      note: 'Sách in 6 hình, mỗi hình là một nhiệt kế cạnh một người, bên dưới có ô ( ) để điền từ: ① −20°, người đội mũ len, bịt tai, quàng khăn, run lập cập; ② 35°, người mặc áo ba lỗ, mồ hôi nhễ nhại; ③ 20°, người mặc áo ba lỗ, mỉm cười; ④ 0°, người mặc áo len cổ lọ, vẻ mặt thoải mái; ⑤ −5°, người quàng khăn; ⑥ −15°, người đội mũ len, bịt tai, quàng khăn. Sách không in đáp án; đáp án ở đây là gợi ý theo tranh.',
    },
    { n: '三', zh: '替换练习', vi: 'Luyện tập thay thế', page: 107, kind: 'subs' },
    { n: '四', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 107, sets: ['fill'] },
    { n: '五', zh: '用“怎么样”提问', vi: 'Dùng “怎么样” đặt câu hỏi', page: 108, sets: ['zmy'] },
    { n: '六', page: 108, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'temp',
      title: 'Đọc nhiệt độ trên nhiệt kế và chọn từ điền vào ô ( )',
      type: 'mcq',
      items: [
        { q: 'Hình 1: nhiệt kế chỉ −20°; người đội mũ len, bịt tai, quàng khăn, run lập cập.\n( ___ )', options: ['零下二十度，很冷', '二十度，很冷', '零下二十度，不冷不热'], answer: 0, say: '零下二十度，很冷。', vi: 'Âm 20 độ, rất lạnh.', explain: 'Nhiệt độ dưới 0°C đọc là 零下 + số + 度.' },
        { q: 'Hình 2: nhiệt kế chỉ 35°; người mặc áo ba lỗ, mồ hôi nhễ nhại.\n( ___ )', options: ['三十五度，很冷', '三十五度，很热', '五十三度，很热'], answer: 1, say: '三十五度，很热。', vi: '35 độ, rất nóng.' },
        { q: 'Hình 3: nhiệt kế chỉ 20°; người mặc áo ba lỗ, mỉm cười.\n( ___ )', options: ['二十度，很冷', '零下二十度，很舒服', '二十度，不冷不热'], answer: 2, say: '二十度，不冷不热。', vi: '20 độ, không lạnh không nóng.', explain: 'Cũng có thể nói 二十度，很舒服 (20 độ, rất dễ chịu).' },
        { q: 'Hình 4: nhiệt kế chỉ 0°; người mặc áo len cổ lọ, vẻ mặt thoải mái.\n( ___ )', options: ['零度，不太冷', '零度，很热', '十度，很冷'], answer: 0, say: '零度，不太冷。', vi: '0 độ, không lạnh lắm.', explain: '0°C đọc là 零度 (líng dù). Nói 零度，比较冷 cũng được.' },
        { q: 'Hình 5: nhiệt kế chỉ −5°; người quàng khăn.\n( ___ )', options: ['五度，很热', '零下五度，比较冷', '零下五度，不冷不热'], answer: 1, say: '零下五度，比较冷。', vi: 'Âm 5 độ, khá lạnh.', explain: 'Nói 零下五度，很冷 cũng được.' },
        { q: 'Hình 6: nhiệt kế chỉ −15°; người đội mũ len, bịt tai, quàng khăn.\n( ___ )', options: ['十五度，很冷', '零下十五度，很热', '零下十五度，很冷'], answer: 2, say: '零下十五度，很冷。', vi: 'Âm 15 độ, rất lạnh.', explain: 'Giống câu trong bài khóa: 最冷差不多零下十五度.' },
      ],
    },
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 不太 · 比较 · 差不多 · 最 · 常常 · 很',
      type: 'fill',
      items: [
        { q: '我们学校早上八点上课，___早。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '比较', also: ['很', '不太'], vi: 'Trường chúng tôi 8 giờ sáng vào học, tương đối sớm.', explain: 'Nếu mỗi từ chỉ dùng một lần thì câu này điền 比较. 很早 (rất sớm), 不太早 (không sớm lắm) cũng đúng ngữ pháp.' },
        { q: '北京的夏天___下雨。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '常常', vi: 'Mùa hè ở Bắc Kinh thường hay mưa.', explain: '“常常” đứng trước động từ (下雨) để nói việc hay xảy ra.' },
        { q: '我的同学___都有自行车。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '差不多', vi: 'Các bạn học của tôi gần như đều có xe đạp.', explain: '差不多都… = gần như đều…' },
        { q: '今天的天气很热，___舒服。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '不太', vi: 'Hôm nay trời rất nóng, không dễ chịu lắm.' },
        { q: '中村的汉语书___多。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '最', also: ['很', '比较'], vi: 'Sách tiếng Trung của Nakamura nhiều nhất.', explain: 'Nếu mỗi từ chỉ dùng một lần thì câu này điền 最. 很多, 比较多 cũng đúng.' },
        { q: '听说这个电影___有名。', options: ['不太', '比较', '差不多', '最', '常常', '很'], answer: '很', also: ['比较', '最'], vi: 'Nghe nói bộ phim này rất nổi tiếng.', explain: 'Nếu mỗi từ chỉ dùng một lần thì câu này điền 很 (giống ví dụ ④ phần ngữ pháp: 这个电影很有名). 比较有名, 最有名 cũng đúng.' },
      ],
    },
    {
      id: 'zmy',
      title: 'Dùng “怎么样” đặt câu hỏi cho phần gạch chân',
      type: 'mcq',
      items: [
        { q: '北京的冬天【比较冷】。', options: ['北京的冬天怎么样？', '北京的冬天怎么样吗？', '北京的冬天是怎么样？'], answer: 0, say: '北京的冬天怎么样？', vi: 'Mùa đông ở Bắc Kinh thế nào?', explain: '“怎么样” đặt cuối câu, thay cho phần tính từ; câu đã có từ để hỏi thì không thêm “吗”.' },
        { q: '这个电影【很好】。', options: ['这个电影怎么样吗？', '这个电影怎么样？', '怎么样这个电影？'], answer: 1, say: '这个电影怎么样？', vi: 'Bộ phim này thế nào?' },
        { q: '哥哥的房间【很小，不太舒服】。', options: ['哥哥的房间是怎么样？', '哥哥的房间很怎么样？', '哥哥的房间怎么样？'], answer: 2, say: '哥哥的房间怎么样？', vi: 'Phòng của anh trai thế nào?', explain: 'Cả phần “很小，不太舒服” được thay bằng một từ “怎么样”; không thêm “是” hay “很”.' },
        { q: '北京大学的图书馆【很大】。', options: ['北京大学的图书馆怎么样？', '北京大学的图书馆在哪儿？', '北京大学的图书馆怎么样吗？'], answer: 0, say: '北京大学的图书馆怎么样？', vi: 'Thư viện của Đại học Bắc Kinh thế nào?', explain: '“在哪儿” hỏi vị trí; hỏi tình hình, đặc điểm thì dùng “怎么样”.' },
        { q: '爷爷的身体【很好】。', options: ['爷爷的身体怎么样？', '爷爷的身体是什么？', '爷爷的怎么样身体？'], answer: 0, say: '爷爷的身体怎么样？', vi: 'Sức khỏe của ông nội thế nào?' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'adj',
      title: 'Chọn đáp án đúng: vị ngữ tính từ · 不 A 不 B · 怎么样',
      type: 'mcq',
      items: [
        { q: 'Chọn câu đúng: “Mùa đông ở Bắc Kinh rất lạnh.”', options: ['北京的冬天是冷。', '北京的冬天很冷。', '北京的冬天是很冷。'], answer: 1, say: '北京的冬天很冷。', explain: 'Tính từ làm vị ngữ không cần “是”; thường có phó từ mức độ như “很” đứng trước.' },
        { q: 'Chọn câu đúng: “Thời tiết hôm nay không tốt lắm.”', options: ['今天的天气不太好。', '今天的天气是不太好。', '今天的天气不好太。'], answer: 0, say: '今天的天气不太好。', explain: '“不太” đứng trước tính từ: 不太好, 不太冷, 不太舒服.' },
        { q: '这个房间不大不___，很舒服。', options: ['小', '多', '好'], answer: 0, say: '这个房间不大不小，很舒服。', vi: 'Căn phòng này không to không nhỏ, rất dễ chịu.', explain: 'A và B trong “不 A 不 B” là hai tính từ trái nghĩa: 大 ↔ 小.' },
        { q: '我们八点上课，七点五十去教室，不早不___。', options: ['慢', '晚', '冷'], answer: 1, say: '我们八点上课，七点五十去教室，不早不晚。', vi: 'Chúng tôi 8 giờ vào học, 7 giờ 50 đi đến lớp, không sớm không muộn.', explain: '早 ↔ 晚 (sớm ↔ muộn).' },
        { q: '北京的秋天不冷不___，是最好的季节。', options: ['热', '冷', '大'], answer: 0, say: '北京的秋天不冷不热，是最好的季节。', vi: 'Mùa thu ở Bắc Kinh không lạnh không nóng, là mùa đẹp nhất.' },
        { q: 'A：你爸爸的身体___？\nB：很好，谢谢。', options: ['怎么样吗', '怎么样', '什么'], answer: 1, say: '你爸爸的身体怎么样？', vi: 'Sức khỏe của bố bạn thế nào?' },
        { q: '我的房间大，他的房间___。', options: ['小', '是小', '小吗'], answer: 0, say: '我的房间大，他的房间小。', vi: 'Phòng của tôi to, phòng của anh ấy nhỏ.', explain: 'Không có phó từ mức độ (很…) thì câu mang ý so sánh, đối chiếu hai vế.' },
        { q: 'A：你最喜欢哪个季节？\nB：我最喜欢___，不冷不热。', options: ['冬天', '夏天', '秋天'], answer: 2, say: '我最喜欢秋天，不冷不热。', vi: 'Tôi thích nhất mùa thu, không lạnh không nóng.', explain: 'Theo bài khóa, mùa thu ở Bắc Kinh “不冷不热”.' },
      ],
    },
    {
      id: 'talk',
      title: 'Sắp xếp thành câu: nói về thời tiết và các mùa',
      type: 'order',
      items: [
        { prompt: 'Hôm nay thời tiết thế nào?', tiles: ['天气', '今天', '怎么样', '的'], answers: ['今天的天气怎么样'], end: '？', vi: 'Hôm nay thời tiết thế nào?' },
        { prompt: 'Mùa đông ở Bắc Kinh tương đối lạnh.', tiles: ['冷', '北京的', '比较', '冬天'], answers: ['北京的冬天比较冷'], end: '。', vi: 'Mùa đông ở Bắc Kinh tương đối lạnh.' },
        { prompt: 'Lạnh nhất khoảng âm 15 độ.', tiles: ['零下', '最冷', '十五度', '差不多'], answers: ['最冷差不多零下十五度'], end: '。', vi: 'Lạnh nhất khoảng âm 15 độ.' },
        { prompt: 'Mùa đông ở Bắc Kinh không thường có tuyết rơi.', tiles: ['下雪', '北京的', '不', '冬天', '常'], answers: ['北京的冬天不常下雪'], end: '。', vi: 'Mùa đông ở Bắc Kinh không thường có tuyết rơi.' },
        { prompt: 'Hôm nay có gió, chiều còn có mưa.', prefix: '今天有风，', tiles: ['有', '下午', '雨', '还'], answers: ['下午还有雨'], end: '。', vi: 'Hôm nay có gió, chiều còn có mưa.' },
        { prompt: 'Tôi thích nhất mùa xuân.', tiles: ['春天', '最', '我', '喜欢'], answers: ['我最喜欢春天'], end: '。', vi: 'Tôi thích nhất mùa xuân.' },
        { prompt: 'Sở thích của tôi là bơi lội.', tiles: ['是', '爱好', '游泳', '我的'], answers: ['我的爱好是游泳'], end: '。', vi: 'Sở thích của tôi là bơi lội.' },
      ],
    },
  ],
  write: '气怎样雨冷热比差常爱',
}
