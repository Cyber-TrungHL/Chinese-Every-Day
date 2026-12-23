// Bài 19 · 现在习惯了 · Bây giờ đã quen rồi
export default {
  n: 19,
  goal: 'Kể về thói quen sinh hoạt (mấy giờ ngủ, mấy giờ dậy); dùng “了” cuối câu để nói tình huống mới / việc đã xảy ra và phủ định bằng “没”; dùng “就” – “才” để nói việc sớm – muộn, “还” (vẫn, còn); hỏi và nói tuổi bằng “几岁”, “多大”, “多大年纪”.',
  // Bài khóa trang 157–158; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 246–247).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  dialogs: [
    {
      scene: 'Buổi sáng sớm ở trường, thầy Lưu hỏi Đại Vệ về cuộc sống ở Bắc Kinh và giờ ngủ, giờ dậy.',
      lines: [
        ['大卫', '老师好！', 'Lǎoshī hǎo!', 'Em chào thầy!'],
        ['刘老师', '早上好，大卫。你这么早就来了？', 'Zǎoshang hǎo, Dàwèi. Nǐ zhème zǎo jiù lái le?', 'Chào buổi sáng, Đại Vệ, em đến sớm thế à?'],
        ['大卫', '是。', 'Shì.', 'Vâng.'],
        ['刘老师', '大卫，你来北京多长时间了？', 'Dàwèi, nǐ lái Běijīng duō cháng shíjiān le?', 'Đại Vệ, em đến Bắc Kinh bao lâu rồi?'],
        ['大卫', '差不多半年了。', 'Chàbuduō bàn nián le.', 'Gần nửa năm rồi ạ.'],
        ['刘老师', '习惯北京的生活了吧？', 'Xíguàn Běijīng de shēnghuó le ba?', 'Đã quen với cuộc sống ở Bắc Kinh chưa?'],
        ['大卫', '刚来的时候不习惯，现在已经习惯了。', 'Gāng lái de shíhou bù xíguàn, xiànzài yǐjing xíguàn le.', 'Lúc mới đến không quen lắm, bây giờ đã quen rồi ạ.'],
        ['刘老师', '早上八点上课也习惯了吗？', 'Zǎoshang bā diǎn shàng kè yě xíguàn le ma?', '8h sáng vào học cũng quen rồi chứ?'],
        ['大卫', '不好意思，这还没习惯。在美国，我一般早上八点才起床。', 'Bù hǎoyìsi, zhè hái méi xíguàn. Zài Měiguó, wǒ yìbān zǎoshang bā diǎn cái qǐ chuáng.', 'Thật ngại quá, điều này vẫn chưa quen ạ. Ở Mỹ, 8h sáng em mới ngủ dậy.'],
        ['刘老师', '是吗？现在晚上几点睡觉？', 'Shì ma? Xiànzài wǎnshang jǐ diǎn shuì jiào?', 'Thế à? Bây giờ buổi tối mấy giờ em đi ngủ?'],
        ['大卫', '一般十二点睡，有时候夜里两点才睡。不过，早上八点有课的话，就早一点儿睡。', 'Yìbān shí’èr diǎn shuì, yǒu shíhou yèli liǎng diǎn cái shuì. Búguò, zǎoshang bā diǎn yǒu kè dehuà, jiù zǎo yìdiǎnr shuì.', 'Thông thường 12 giờ ngủ, có lúc 2 giờ đêm mới ngủ. Nhưng mà, buổi sáng 8 giờ vào học thì em sẽ ngủ sớm hơn một chút ạ.'],
        ['刘老师', '早睡早起比较好啊！我是学生的时候，也喜欢睡懒觉。工作以后，这个毛病就改了。', 'Zǎo shuì zǎo qǐ bǐjiào hǎo a! Wǒ shì xuésheng de shíhou, yě xǐhuan shuì lǎnjiào. Gōngzuò yǐhòu, zhège máobing jiù gǎi le.', 'Ngủ sớm, dậy sớm tốt hơn. Khi còn là học sinh, thầy cũng thích ngủ nướng. Sau khi đi làm, thói quen xấu này sửa được rồi.'],
        ['大卫', '是吗？那时候您多大年纪？', 'Shì ma? Nà shíhou nín duō dà niánjì?', 'Thế ạ? Khi ấy thầy bao nhiêu tuổi?'],
        ['刘老师', '大概二十五岁吧。', 'Dàgài èrshíwǔ suì ba.', 'Khoảng 25 tuổi.'],
      ],
      questions: [
        { q: '大卫来北京多长时间了？', vi: 'Đại Vệ đến Bắc Kinh bao lâu rồi?', options: ['差不多半年了', '差不多一年了', '差不多两个月了'], answer: 0 },
        { q: '大卫习惯早上八点上课了吗？', vi: 'Đại Vệ đã quen 8 giờ sáng vào học chưa?', options: ['已经习惯了', '还没习惯'], answer: 1, explain: 'Đại Vệ nói: 不好意思，这还没习惯。Ở Mỹ, bạn ấy thường 8 giờ sáng mới dậy.' },
        { q: 'Thầy Lưu sửa được tật ngủ nướng khi nào? Lúc đó thầy khoảng bao nhiêu tuổi?', options: ['Sau khi đi làm, khoảng 25 tuổi.', 'Khi còn là học sinh, khoảng 20 tuổi.', 'Khi đến Bắc Kinh, khoảng 30 tuổi.'], answer: 0 },
      ],
    },
  ],
  // Từ mới trang 158–159 (bài này không có 专有名词). “床” là từ con in dưới “起床”, giữ đúng thứ tự sách.
  // 多: cột nghĩa tiếng Việt của sách chỉ in “nhiều” (cột tiếng Anh: how); ở đây thêm nghĩa dùng trong bài (多长, 多大) trong ngoặc.
  // Hán Việt của 夜里 sách in là “dạ lí”; giữ đúng như sách.
  vocab: [
    ['多', 'duō', 'pron.', 'đa', 'nhiều (trong bài: bao, bao nhiêu — 多长时间, 多大年纪)'],
    ['长', 'cháng', 'adj.', 'trường', 'dài'],
    ['年', 'nián', 'n.', 'niên', 'năm'],
    ['习惯', 'xíguàn', 'v.', 'tập quán', 'quen, quen với'],
    ['生活', 'shēnghuó', 'n.', 'sinh hoạt', 'cuộc sống, sinh hoạt'],
    ['刚', 'gāng', 'adv.', 'cương', 'vừa mới'],
    ['已经', 'yǐjing', 'adv.', 'dĩ kinh', 'đã'],
    ['不好意思', 'bù hǎoyìsi', '', 'bất hảo ý tứ', 'xin lỗi, ngại quá'],
    ['才', 'cái', 'adv.', 'tài', 'mới, mới chịu'],
    ['起床', 'qǐ chuáng', '', 'khởi sàng', 'ngủ dậy, thức dậy'],
    ['床', 'chuáng', 'n.', 'sàng', 'cái giường'],
    ['睡', 'shuì', 'v.', 'thụy', 'ngủ'],
    ['夜里', 'yèli', 'n.', 'dạ lí', 'ban đêm'],
    ['早睡早起', 'zǎo shuì zǎo qǐ', '', 'tảo thụy tảo khởi', 'ngủ sớm, dậy sớm'],
    ['工作', 'gōngzuò', 'v.', 'công tác', 'làm việc'],
    ['毛病', 'máobing', 'n.', 'mao bệnh', 'tật xấu, thói quen xấu'],
    ['改', 'gǎi', 'v.', 'cải', 'thay đổi'],
    ['大', 'dà', 'adj.', 'đại', 'lớn, lớn tuổi'],
    ['年纪', 'niánjì', 'n.', 'niên kỷ', 'tuổi tác'],
    ['大概', 'dàgài', 'adv.', 'đại khái', 'khoảng'],
    ['岁', 'suì', 'mw.', 'tuế', 'tuổi'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 159–161). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [
    {
      zh: '早一点儿睡',
      title: 'Ngủ sớm một chút',
      body: '“tính từ + 一点儿” biểu thị mức độ (như: sớm, muộn, nhanh, chậm) có thay đổi chút ít.',
      ex: [
        ['明天早上有课，早一点儿起床。', 'Míngtiān zǎoshang yǒu kè, zǎo yìdiǎnr qǐ chuáng.', 'Sáng mai có tiết học, dậy sớm một chút nhé.'],
        ['水太多了，少一点儿吧！', 'Shuǐ tài duō le, shǎo yìdiǎnr ba!', 'Nước nhiều quá rồi, ít đi một chút đi!'],
      ],
      tip: '“tính từ + 一点儿” đứng trước động từ, hay dùng để khuyên hoặc đề nghị làm khác đi một chút: 早一点儿睡 (ngủ sớm hơn một chút), 快一点儿走 (đi nhanh hơn một chút). Đừng nhầm với “有点儿 + tính từ” ở bài 14 (thường để chê): 有点儿早 = hơi sớm.',
    },
  ],
  grammar: [
    {
      zh: '了（1）：V（+ NP）+ 了',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (1): Động từ (+ cụm danh từ) + 了',
      key: [
        ['现在已经习惯了。', 'Xiànzài yǐjing xíguàn le.', 'Bây giờ đã quen rồi.'],
        ['你这么早就来（教室）了。', 'Nǐ zhème zǎo jiù lái (jiàoshì) le.', 'Em đến (lớp) sớm thế à?'],
      ],
      pattern: 'V（+ NP）+ 了　·　Phủ định: S + 没 + V（+ NP）',
      note: '“了” dùng ở cuối câu, biểu thị xuất hiện tình huống mới hoặc sự kiện đã phát sinh. Hình thức phủ định: S + 没 + V (+ NP).',
      // Mỗi ví dụ: câu khẳng định → câu phủ định, đúng như sách in hai cột.
      ex: [
        { from: ['我以前不习惯北京的生活，现在习惯了。', 'Wǒ yǐqián bù xíguàn Běijīng de shēnghuó, xiànzài xíguàn le.', 'Trước đây tôi không quen với cuộc sống ở Bắc Kinh, bây giờ quen rồi. (以前 yǐqián: trước đây)'], to: ['我没习惯北京的生活。', 'Wǒ méi xíguàn Běijīng de shēnghuó.', 'Tôi chưa quen với cuộc sống ở Bắc Kinh.'] },
        { from: ['这个毛病他已经改了。', 'Zhège máobing tā yǐjing gǎi le.', 'Tật xấu này anh ấy đã sửa rồi.'], to: ['这个毛病他没改。', 'Zhège máobing tā méi gǎi.', 'Tật xấu này anh ấy chưa sửa.'] },
        { from: ['快看，下雪了。', 'Kuài kàn, xià xuě le.', 'Nhìn kìa, tuyết rơi rồi.'], to: ['现在（还）没下雪。', 'Xiànzài (hái) méi xià xuě.', 'Bây giờ (vẫn) chưa có tuyết rơi.'] },
        { from: ['昨天下雨了。', 'Zuótiān xià yǔ le.', 'Hôm qua trời mưa.'], to: ['昨天没下雨。', 'Zuótiān méi xià yǔ.', 'Hôm qua trời không mưa.'] },
        { from: ['他去商店买东西了。', 'Tā qù shāngdiàn mǎi dōngxi le.', 'Anh ấy đi cửa hàng mua đồ rồi.'], to: ['他没去商店买东西。', 'Tā méi qù shāngdiàn mǎi dōngxi.', 'Anh ấy không đi cửa hàng mua đồ.'] },
        { from: ['他们上个周末去老师家做客了。', 'Tāmen shàng ge zhōumò qù lǎoshī jiā zuò kè le.', 'Cuối tuần trước họ đến nhà thầy giáo làm khách.'], to: ['他们上个周末没去老师家做客。', 'Tāmen shàng ge zhōumò méi qù lǎoshī jiā zuò kè.', 'Cuối tuần trước họ không đến nhà thầy giáo làm khách.'] },
      ],
      tip: 'Câu phủ định dùng “没” và bỏ “了”: 我吃晚饭了 → 我没吃晚饭 (không nói 我没吃晚饭了). “已经” hay đi cùng “了”: 我已经吃晚饭了; “还没 + V” là “vẫn chưa…”: 我还没吃晚饭. Hỏi thì thêm “吗”: 你吃晚饭了吗？',
    },
    {
      zh: '“就”和“才”',
      title: '“就” và “才”',
      key: [
        ['你这么早就来了？', 'Nǐ zhème zǎo jiù lái le?', 'Em đến sớm thế à?'],
        ['有时候夜里两点才睡。', 'Yǒu shíhou yèli liǎng diǎn cái shuì.', 'Có lúc 2 giờ đêm mới ngủ.'],
      ],
      parts: [
        {
          zh: '“就”强调动作行为发生得早或快。',
          vi: '“就” nhấn mạnh động tác, hành vi phát sinh sớm hoặc nhanh.',
          ex: [
            ['他上个星期就回国了。', 'Tā shàng ge xīngqī jiù huí guó le.', 'Anh ấy đã về nước từ tuần trước rồi.'],
            ['玛丽早上六点就起床了。', 'Mǎlì zǎoshang liù diǎn jiù qǐ chuáng le.', 'Mary 6 giờ sáng đã dậy rồi.'],
            ['妹妹三岁就开始学习跳舞了。', 'Mèimei sān suì jiù kāishǐ xuéxí tiào wǔ le.', 'Em gái mới 3 tuổi đã bắt đầu học múa rồi. (跳舞 tiào wǔ: nhảy múa)'],
          ],
        },
        {
          zh: '“才”强调动作行为发生得晚或慢。',
          vi: '“才” nhấn mạnh động tác, hành vi phát sinh muộn hoặc chậm.',
          ex: [
            ['他早上六点就起床了，我九点才起床。', 'Tā zǎoshang liù diǎn jiù qǐ chuáng le, wǒ jiǔ diǎn cái qǐ chuáng.', 'Anh ấy 6 giờ sáng đã dậy rồi, tôi 9 giờ mới dậy.'],
            ['玛丽七点半就去教室了，大卫八点半才去。', 'Mǎlì qī diǎn bàn jiù qù jiàoshì le, Dàwèi bā diǎn bàn cái qù.', 'Mary 7 giờ rưỡi đã đến lớp rồi, Đại Vệ 8 giờ rưỡi mới đi.'],
            ['爷爷六十岁才开始学习英语。', 'Yéye liùshí suì cái kāishǐ xuéxí Yīngyǔ.', 'Ông nội 60 tuổi mới bắt đầu học tiếng Anh.'],
          ],
        },
      ],
      tip: '“就” và “才” đều đứng sau từ chỉ thời gian, ngay trước động từ. Câu có “就” thường kết thúc bằng “了” (六点就起床了); câu có “才” không dùng “了” (九点才起床, không nói 九点才起床了).',
    },
    {
      zh: '还',
      title: 'vẫn',
      key: [['不好意思，这还没习惯。', 'Bù hǎoyìsi, zhè hái méi xíguàn.', 'Thật ngại quá, điều này vẫn chưa quen ạ.']],
      parts: [
        {
          zh: '表示状态没有改变。',
          vi: 'Biểu thị trạng thái không thay đổi.',
          ex: [
            ['已经夜里十二点了，他还在学习。', 'Yǐjing yèli shí’èr diǎn le, tā hái zài xuéxí.', 'Đã 12 giờ đêm rồi, anh ấy vẫn đang học.'],
            ['来北京已经半年了，他还没习惯早上八点上课。', 'Lái Běijīng yǐjing bàn nián le, tā hái méi xíguàn zǎoshang bā diǎn shàng kè.', 'Đến Bắc Kinh đã nửa năm rồi, anh ấy vẫn chưa quen 8 giờ sáng vào học.'],
            ['已经三十岁了，他还没有女朋友。', 'Yǐjing sānshí suì le, tā hái méiyǒu nǚ péngyou.', 'Đã 30 tuổi rồi, anh ấy vẫn chưa có bạn gái.'],
          ],
        },
        {
          zh: '表示添加。',
          vi: 'Biểu thị tăng thêm.',
          ex: [
            ['我有中国朋友、美国朋友，还有日本朋友。', 'Wǒ yǒu Zhōngguó péngyou, Měiguó péngyou, hái yǒu Rìběn péngyou.', 'Tôi có bạn Trung Quốc, bạn Mỹ, còn có bạn Nhật Bản.'],
            ['我喜欢喝茶，喝咖啡，还喜欢喝啤酒。', 'Wǒ xǐhuan hē chá, hē kāfēi, hái xǐhuan hē píjiǔ.', 'Tôi thích uống trà, uống cà phê, còn thích uống bia.'],
            ['这个周末我要做作业、洗衣服，还要去超市买东西。', 'Zhège zhōumò wǒ yào zuò zuòyè, xǐ yīfu, hái yào qù chāoshì mǎi dōngxi.', 'Cuối tuần này tôi phải làm bài tập, giặt quần áo, còn phải đi siêu thị mua đồ. (洗 xǐ: giặt, rửa; 超市 chāoshì: siêu thị)'],
          ],
        },
      ],
      tip: '“还” là phó từ, đứng trước động từ. Nghĩa (1) “vẫn”: 他还在学习, 还没习惯 (vẫn chưa quen). Nghĩa (2) “còn, còn… nữa”: hay đặt ở vế cuối khi kể nhiều thứ (A、B，还有 C).',
    },
    {
      zh: '年龄表达法',
      title: 'Cách biểu đạt tuổi tác',
      key: [['那时候您多大年纪？', 'Nà shíhou nín duō dà niánjì?', 'Khi ấy thầy bao nhiêu tuổi?']],
      parts: [
        {
          zh: '问十岁以下孩子的年龄时，用“几”。',
          vi: 'Khi hỏi tuổi của trẻ em dưới 10 tuổi, dùng “几”.',
          ex: [
            { ab: [
              ['A', '你今年几岁？', 'Nǐ jīnnián jǐ suì?', 'Năm nay cháu mấy tuổi? (今年 jīnnián: năm nay)'],
              ['B', '我六岁。', 'Wǒ liù suì.', 'Cháu sáu tuổi.'],
            ] },
          ],
        },
        {
          zh: '问一般人时，用“多大”。',
          vi: 'Khi hỏi tuổi thông thường dùng “多大”.',
          ex: [
            { ab: [
              ['A', '你今年多大？', 'Nǐ jīnnián duō dà?', 'Năm nay bạn bao nhiêu tuổi?'],
              ['B', '我二十二（岁）。', 'Wǒ èrshí’èr (suì).', 'Tôi 22 (tuổi).'],
            ] },
          ],
        },
        {
          zh: '问年长的人时，一般常用“您”和“多大年纪”。',
          vi: 'Khi hỏi tuổi người lớn tuổi, thường dùng “您” và “多大年纪”.',
          ex: [
            { ab: [
              ['A', '您多大年纪？', 'Nín duō dà niánjì?', 'Ông (bà) bao nhiêu tuổi ạ?'],
              ['B', '六十八。', 'Liùshíbā.', 'Sáu mươi tám.'],
            ] },
          ],
        },
      ],
      tip: 'Câu nói tuổi thường không dùng “是”: 我六岁, 我二十二岁. Tuổi từ 10 trở lên có thể bỏ “岁” (我二十二, 六十八); dưới 10 tuổi thì phải có “岁” (我六岁).',
    },
  ],
  // 朗读 trang 162: sách chia 2 nhóm — 1. 变调 (10 từ) · 2. 声调组合 (8 từ); không có bảng âm tiết.
  // Danh sách đầy đủ ở đây dùng cho các bài luyện nghe mở rộng; mục 一 trong `book` hiển thị theo đúng 2 nhóm của sách.
  // Nghĩa tiếng Việt của các từ luyện đọc do trang web soạn.
  sounds: {
    words: [
      ['gǔlǎo', '古老', 'cổ xưa, lâu đời'], ['yǒuhǎo', '友好', 'hữu nghị, thân thiện'], ['fěnbǐ', '粉笔', 'phấn viết bảng'], ['shuǎnglǎng', '爽朗', 'sảng khoái, cởi mở'],
      ['zhǐlǎohǔ', '纸老虎', 'hổ giấy'], ['xiǎozǔzhǎng', '小组长', 'tổ trưởng, nhóm trưởng'], ['zǒngtǒngfǔ', '总统府', 'phủ tổng thống'],
      ['wěn zhǔn hěn', '稳准狠', 'vững, chuẩn, mạnh'], ['shuǐshǒuzhǎng', '水手长', 'thủy thủ trưởng'], ['mǐlǎoshǔ', '米老鼠', 'chuột Mickey'],
      ['xuéxiào', '学校', 'trường học'], ['guójì', '国际', 'quốc tế'], ['língxià', '零下', 'dưới 0 độ'], ['yánsè', '颜色', 'màu sắc'],
      ['xíguàn', '习惯', 'quen, thói quen'], ['róngyì', '容易', 'dễ, dễ dàng'], ['jiémù', '节目', 'tiết mục, chương trình'], ['pái duì', '排队', 'xếp hàng'],
    ],
  },
  // Bài này không có 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 162,
      parts: [
        {
          zh: '朗读（1. 变调）', vi: 'Đọc thành tiếng (1. Biến điệu)', kind: 'read',
          words: [
            ['gǔlǎo', '古老', 'cổ xưa, lâu đời'], ['yǒuhǎo', '友好', 'hữu nghị, thân thiện'], ['fěnbǐ', '粉笔', 'phấn viết bảng'], ['shuǎnglǎng', '爽朗', 'sảng khoái, cởi mở'],
            ['zhǐlǎohǔ', '纸老虎', 'hổ giấy'], ['xiǎozǔzhǎng', '小组长', 'tổ trưởng, nhóm trưởng'], ['zǒngtǒngfǔ', '总统府', 'phủ tổng thống'],
            ['wěn zhǔn hěn', '稳准狠', 'vững, chuẩn, mạnh'], ['shuǐshǒuzhǎng', '水手长', 'thủy thủ trưởng'], ['mǐlǎoshǔ', '米老鼠', 'chuột Mickey'],
          ],
        },
        {
          zh: '朗读（2. 声调组合）', vi: 'Đọc thành tiếng (2. Kết hợp thanh điệu)', kind: 'read',
          words: [
            ['xuéxiào', '学校', 'trường học'], ['guójì', '国际', 'quốc tế'], ['língxià', '零下', 'dưới 0 độ'], ['yánsè', '颜色', 'màu sắc'],
            ['xíguàn', '习惯', 'quen, thói quen'], ['róngyì', '容易', 'dễ, dễ dàng'], ['jiémù', '节目', 'tiết mục, chương trình'], ['pái duì', '排队', 'xếp hàng'],
          ],
        },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __ong__ong__u__o　__un__uan__ua__ai　__ian__ua__uan__ui', '2. l__l__ch__d__　w__r__k__x__　j__y__sh__x__'] },
      ],
      note: 'Ghi chú thêm (ngoài sách): nhóm 1 (变调) toàn là âm tiết thanh 3. Thanh 3 đứng trước thanh 3 đọc thành thanh 2: gǔlǎo đọc là gúlǎo, yǒuhǎo đọc là yóuhǎo. Ba thanh 3 liền nhau thường đọc 2 – 2 – 3: xiǎozǔzhǎng → xiáozúzhǎng, wěn zhǔn hěn → wén zhún hěn; riêng 纸老虎, 米老鼠 (một chữ + một từ hai chữ) đọc zhǐ láohǔ, mǐ láoshǔ. Nhóm 2 (声调组合) đều là thanh 2 + thanh 4.',
    },
    {
      n: '二', zh: '模仿例句造句', vi: 'Đặt câu theo mẫu', page: 162, sets: ['model'],
      example: '例：我吃晚饭。→ 我吃晚饭了。→ 我已经吃晚饭了。→ 我还没吃晚饭。',
    },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 162, sets: ['fill1', 'fill2'] },
    { n: '四', zh: '把括号中的词语放在句中合适的位置', vi: 'Đặt từ ngữ trong ngoặc vào vị trí thích hợp trong câu', page: 163, sets: ['place'] },
    {
      n: '五', zh: '用指定的词语完成对话', vi: 'Dùng từ cho sẵn hoàn thành hội thoại', page: 163, sets: ['dialog'],
      note: 'Sách để trống để người học tự viết. Ở đây mỗi chỗ trống có một cách trả lời gợi ý để chọn câu đúng; bạn có thể tự đặt câu khác với từ cho sẵn.',
    },
    { n: '六', page: 164, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'model',
      title: 'Đặt câu theo mẫu: ……了 → 已经……了 → 还没……',
      type: 'order',
      items: [
        { group: '1', prompt: '我们喝啤酒。→ ……了', tiles: ['我们', '喝', '啤酒', '了'], answers: ['我们喝啤酒了'], end: '。', vi: 'Chúng tôi uống bia rồi.' },
        { group: '1', prompt: '我们喝啤酒。→ 已经……了', tiles: ['我们', '已经', '喝', '啤酒', '了'], answers: ['我们已经喝啤酒了'], end: '。', vi: 'Chúng tôi đã uống bia rồi.' },
        { group: '1', prompt: '我们喝啤酒。→ 还没……', tiles: ['我们', '还', '没', '喝', '啤酒'], answers: ['我们还没喝啤酒'], end: '。', vi: 'Chúng tôi vẫn chưa uống bia.', explain: 'Phủ định: “没 + V”, bỏ “了” ở cuối câu.' },
        { group: '2', prompt: '他们包饺子。→ ……了', tiles: ['他们', '包', '饺子', '了'], answers: ['他们包饺子了'], end: '。', vi: 'Họ gói sủi cảo rồi. (包饺子 bāo jiǎozi: gói sủi cảo)' },
        { group: '2', prompt: '他们包饺子。→ 已经……了', tiles: ['他们', '已经', '包', '饺子', '了'], answers: ['他们已经包饺子了'], end: '。', vi: 'Họ đã gói sủi cảo rồi.' },
        { group: '2', prompt: '他们包饺子。→ 还没……', tiles: ['他们', '还', '没', '包', '饺子'], answers: ['他们还没包饺子'], end: '。', vi: 'Họ vẫn chưa gói sủi cảo.' },
        { group: '3', prompt: '她去图书馆。→ ……了', tiles: ['她', '去', '图书馆', '了'], answers: ['她去图书馆了'], end: '。', vi: 'Cô ấy đi thư viện rồi.' },
        { group: '3', prompt: '她去图书馆。→ 已经……了', tiles: ['她', '已经', '去', '图书馆', '了'], answers: ['她已经去图书馆了'], end: '。', vi: 'Cô ấy đã đi thư viện rồi.' },
        { group: '3', prompt: '她去图书馆。→ 还没……', tiles: ['她', '还', '没', '去', '图书馆'], answers: ['她还没去图书馆'], end: '。', vi: 'Cô ấy vẫn chưa đi thư viện.' },
        { group: '4', prompt: '张红看电影。→ ……了', tiles: ['张红', '看', '电影', '了'], answers: ['张红看电影了'], end: '。', vi: 'Trương Hồng xem phim rồi.' },
        { group: '4', prompt: '张红看电影。→ 已经……了', tiles: ['张红', '已经', '看', '电影', '了'], answers: ['张红已经看电影了'], end: '。', vi: 'Trương Hồng đã xem phim rồi.' },
        { group: '4', prompt: '张红看电影。→ 还没……', tiles: ['张红', '还', '没', '看', '电影'], answers: ['张红还没看电影'], end: '。', vi: 'Trương Hồng vẫn chưa xem phim.' },
        { group: '5', prompt: '我们去买礼物。→ ……了', tiles: ['我们', '去', '买', '礼物', '了'], answers: ['我们去买礼物了'], end: '。', vi: 'Chúng tôi đi mua quà rồi.' },
        { group: '5', prompt: '我们去买礼物。→ 已经……了', tiles: ['我们', '已经', '去', '买', '礼物', '了'], answers: ['我们已经去买礼物了'], end: '。', vi: 'Chúng tôi đã đi mua quà rồi.' },
        { group: '5', prompt: '我们去买礼物。→ 还没……', tiles: ['我们', '还', '没', '去', '买', '礼物'], answers: ['我们还没去买礼物'], end: '。', vi: 'Chúng tôi vẫn chưa đi mua quà.', explain: 'Câu liên động: “没” đặt trước động từ thứ nhất (去).' },
      ],
    },
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 起床 · 工作 · 习惯 · 改 · 睡 · 早睡早起',
      type: 'fill',
      items: [
        { q: '北京的冬天太冷了，我有点儿不___。', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '习惯', vi: 'Mùa đông Bắc Kinh lạnh quá, tôi hơi không quen.' },
        { q: '在美国的时候，我常常___懒觉，来中国以后就……了。', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '睡', vi: 'Hồi ở Mỹ, tôi thường ngủ nướng…', explain: '睡懒觉 (shuì lǎnjiào): ngủ nướng (bài khóa: 我是学生的时候，也喜欢睡懒觉).' },
        { q: '在美国的时候，我常常睡懒觉，来中国以后就___了。', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '改', vi: 'Hồi ở Mỹ, tôi thường ngủ nướng, đến Trung Quốc rồi thì sửa được rồi.', explain: 'Giống bài khóa: 工作以后，这个毛病就改了.' },
        { q: '很多中国人每天早上很早就___了。', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '起床', vi: 'Nhiều người Trung Quốc sáng nào cũng dậy từ rất sớm.' },
        { q: '你打算___到多大年纪？六十岁吗？', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '工作', vi: 'Bạn định làm việc đến bao nhiêu tuổi? 60 tuổi à?' },
        { q: '我爷爷每天___，身体非常好。', options: ['起床', '工作', '习惯', '改', '睡', '早睡早起'], answer: '早睡早起', vi: 'Ông tôi ngày nào cũng ngủ sớm dậy sớm, sức khỏe rất tốt.' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 大概 · 已经 · 刚 · 就 · 才 · 还',
      type: 'fill',
      items: [
        { q: '___来中国的时候，我不会说汉语，现在会说一点儿了。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '刚', vi: 'Lúc mới đến Trung Quốc, tôi không biết nói tiếng Trung, bây giờ nói được một chút rồi.', explain: '“刚 + V + 的时候”: lúc mới… (bài khóa: 刚来的时候不习惯).' },
        { q: '已经八点了，大卫___没来教室。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '还', vi: 'Đã 8 giờ rồi, Đại Vệ vẫn chưa đến lớp.', explain: '“还没 + V”: vẫn chưa… (trạng thái không thay đổi).' },
        { q: '爷爷早上五点___起床了，弟弟八点……起床。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '就', vi: 'Ông 5 giờ sáng đã dậy rồi…', explain: 'Dậy sớm, cuối vế có “了” → “就”.' },
        { q: '爷爷早上五点就起床了，弟弟八点___起床。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '才', vi: 'Ông 5 giờ sáng đã dậy rồi, em trai 8 giờ mới dậy.', explain: 'Dậy muộn → “才”; sau “才” không có “了”.' },
        { q: '玛丽不在宿舍，她___去上课了。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '大概', also: ['已经'], vi: 'Mary không ở ký túc xá, có lẽ cô ấy đi học rồi.', explain: 'Mỗi từ dùng một lần thì câu này điền “大概” (khoảng, có lẽ); “已经” dành cho câu 5. Nói “她已经去上课了” cũng đúng.' },
        { q: '我现在___会骑自行车了，咱们骑车去吧。', options: ['大概', '已经', '刚', '就', '才', '还'], answer: '已经', vi: 'Bây giờ tôi đã biết đi xe đạp rồi, chúng ta đạp xe đi nhé. (骑 qí: cưỡi, đi xe)', explain: '“已经……了”: đã… rồi.' },
      ],
    },
    {
      id: 'place',
      title: 'Đặt từ trong ngoặc vào vị trí thích hợp',
      type: 'place',
      items: [
        { q: 'A有时间的话，B我C去看电影D。', word: '就', answer: 'C', vi: 'Nếu có thời gian thì tôi sẽ đi xem phim.', explain: '“……的话，(chủ ngữ) 就 + động từ”: “就” đứng sau chủ ngữ, trước động từ (bài khóa: 早上八点有课的话，就早一点儿睡).' },
        { q: 'A晚上九点B他C吃晚饭D。', word: '才', answer: 'C', vi: '9 giờ tối anh ấy mới ăn cơm tối.', explain: '“才” đứng ngay trước động từ.' },
        { q: 'A已经B夜里一点了，C他D没睡觉。', word: '还', answer: 'D', vi: 'Đã 1 giờ đêm rồi, anh ấy vẫn chưa ngủ.', explain: '“还没 + V”: vẫn chưa…' },
        { q: '我A是B学生的时候，C喜欢D睡懒觉。', word: '也', answer: 'C', vi: 'Hồi còn là học sinh, tôi cũng thích ngủ nướng.', explain: 'Giống câu của thầy Lưu trong bài khóa: 我是学生的时候，也喜欢睡懒觉。' },
        { q: 'A上星期B下雪了，C今天D下雪了。', word: '又', answer: 'D', vi: 'Tuần trước tuyết rơi, hôm nay tuyết lại rơi.', explain: '“又” (yòu): lại; nói việc đã xảy ra lặp lại, đứng trước động từ: 又下雪了.' },
      ],
    },
    {
      id: 'dialog',
      title: 'Dùng từ cho sẵn hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: '1. A：你一般什么时候睡觉？\nB：______。（才）', options: ['我一般夜里十二点才睡觉', '我才一般夜里十二点睡觉', '我一般夜里十二点才睡觉了'], answer: 0, say: '我一般夜里十二点才睡觉。', vi: 'Tôi thường 12 giờ đêm mới đi ngủ.', explain: 'Từ chỉ thời gian + 才 + động từ; sau “才” không dùng “了”.' },
        { q: '1. A：你一般什么时候睡觉？\nB：我一般夜里十二点才睡觉。\nA：玛丽呢？\nB：______。（就）', options: ['她一般十点就睡了', '她就一般十点睡了', '她一般十点才睡了'], answer: 0, say: '她一般十点就睡了。', vi: 'Cô ấy thường 10 giờ đã ngủ rồi.', explain: 'Ngủ sớm → “就”, cuối câu có “了”; “就” đứng sau từ chỉ thời gian.' },
        { q: '2. A：你今天上午去干什么了？\nB：______。（……了）', options: ['我去图书馆还书了', '我了去图书馆还书', '我没去图书馆还书了'], answer: 0, say: '我去图书馆还书了。', vi: 'Tôi đi thư viện trả sách.', explain: '“了” đặt ở cuối câu để nói việc đã xảy ra; câu phủ định dùng “没” thì bỏ “了”.' },
        { q: '3. A：大卫有中国朋友了吗？安娜呢？\nB：______。（……了）', options: ['大卫有中国朋友了，安娜还没有', '大卫有中国朋友了，安娜还没有了', '大卫了有中国朋友，安娜还没有'], answer: 0, say: '大卫有中国朋友了，安娜还没有。', vi: 'Đại Vệ có bạn Trung Quốc rồi, Anna thì vẫn chưa có.', explain: 'Tình huống mới: “有……了”; phủ định “还没（有）” không thêm “了”.' },
        { q: '4. A：______？（几）\nB：我五岁。', options: ['你今年几岁', '您今年几岁', '你今年多大年纪'], answer: 0, say: '你今年几岁？', vi: 'Năm nay cháu mấy tuổi?', explain: 'Hỏi tuổi trẻ em dưới 10 tuổi dùng “几岁”; không dùng “您”, “多大年纪” với trẻ em.' },
        { q: '5. A：______。（多）\nB：六十八啦。', options: ['您今年多大年纪', '你今年几岁', '您今年多年纪'], answer: 0, say: '您今年多大年纪？', vi: 'Năm nay ông (bà) bao nhiêu tuổi ạ? — Sáu mươi tám rồi.', explain: 'Hỏi tuổi người lớn tuổi dùng “您” và “多大年纪”. Sách in dấu “。” sau chỗ trống, nhưng đây là câu hỏi nên dùng “？”. 啦 (la) = 了 + 啊.' },
        { q: '6. A：你还没起床吗？\nB：______。（不好意思）', options: ['不好意思，我昨天夜里两点才睡', '不好意思，我昨天夜里两点才睡了', '不好意思，我昨天才夜里两点睡'], answer: 0, say: '不好意思，我昨天夜里两点才睡。', vi: 'Xin lỗi, hôm qua 2 giờ đêm tôi mới ngủ.', explain: '“不好意思” dùng để xin lỗi nhẹ, tỏ ý ngại. Sau “才” không dùng “了”.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: 了 · 就 / 才 · 还 · hỏi tuổi',
      type: 'mcq',
      items: [
        { q: '我昨天晚上十点___睡觉了。', options: ['就', '才', '还'], answer: 0, say: '我昨天晚上十点就睡觉了。', vi: 'Tối qua 10 giờ tôi đã đi ngủ rồi.', explain: 'Cuối câu có “了”, nói việc xảy ra sớm → “就”.' },
        { q: '大卫有时候夜里两点___睡。', options: ['才', '就', '了'], answer: 0, say: '大卫有时候夜里两点才睡。', vi: 'Đại Vệ có lúc 2 giờ đêm mới ngủ.', explain: 'Ngủ muộn → “才”; sau “才” không có “了”.' },
        { q: 'Chọn câu đúng: “Hôm qua trời không mưa.”', options: ['昨天没下雨。', '昨天没下雨了。', '昨天不下雨了。'], answer: 0, say: '昨天没下雨。', explain: 'Phủ định của “V + 了” là “没 + V”, bỏ “了”.' },
        { q: 'Chọn câu đúng: “Tôi vẫn chưa quen 8 giờ sáng vào học.”', options: ['我还没习惯早上八点上课。', '我没还习惯早上八点上课。', '我还没习惯早上八点上课了。'], answer: 0, say: '我还没习惯早上八点上课。', explain: '“还” đứng trước “没”: 还没 + V = vẫn chưa…; không thêm “了”.' },
        { q: '我有中国朋友、美国朋友，___有日本朋友。', options: ['还', '才', '就'], answer: 0, say: '我有中国朋友、美国朋友，还有日本朋友。', vi: 'Tôi có bạn Trung Quốc, bạn Mỹ, còn có bạn Nhật Bản.', explain: '“还” biểu thị tăng thêm.' },
        { q: 'A：小朋友，你今年___？\nB：我七岁。', options: ['几岁', '多大年纪', '多少'], answer: 0, say: '小朋友，你今年几岁？', vi: 'Bé ơi, năm nay cháu mấy tuổi? (小朋友 xiǎopéngyou: bé, cháu)', explain: 'Hỏi tuổi trẻ em dưới 10 tuổi dùng “几岁”.' },
        { q: 'A：爷爷，您___？\nB：我七十五岁了。', options: ['多大年纪', '几岁', '多大了吗'], answer: 0, say: '爷爷，您多大年纪？', vi: 'Ông ơi, ông bao nhiêu tuổi ạ?', explain: 'Hỏi tuổi người lớn tuổi dùng “您” và “多大年纪”.' },
        { q: 'A：你来北京___了？\nB：差不多半年了。', options: ['多长时间', '多大', '几岁'], answer: 0, say: '你来北京多长时间了？', vi: 'Bạn đến Bắc Kinh bao lâu rồi?', explain: '“多长时间” hỏi khoảng thời gian; “多大”, “几岁” hỏi tuổi.' },
        { q: '明天八点有课，你早___睡吧。', options: ['一点儿', '有点儿', '一下儿'], answer: 0, say: '明天八点有课，你早一点儿睡吧。', vi: 'Mai 8 giờ có tiết học, bạn ngủ sớm một chút đi.', explain: '“tính từ + 一点儿” (chú thích bài này). “有点儿” phải đứng trước tính từ.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: câu trong bài khóa',
      type: 'order',
      items: [
        { prompt: 'Bạn đến Bắc Kinh bao lâu rồi?', tiles: ['你', '来', '北京', '多长', '时间', '了'], answers: ['你来北京多长时间了'], end: '？', vi: 'Bạn đến Bắc Kinh bao lâu rồi?' },
        { prompt: 'Lúc mới đến không quen, bây giờ đã quen rồi.', tiles: ['刚来的时候', '不习惯', '现在', '已经', '习惯', '了'], answers: ['刚来的时候不习惯，现在已经习惯了'], end: '。', vi: 'Lúc mới đến không quen, bây giờ đã quen rồi.' },
        { prompt: 'Ở Mỹ, tôi thường 8 giờ sáng mới dậy.', tiles: ['在美国', '我', '一般', '早上八点', '才', '起床'], answers: ['在美国，我一般早上八点才起床', '我在美国一般早上八点才起床'], end: '。', vi: 'Ở Mỹ, tôi thường 8 giờ sáng mới dậy.' },
        { prompt: 'Nếu 8 giờ sáng có tiết học thì ngủ sớm hơn một chút.', tiles: ['早上八点', '有课', '的话', '就', '早一点儿', '睡'], answers: ['早上八点有课的话，就早一点儿睡'], end: '。', vi: 'Nếu 8 giờ sáng có tiết học thì ngủ sớm hơn một chút.' },
        { prompt: 'Sau khi đi làm, tật xấu này sửa được rồi.', tiles: ['工作', '以后', '这个', '毛病', '就', '改', '了'], answers: ['工作以后，这个毛病就改了'], end: '。', vi: 'Sau khi đi làm, tật xấu này sửa được rồi.' },
        { prompt: 'Khi ấy thầy bao nhiêu tuổi?', tiles: ['那时候', '您', '多大', '年纪'], answers: ['那时候您多大年纪'], end: '？', vi: 'Khi ấy thầy bao nhiêu tuổi?' },
      ],
    },
  ],
  write: '长半年习才起里工后岁',
}
