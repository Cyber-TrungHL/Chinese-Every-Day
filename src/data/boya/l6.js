// Bài 6 · 现在几点 · Bây giờ là mấy giờ?
export default {
  n: 6,
  goal: 'Hỏi giờ bằng “几点”, nói giờ với 点 · 分 · 刻 · 半 · 差, đếm và đọc các số từ 0 đến 100.',
  dialogs: [
    {
      scene: 'Mary hỏi Nakamura về giờ học ở các trường đại học Nhật Bản.',
      lines: [
        ['玛丽', '中村，日本的大学早上几点上课？', 'Zhōngcūn, Rìběn de dàxué zǎoshang jǐ diǎn shàng kè?', 'Nakamura, trường đại học ở Nhật Bản buổi sáng vào học lúc mấy giờ?'],
        ['中村', '大部分是九点，我们学校是八点五十分。', 'Dà bùfen shì jiǔ diǎn, wǒmen xuéxiào shì bā diǎn wǔshí fēn.', 'Đa số là 9 giờ, trường của chúng tôi là 8 giờ 50 phút.'],
        ['玛丽', '几点下课？', 'Jǐ diǎn xià kè?', 'Mấy giờ tan học?'],
        ['中村', '十点半。', 'Shí diǎn bàn.', '10 giờ rưỡi.'],
        ['玛丽', '北京大学早上八点上课，太早了。', 'Běijīng Dàxué zǎoshang bā diǎn shàng kè, tài zǎo le.', 'Đại học Bắc Kinh 8 giờ sáng vào học, sớm quá đi.'],
      ],
      questions: [
        { q: '日本大部分大学早上几点上课？', vi: 'Phần lớn các trường đại học ở Nhật Bản buổi sáng mấy giờ vào học?', options: ['九点', '八点', '十点半'], answer: 0 },
        { q: '中村的学校早上几点上课？', vi: 'Trường của Nakamura buổi sáng mấy giờ vào học?', options: ['九点', '八点五十分', '八点'], answer: 1 },
        { q: 'Vì sao Mary thấy giờ học ở Đại học Bắc Kinh “sớm quá”?', options: ['Vì Đại học Bắc Kinh 8 giờ sáng đã vào học.', 'Vì trường của Nakamura 10 giờ rưỡi tan học.', 'Vì buổi tọa đàm 7 giờ bắt đầu.'], answer: 0 },
      ],
    },
    {
      scene: 'Mary gặp Đại Vệ trước thư viện, hỏi giờ buổi tọa đàm.',
      lines: [
        ['玛丽', '大卫，讲座几点开始？', 'Dàwèi, jiǎngzuò jǐ diǎn kāishǐ?', 'Đại Vệ, buổi tọa đàm bắt đầu lúc mấy giờ?'],
        ['大卫', '七点。', 'Qī diǎn.', '7 giờ.'],
        ['玛丽', '现在几点？', 'Xiànzài jǐ diǎn?', 'Bây giờ là mấy giờ?'],
        ['大卫', '差一刻六点。', 'Chà yí kè liù diǎn.', '6 giờ kém 15.'],
        ['玛丽', '谢谢！一会儿见。', 'Xièxie! Yíhuìr jiàn.', 'Cảm ơn! Lát nữa gặp lại nhé!'],
      ],
      questions: [
        { q: '讲座几点开始？', vi: 'Buổi tọa đàm mấy giờ bắt đầu?', options: ['六点', '七点', '六点三刻'], answer: 1 },
        { q: '现在几点？', vi: 'Bây giờ là mấy giờ?', options: ['差一刻六点', '差一刻七点', '六点一刻'], answer: 0 },
        { q: 'Còn bao lâu nữa thì buổi tọa đàm bắt đầu?', options: ['15 phút', '1 tiếng 15 phút', '45 phút'], answer: 1 },
      ],
    },
  ],
  vocab: [
    ['大学', 'dàxué', 'n.', 'đại học', 'trường đại học'],
    ['早上', 'zǎoshang', 'n.', 'tảo thượng', 'buổi sáng'],
    ['几', 'jǐ', 'pron.', 'kỷ', 'mấy'],
    ['点', 'diǎn', 'n.', 'điểm', 'giờ'],
    ['上课', 'shàng kè', '', 'thượng khóa', 'lên lớp, vào học'],
    ['大部分', 'dà bùfen', '', 'đại bộ phận', 'đại bộ phận, phần lớn'],
    ['部分', 'bùfen', 'n.', 'bộ phận', 'bộ phận, phần'],
    ['九', 'jiǔ', 'num.', 'cửu', 'số 9'],
    ['我们', 'wǒmen', 'pron.', 'ngã môn', 'chúng tôi, chúng ta'],
    ['八', 'bā', 'num.', 'bát', 'số 8'],
    ['五十', 'wǔshí', 'num.', 'ngũ thập', 'số 50'],
    ['分', 'fēn', 'n.', 'phân', 'phút'],
    ['下课', 'xià kè', '', 'hạ khóa', 'tan học'],
    ['十', 'shí', 'num.', 'thập', 'số 10'],
    ['半', 'bàn', 'num.', 'bán', 'một nửa, rưỡi'],
    ['太……了', 'tài……le', '', 'thái... liễu', '... quá, ... lắm'],
    ['早', 'zǎo', 'adj.', 'tảo', 'sớm'],
    ['讲座', 'jiǎngzuò', 'n.', 'giảng tọa', 'buổi tọa đàm'],
    ['开始', 'kāishǐ', 'v.', 'khai thủy', 'bắt đầu'],
    ['七', 'qī', 'num.', 'thất', 'số 7'],
    ['现在', 'xiànzài', 'n.', 'hiện tại', 'bây giờ'],
    ['差', 'chà', 'v.', 'sai', 'kém'],
    ['一', 'yī', 'num.', 'nhất', 'số 1'],
    ['刻', 'kè', 'mw.', 'khắc', '15 phút'],
    ['六', 'liù', 'num.', 'lục', 'số 6'],
    ['一会儿', 'yíhuìr', 'q.', 'nhất hội nhi', 'một lát'],
    ['见', 'jiàn', 'v.', 'kiến', 'gặp, thấy'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 68–69). tip = ghi chú thêm, không có trong sách.
  notes: [
    {
      zh: '太……了',
      title: '... quá',
      body: 'Biểu thị mức độ cao.',
      exLabel: 'Trong bài khóa',
      ex: [['北京大学早上八点上课，太早了。', 'Běijīng Dàxué zǎoshang bā diǎn shàng kè, tài zǎo le.', 'Đại học Bắc Kinh 8 giờ sáng vào học, sớm quá đi.']],
      tip: 'Phần tiếng Trung của sách ghi “在这里表示过分”: ở đây 太……了 mang ý “quá mức” (sớm quá). Cấu trúc: 太 + tính từ + 了.',
    },
  ],
  grammar: [
    {
      zh: '钟点表达法',
      title: 'Cách biểu đạt giờ',
      key: [['日本的大学早上几点上课？', 'Rìběn de dàxué zǎoshang jǐ diǎn shàng kè?', 'Trường đại học ở Nhật Bản buổi sáng vào học lúc mấy giờ?']],
      note: 'Dùng “几点” để hỏi thời gian.',
      parts: [
        {
          // Bảng trong sách: cột trái là giờ, cột phải là cách nói; “（分）” = có thể bỏ “分”
          zh: '8：00 — 8：50',
          vi: 'Bảng cách nói giờ trong sách',
          ex: [
            ['八点', 'bā diǎn', '8:00 · tám giờ'],
            ['八点零五分', 'bā diǎn líng wǔ fēn', '8:05 · tám giờ năm phút (零 líng: số 0)'],
            ['八点十分', 'bā diǎn shí fēn', '8:10 · tám giờ mười phút'],
            ['八点十五（分）/ 八点一刻', 'bā diǎn shíwǔ (fēn) / bā diǎn yí kè', '8:15 · tám giờ mười lăm (phút) / tám giờ một khắc'],
            ['八点三十（分）/ 八点半', 'bā diǎn sānshí (fēn) / bā diǎn bàn', '8:30 · tám giờ ba mươi (phút) / tám giờ rưỡi'],
            ['八点四十五（分）/ 八点三刻 / 差一刻九点', 'bā diǎn sìshíwǔ (fēn) / bā diǎn sān kè / chà yí kè jiǔ diǎn', '8:45 · tám giờ bốn mươi lăm (phút) / tám giờ ba khắc / chín giờ kém mười lăm'],
            ['八点五十（分）/ 差十分九点', 'bā diǎn wǔshí (fēn) / chà shí fēn jiǔ diǎn', '8:50 · tám giờ năm mươi (phút) / chín giờ kém mười'],
          ],
        },
        {
          zh: '询问时间用“几点”',
          vi: 'Ví dụ hỏi giờ với “几点”',
          ex: [
            ['现在几点？', 'Xiànzài jǐ diǎn?', 'Bây giờ là mấy giờ?'],
            ['你们几点下课？', 'Nǐmen jǐ diǎn xià kè?', 'Các bạn mấy giờ tan học?'],
            ['你们学校几点上课？', 'Nǐmen xuéxiào jǐ diǎn shàng kè?', 'Trường các bạn mấy giờ vào học?'],
          ],
        },
      ],
      tip: 'Riêng 2 giờ nói là 两点 (liǎng diǎn), không nói 二点 (12 giờ vẫn là 十二点). 刻 chỉ dùng 一刻 (15 phút) và 三刻 (45 phút); 30 phút thì nói 半.',
    },
    {
      zh: '数字表达法',
      title: 'Cách biểu đạt bằng số',
      note: 'Cách đọc chữ số trong tiếng Trung là:',
      ex: [
        ['零、一、二、三、四、五、六、七、八、九、十', 'líng, yī, èr, sān, sì, wǔ, liù, qī, bā, jiǔ, shí', '0 — 10: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10'],
        ['十一、十二、十三、十四、十五、十六、十七、十八、十九、二十', 'shíyī, shí’èr, shísān, shísì, shíwǔ, shíliù, shíqī, shíbā, shíjiǔ, èrshí', '11 — 20: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20'],
        ['二十一……二十九、三十、四十、五十、六十、七十、八十、九十、一百', 'èrshíyī …… èrshíjiǔ, sānshí, sìshí, wǔshí, liùshí, qīshí, bāshí, jiǔshí, yìbǎi', '21 — 100: 21 … 29, 30, 40, 50, 60, 70, 80, 90, 100'],
      ],
      tip: 'Số 11–19: 十 + số đơn vị (十一, 十九); số tròn chục: số chục + 十 (二十, 五十); số 21–99 ghép hai phần (二十一 = 二十 + 一, 八十九 = 八十 + 九).',
    },
  ],
  sounds: {
    table: { cols: ['z', 'c', 's'], rows: ['en', 'eng', 'i'], cells: [['zen', 'cen', 'sen'], ['zeng', 'ceng', 'seng'], ['zi', 'ci', 'si']] },
    words: [
      ['lǎoshī', '老师', 'giáo viên'], ['shǒujī', '手机', 'điện thoại di động'], ['měi tiān', '每天', 'mỗi ngày'], ['běi fēng', '北风', 'gió bắc'],
      ['huǒchē', '火车', 'tàu hỏa'], ['wǎn’ān', '晚安', 'chúc ngủ ngon'], ['hǎotīng', '好听', 'hay, dễ nghe'], ['dǎ chē', '打车', 'bắt taxi'],
      ['nǚshēng', '女生', 'nữ sinh'], ['dǔ chē', '堵车', 'tắc đường'],
    ],
  },
  // Bài này sách không có mục 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 69,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __ei__i　__en__in　__eng__i　__ui__an　__ui__u', '2. sh__t__　sh__m__　c__y__　p__y__　f__j__'] },
      ],
    },
    {
      n: '二', zh: '看图用汉语的数字填空', vi: 'Nhìn hình và điền số bằng chữ Hán vào chỗ trống', page: 70, sets: ['hand'],
      note: 'Sách in 10 hình bàn tay ra dấu các số từ 1 đến 10 theo cách đếm bằng một tay của người Trung Quốc, dưới mỗi hình là một chỗ trống. Trang web mô tả lại từng hình bằng lời.',
    },
    {
      n: '三', zh: '读出下列数字', vi: 'Đọc các số sau', page: 70, kind: 'speak',
      tip: 'Đọc to từng số bằng tiếng Trung theo thứ tự trong sách: 89, 12, 35, 67, 98, 49, 51, 100, 24, 73, 56, 80. Sau đó mở câu gợi ý để nghe và so cách đọc.',
      model: [
        ['八十九', 'bāshíjiǔ', '89'], ['十二', 'shí’èr', '12'], ['三十五', 'sānshíwǔ', '35'], ['六十七', 'liùshíqī', '67'],
        ['九十八', 'jiǔshíbā', '98'], ['四十九', 'sìshíjiǔ', '49'], ['五十一', 'wǔshíyī', '51'], ['一百', 'yìbǎi', '100'],
        ['二十四', 'èrshísì', '24'], ['七十三', 'qīshísān', '73'], ['五十六', 'wǔshíliù', '56'], ['八十', 'bāshí', '80'],
      ],
    },
    { n: '四', zh: '用指定的词语替换画线的部分', vi: 'Dùng từ cho sẵn thay thế phần gạch chân', page: 70, sets: ['swap'] },
    { n: '五', zh: '用“几”提问', vi: 'Dùng “几” đặt câu hỏi', page: 70, sets: ['ji'] },
    {
      n: '六', zh: '完成对话', vi: 'Hoàn thành hội thoại', page: 71, sets: ['clock'],
      note: 'Sách cho câu hỏi của A và tranh đồng hồ để B trả lời: câu 1 có 9 đồng hồ, câu 2 có 5 đồng hồ. Trang web mô tả từng đồng hồ bằng lời và ghi giờ đọc được từ tranh trong ngoặc.',
    },
    { n: '七', page: 71, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'hand',
      title: 'Nhìn hình bàn tay, chọn số bằng chữ Hán',
      type: 'mcq',
      items: [
        { q: 'Hình 1: giơ một ngón trỏ. Đây là số mấy?', options: ['一', '七', '十'], answer: 0, say: '一' },
        { q: 'Hình 2: giơ ngón trỏ và ngón giữa (hình chữ V). Đây là số mấy?', options: ['二', '三', '十'], answer: 0, say: '二' },
        { q: 'Hình 3: giơ ba ngón tay. Đây là số mấy?', options: ['三', '二', '五'], answer: 0, say: '三' },
        { q: 'Hình 4: giơ bốn ngón tay, ngón cái gập vào lòng bàn tay. Đây là số mấy?', options: ['四', '五', '六'], answer: 0, say: '四' },
        { q: 'Hình 5: xòe cả năm ngón tay. Đây là số mấy?', options: ['五', '九', '四'], answer: 0, say: '五' },
        { q: 'Hình 6: chỉ duỗi ngón cái và ngón út, ba ngón giữa gập lại. Đây là số mấy?', options: ['六', '八', '二'], answer: 0, say: '六', explain: 'Cách ra dấu số 6 của người Trung Quốc.' },
        { q: 'Hình 7: chụm đầu ngón cái, ngón trỏ và ngón giữa lại với nhau. Đây là số mấy?', options: ['七', '三', '十'], answer: 0, say: '七', explain: 'Cách ra dấu số 7 của người Trung Quốc.' },
        { q: 'Hình 8: duỗi ngón cái và ngón trỏ thành hình chữ L, các ngón khác gập lại. Đây là số mấy?', options: ['八', '二', '七'], answer: 0, say: '八', explain: 'Cách ra dấu số 8 của người Trung Quốc.' },
        { q: 'Hình 9: ngón trỏ cong lại như cái móc. Đây là số mấy?', options: ['九', '一', '六'], answer: 0, say: '九', explain: 'Cách ra dấu số 9 của người Trung Quốc.' },
        { q: 'Hình 10: nắm chặt bàn tay. Đây là số mấy?', options: ['十', '零', '五'], answer: 0, say: '十', explain: 'Cách ra dấu số 10 của người Trung Quốc (nắm tay).' },
      ],
    },
    {
      id: 'swap',
      title: 'Thay phần gạch chân bằng từ cho sẵn',
      type: 'mcq',
      items: [
        { q: '现在八点【十五分】。', sub: 'Thay phần gạch chân bằng “刻”.', options: ['现在八点一刻。', '现在八点三刻。', '现在一刻八点。'], answer: 0, say: '现在八点一刻。', explain: '15 phút = 一刻.' },
        { q: '讲座六点【三十分】开始。', sub: 'Thay phần gạch chân bằng “半”.', options: ['讲座六点半开始。', '讲座半六点开始。', '讲座六点半分开始。'], answer: 0, say: '讲座六点半开始。', explain: '30 phút = 半, đứng sau “点”.' },
        { q: '七点【四十五分】来教室。', sub: 'Thay phần gạch chân bằng “刻”.', options: ['七点三刻来教室。', '七点四刻来教室。', '七点一刻来教室。'], answer: 0, say: '七点三刻来教室。', explain: '45 phút = 三刻.' },
        { q: '【九点五十分】下课。', sub: 'Thay phần gạch chân bằng “差”.', options: ['差十分十点下课。', '差十分九点下课。', '差十点十分下课。'], answer: 0, say: '差十分十点下课。', explain: '9:50 = còn 10 phút nữa là 10 giờ: 差 + số phút + giờ sắp tới.' },
      ],
    },
    {
      id: 'ji',
      title: 'Dùng “几” đặt câu hỏi cho phần gạch chân',
      type: 'order',
      items: [
        { prompt: '现在【十点五十】。', tiles: ['现在', '几', '点'], answers: ['现在几点'], end: '？', vi: 'Bây giờ là mấy giờ?' },
        { prompt: '我们【八点】上课。', tiles: ['你们', '几', '点', '上课'], answers: ['你们几点上课'], end: '？', vi: 'Các bạn mấy giờ vào học?', explain: 'Hỏi lại người nói nên “我们” đổi thành “你们”.' },
        { prompt: '玛丽【十二点】下课。', tiles: ['玛丽', '几', '点', '下课'], answers: ['玛丽几点下课'], end: '？', vi: 'Mary mấy giờ tan học?' },
        { prompt: '讲座【七点半】开始。', tiles: ['讲座', '几', '点', '开始'], answers: ['讲座几点开始'], end: '？', vi: 'Buổi tọa đàm mấy giờ bắt đầu?' },
      ],
    },
    {
      id: 'clock',
      title: 'Hoàn thành hội thoại theo tranh đồng hồ',
      type: 'mcq',
      items: [
        { group: '1', q: 'A：现在几点？\nB：______。（1:03）', sub: 'Đồng hồ hình đầu gấu: kim giờ chỉ số 1, kim phút vừa qua số 12 vài vạch (khoảng 1:03).', options: ['一点零三分', '零三分一点', '一点三零分'], answer: 0, say: '现在一点零三分。', explain: 'Số phút dưới 10 thêm 零 (líng): 一点零三分.' },
        { group: '1', q: 'A：现在几点？\nB：______。（3:15）', sub: 'Đồng hồ hình trái tim: kim giờ và kim phút cùng chỉ số 3.', options: ['三点一刻', '三点三刻', '一刻三点'], answer: 0, say: '现在三点一刻。', explain: 'Cũng nói: 三点十五（分）.' },
        { group: '1', q: 'A：现在几点？\nB：______。（4:20）', sub: 'Đồng hồ hình quả táo: kim giờ và kim phút cùng chỉ khoảng số 4.', options: ['四点二十分', '四点二刻', '二十分四点'], answer: 0, say: '现在四点二十分。', explain: 'Có thể bỏ 分: 四点二十.' },
        { group: '1', q: 'A：现在几点？\nB：______。（5:30）', sub: 'Đồng hồ hình ngôi nhà: kim phút chỉ số 6, kim giờ nằm giữa số 5 và số 6.', options: ['五点半', '半五点', '五点半分'], answer: 0, say: '现在五点半。', explain: 'Cũng nói: 五点三十（分）.' },
        { group: '1', q: 'A：现在几点？\nB：______。（10:00）', sub: 'Đồng hồ quả lắc: kim giờ chỉ số 10, kim phút chỉ số 12.', options: ['十点', '十分', '十点半'], answer: 0, say: '现在十点。', explain: 'Giờ chẵn chỉ cần nói số giờ + 点.' },
        { group: '1', q: 'A：现在几点？\nB：______。（6:35）', sub: 'Đồng hồ hình bông hoa: kim phút chỉ vạch số 7, kim giờ nằm giữa số 6 và số 7.', options: ['六点三十五分', '六点五十三分', '三十五分六点'], answer: 0, say: '现在六点三十五分。', explain: 'Có thể bỏ 分: 六点三十五.' },
        { group: '1', q: 'A：现在几点？\nB：______。（7:45）', sub: 'Đồng hồ hình con ếch: kim phút chỉ số 9, kim giờ gần số 8.', options: ['七点三刻', '七点四刻', '三刻七点'], answer: 0, say: '现在七点三刻。', explain: 'Cũng nói: 七点四十五（分）/ 差一刻八点.' },
        { group: '1', q: 'A：现在几点？\nB：______。（8:50）', sub: 'Đồng hồ hình mặt cười: kim phút chỉ vạch số 10, kim giờ gần số 9.', options: ['差十分九点', '差十分八点', '差九点十分'], answer: 0, say: '现在差十分九点。', explain: 'Cũng nói: 八点五十（分）.' },
        { group: '1', q: 'A：现在几点？\nB：______。（9:55）', sub: 'Đồng hồ hình con thỏ: kim phút chỉ vạch số 11, kim giờ gần số 10.', options: ['差五分十点', '差五分九点', '差十点五分'], answer: 0, say: '现在差五分十点。', explain: 'Cũng nói: 九点五十五（分）.' },
        { group: '2', q: 'A：你们早上几点上课？\nB：我们早上______上课。（7:30）', sub: 'Kim phút chỉ số 6, kim giờ nằm giữa số 7 và số 8.', options: ['七点半', '半七点', '七点半分'], answer: 0, say: '我们早上七点半上课。' },
        { group: '2', q: 'A：你们早上几点上课？\nB：我们早上______上课。（8:00）', sub: 'Kim phút chỉ số 12, kim giờ chỉ số 8.', options: ['八点', '八分', '八点半'], answer: 0, say: '我们早上八点上课。' },
        { group: '2', q: 'A：你们早上几点上课？\nB：我们早上______上课。（8:50）', sub: 'Kim phút chỉ vạch số 10, kim giờ gần số 9.', options: ['八点五十分', '八点十五分', '五十分八点'], answer: 0, say: '我们早上八点五十分上课。', explain: 'Cũng nói: 差十分九点.' },
        { group: '2', q: 'A：你们早上几点上课？\nB：我们早上______上课。（9:00）', sub: 'Kim phút chỉ số 12, kim giờ chỉ số 9.', options: ['九点', '九分', '九点半'], answer: 0, say: '我们早上九点上课。' },
        { group: '2', q: 'A：你们早上几点上课？\nB：我们早上______上课。（9:10）', sub: 'Kim phút chỉ vạch số 2, kim giờ vừa qua số 9.', options: ['九点十分', '十分九点', '九点一刻'], answer: 0, say: '我们早上九点十分上课。' },
      ],
    },
    // Bài tập mở rộng (không có trong sách)
    {
      id: 'num',
      title: 'Chọn cách đọc đúng của số',
      type: 'mcq',
      items: [
        { q: 'Số 15 đọc là:', options: ['十五', '五十', '五十一'], answer: 0, say: '十五', explain: '十五 = 10 + 5; 五十 = 5 × 10.' },
        { q: 'Số 90 đọc là:', options: ['九十', '十九', '九零'], answer: 0, say: '九十' },
        { q: 'Số 12 đọc là:', options: ['十二', '二十', '二十一'], answer: 0, say: '十二' },
        { q: 'Số 47 đọc là:', options: ['四十七', '七十四', '四七'], answer: 0, say: '四十七' },
        { q: 'Số 99 đọc là:', options: ['九十九', '九九', '十九九'], answer: 0, say: '九十九' },
        { q: 'Số 100 đọc là:', options: ['一百', '十十', '百'], answer: 0, say: '一百' },
        { q: '8:05 đọc là:', options: ['八点零五分', '八点五分零', '零八点五分'], answer: 0, say: '八点零五分', explain: 'Số phút dưới 10 thêm 零 (líng).' },
      ],
    },
    {
      id: 'when',
      title: 'Sắp xếp thành câu: vị trí của từ chỉ giờ',
      type: 'order',
      items: [
        { prompt: 'Trường chúng tôi 8 giờ 50 vào học.', tiles: ['我们学校', '八点五十分', '上课'], answers: ['我们学校八点五十分上课', '八点五十分我们学校上课'], end: '。', vi: 'Trường chúng tôi 8 giờ 50 vào học.', explain: 'Từ chỉ giờ đứng trước động từ (上课), không đứng cuối câu như tiếng Việt.' },
        { prompt: 'Đại học Bắc Kinh 8 giờ sáng vào học.', tiles: ['北京大学', '早上', '八点', '上课'], answers: ['北京大学早上八点上课', '早上八点北京大学上课'], end: '。', vi: 'Đại học Bắc Kinh 8 giờ sáng vào học.', explain: 'Buổi (早上) đứng trước giờ (八点): 早上八点 = 8 giờ sáng.' },
        { prompt: 'Buổi tọa đàm mấy giờ bắt đầu?', tiles: ['讲座', '几点', '开始'], answers: ['讲座几点开始'], end: '？', vi: 'Buổi tọa đàm mấy giờ bắt đầu?' },
        { prompt: 'Bây giờ là 6 giờ kém 15.', tiles: ['现在', '差', '一刻', '六点'], answers: ['现在差一刻六点'], end: '。', vi: 'Bây giờ là 6 giờ kém 15.', explain: '差 + số phút còn thiếu + giờ sắp tới: 差一刻六点.' },
      ],
    },
  ],
  write: '几九八五十分七六见半',
}
