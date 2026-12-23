// Bài 3 · 那是你的书吗 · Kia là sách của bạn phải không?
export default {
  n: 3,
  goal: 'Hỏi đồ vật là gì, của ai; dùng 这 / 那, các từ để hỏi 谁, 什么, 哪 và định ngữ với 的.',
  dialogs: [
    {
      scene: 'Đại Vệ thấy một quyển sách trong phòng của Mary.',
      lines: [
        ['大卫', '玛丽，那是谁的书？是你的书吗？', 'Mǎlì, nà shì shéi de shū? Shì nǐ de shū ma?', 'Mary, kia là sách của ai vậy? Là sách của bạn à?'],
        ['玛丽', '不是，是我同屋的书。', 'Bú shì, shì wǒ tóngwū de shū.', 'Không phải, là sách của bạn cùng phòng tôi.'],
        ['大卫', '是汉语课本吗？', 'Shì Hànyǔ kèběn ma?', 'Là sách giáo trình tiếng Trung à?'],
        ['玛丽', '不是，是《汉日词典》。', 'Bú shì, shì《Hàn-Rì Cídiǎn》.', 'Không phải, là “Từ điển Hán – Nhật”.'],
        ['大卫', '什么词典？', 'Shénme cídiǎn?', 'Từ điển gì cơ?'],
        ['玛丽', '《汉日词典》，就是汉语、日语词典。', '《Hàn-Rì Cídiǎn》, jiù shì Hànyǔ, Rìyǔ cídiǎn.', '“Từ điển Hán – Nhật”, tức là từ điển tiếng Trung – tiếng Nhật.'],
      ],
      questions: [
        { q: '那是谁的书？', vi: 'Quyển sách đó là của ai?', options: ['玛丽的书', '大卫的书', '玛丽同屋的书'], answer: 2 },
        { q: '那是什么书？', vi: 'Đó là sách gì?', options: ['汉语课本', '《汉日词典》', '音乐杂志'], answer: 1 },
      ],
    },
    {
      scene: 'Mary hỏi Nakamura về một cuốn tạp chí.',
      lines: [
        ['玛丽', '这是什么杂志？', 'Zhè shì shénme zázhì?', 'Đây là tạp chí gì vậy?'],
        ['中村', '音乐杂志。', 'Yīnyuè zázhì.', 'Tạp chí âm nhạc.'],
        ['玛丽', '是日本的杂志吗？', 'Shì Rìběn de zázhì ma?', 'Là tạp chí của Nhật à?'],
        ['中村', '不是，是中国的杂志。', 'Bú shì, shì Zhōngguó de zázhì.', 'Không phải, là tạp chí của Trung Quốc.'],
        ['玛丽', '是你的杂志吗？', 'Shì nǐ de zázhì ma?', 'Là tạp chí của bạn à?'],
        ['中村', '不是，是我朋友的杂志。', 'Bú shì, shì wǒ péngyou de zázhì.', 'Không phải, là tạp chí của bạn tôi.'],
      ],
      questions: [
        { q: '这是什么杂志？', vi: 'Đây là tạp chí gì?', options: ['汉语杂志', '音乐杂志', '日本杂志'], answer: 1 },
        { q: '这是哪国的杂志？', vi: 'Tạp chí của nước nào?', options: ['日本的', '中国的', '美国的'], answer: 1 },
        { q: '这是谁的杂志？', vi: 'Tạp chí của ai?', options: ['中村的', '玛丽的', '中村朋友的'], answer: 2 },
      ],
    },
  ],
  vocab: [
    ['那', 'nà', 'pron.', 'ná', 'kia, đó'],
    ['谁', 'shéi / shuí', 'pron.', 'thùy', 'ai, người nào'],
    ['书', 'shū', 'n.', 'thư', 'quyển sách'],
    ['同屋', 'tóngwū', 'n.', 'đồng ốc', 'bạn cùng phòng'],
    ['汉语', 'Hànyǔ', 'n.', 'Hán ngữ', 'tiếng Trung'],
    ['课本', 'kèběn', 'n.', 'khóa bản', 'sách giáo trình'],
    ['词典', 'cídiǎn', 'n.', 'từ điển', 'từ điển'],
    ['就是', 'jiù shì', '', 'tựu thị', 'nghĩa là, chính là'],
    ['日语', 'Rìyǔ', 'n.', 'Nhật ngữ', 'tiếng Nhật'],
    ['这', 'zhè', 'pron.', 'giá', 'đây, này'],
    ['杂志', 'zázhì', 'n.', 'tạp chí', 'tạp chí'],
    ['音乐', 'yīnyuè', 'n.', 'âm nhạc', 'âm nhạc'],
    ['朋友', 'péngyou', 'n.', 'bằng hữu', 'bạn bè'],
  ],
  names: [
    ['汉日词典', 'Hàn-Rì Cídiǎn', 'Từ điển Hán – Nhật'],
    ['中村', 'Zhōngcūn', 'Nakamura (họ người Nhật)'],
    ['日本', 'Rìběn', 'Nhật Bản'],
  ],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 49–50). tip = ghi chú thêm, không có trong sách.
  notes: [
    {
      zh: '就是',
      title: 'tức là, chính là',
      body: '“就是” dùng để giải thích rõ ràng, cụ thể hơn.',
      ex: [
        ['《汉日词典》就是汉语、日语词典。', '《Hàn-Rì Cídiǎn》jiù shì Hànyǔ, Rìyǔ cídiǎn.', '“Từ điển Hán – Nhật” tức là từ điển tiếng Trung – tiếng Nhật.'],
        ['他是李军，就是大卫的中国朋友。', 'Tā shì Lǐ Jūn, jiù shì Dàwèi de Zhōngguó péngyou.', 'Anh ấy là Lý Quân, chính là người bạn Trung Quốc của Đại Vệ.'],
      ],
    },
  ],
  grammar: [
    {
      zh: '这 / 那',
      title: 'này, đây / kia, đó',
      key: [
        ['那是谁的书？', 'Nà shì shéi de shū?', 'Kia là sách của ai?'],
        ['这是什么杂志？', 'Zhè shì shénme zázhì?', 'Đây là tạp chí gì?'],
      ],
      note: '“这” biểu thị khoảng cách gần. “那” biểu thị khoảng cách xa.',
      ex: [
        ['这是汉语课本。', 'Zhè shì Hànyǔ kèběn.', 'Đây là sách giáo trình tiếng Trung.'],
        ['这是老师的书。', 'Zhè shì lǎoshī de shū.', 'Đây là sách của giáo viên.'],
        ['那是音乐杂志。', 'Nà shì yīnyuè zázhì.', 'Kia là tạp chí âm nhạc.'],
        ['那是朋友的词典。', 'Nà shì péngyou de cídiǎn.', 'Kia là từ điển của bạn.'],
      ],
    },
    {
      zh: '特殊疑问句',
      title: 'Câu nghi vấn đặc biệt',
      key: [
        ['那是谁的书？', 'Nà shì shéi de shū?', 'Kia là sách của ai?'],
        ['这是什么杂志？', 'Zhè shì shénme zázhì?', 'Đây là tạp chí gì?'],
      ],
      note: 'Câu dùng các từ nghi vấn để hỏi như “哪, 什么, 谁...” gọi là câu nghi vấn đặc biệt. Trật tự từ trong câu nghi vấn giống như câu trần thuật.',
      ex: [
        { ab: [['A', '你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Bạn là người nước nào?'], ['B', '我是美国人。', 'Wǒ shì Měiguó rén.', 'Tôi là người Mỹ.']] },
        { ab: [['A', '她是谁？', 'Tā shì shéi?', 'Cô ấy là ai?'], ['B', '她是我的同屋。', 'Tā shì wǒ de tóngwū.', 'Cô ấy là bạn cùng phòng của tôi.']] },
        { ab: [['A', '那是什么？', 'Nà shì shénme?', 'Kia là cái gì?'], ['B', '那是汉语课本。', 'Nà shì Hànyǔ kèběn.', 'Kia là sách giáo trình tiếng Trung.']] },
        { ab: [['A', '你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Bạn tên là gì?'], ['B', '我叫大卫。', 'Wǒ jiào Dàwèi.', 'Tôi tên là Đại Vệ.']] },
      ],
      tip: 'Câu đã có từ nghi vấn (哪, 什么, 谁…) thì cuối câu không thêm “吗”.',
    },
    {
      zh: '定语（1）',
      title: 'Định ngữ (1)',
      key: [['这是我朋友的杂志。', 'Zhè shì wǒ péngyou de zázhì.', 'Đây là tạp chí của bạn tôi.']],
      note: 'Trong tiếng Trung, định ngữ đặt trước trung tâm ngữ, khi biểu thị mối quan hệ phụ thuộc, phải thêm “的” (như ví dụ ③, ④).',
      ex: [
        ['这是汉语词典，不是汉语课本。', 'Zhè shì Hànyǔ cídiǎn, bú shì Hànyǔ kèběn.', 'Đây là từ điển tiếng Trung, không phải sách giáo trình tiếng Trung.'],
        ['玛丽是加拿大人，不是美国人。', 'Mǎlì shì Jiānádà rén, bú shì Měiguó rén.', 'Mary là người Canada, không phải người Mỹ.'],
        ['她是我的同屋，也是我的同学。', 'Tā shì wǒ de tóngwū, yě shì wǒ de tóngxué.', 'Cô ấy là bạn cùng phòng của tôi, cũng là bạn học của tôi.'],
        ['他叫李军，是大卫的朋友。', 'Tā jiào Lǐ Jūn, shì Dàwèi de péngyou.', 'Anh ấy tên là Lý Quân, là bạn của Đại Vệ.'],
      ],
      tip: 'Ngược trật tự với tiếng Việt: 我朋友的杂志 (bạn tôi + 的 + tạp chí) = tạp chí của bạn tôi.',
    },
  ],
  sounds: {
    table: { cols: ['g', 'k', 'h'], rows: ['ai', 'ei', 'ao', 'ou'], cells: [['gai', 'kai', 'hai'], ['gei', 'kei', 'hei'], ['gao', 'kao', 'hao'], ['gou', 'kou', 'hou']] },
    words: [
      ['kāishǐ', '开始', 'bắt đầu'], ['zhōngwǔ', '中午', 'buổi trưa'], ['shēntǐ', '身体', 'cơ thể, sức khỏe'], ['gēqǔ', '歌曲', 'bài hát'],
      ['fēngjǐng', '风景', 'phong cảnh'], ['fāngfǎ', '方法', 'phương pháp'], ['gāojǔ', '高举', 'giơ cao'], ['biāozhǔn', '标准', 'tiêu chuẩn'],
      ['tīngdǒng', '听懂', 'nghe hiểu'], ['zhuājǐn', '抓紧', 'nắm chặt, tranh thủ'],
    ],
  },
  subs: [
    { lines: ['A：那是谁的书？', 'B：那是{0}的书。'], rows: [['李军'], ['大卫'], ['老师'], ['她'], ['中村']] },
    { lines: ['A：这是什么书？', 'B：这是{0}书。'], rows: [['汉语'], ['日语'], ['英语'], ['法语'], ['韩语']] },
    { lines: ['{0}是{1}，是{2}人。'], rows: [['大卫', '留学生', '美国'], ['李军', '我的朋友', '中国'], ['玛丽', '我的同学', '加拿大'], ['中村', '玛丽的同屋', '日本']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 50,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __a__u　__ing__u　__u__ou　__u__u　__ai__e', '2. p__d__　c__m__　j__l__　b__t__　m__d__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 51, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 51, sets: ['fill'] },
    { n: '四', zh: '分别用“谁”“什么”“哪国”把下列句子改成疑问句', vi: 'Dùng các từ “谁, 什么, 哪国” đổi các câu sau thành câu nghi vấn', page: 52, sets: ['ask'] },
    { n: '五', zh: '完成对话', vi: 'Hoàn thành hội thoại', page: 52, sets: ['dialog'] },
    { n: '六', page: 52, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 这 · 那 · 哪 · 什么 · 谁 · 也',
      type: 'fill',
      items: [
        { group: '1', q: 'A：这是___的课本？', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '谁', vi: 'Đây là sách giáo trình của ai?' },
        { group: '1', q: 'A：这是谁的课本？\nB：___是我朋友的课本。', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '这', also: ['那'], vi: 'Đây là sách giáo trình của bạn tôi.' },
        { group: '1', q: 'A：这是___课本？\nB：这是英语课本。', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '什么', vi: 'Đây là giáo trình gì? — Đây là giáo trình tiếng Anh.' },
        { group: '2', q: 'A：___本（běn, lượng từ “quyển”）是你的书？', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '哪', vi: 'Quyển nào là sách của bạn?' },
        { group: '2', q: 'A：哪本是你的书？\nB：___本是我的书。', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '这', also: ['那'], vi: 'Quyển này là sách của tôi.' },
        { group: '2', q: 'B：这本是我的书。\nA：那本___是你的书吗？\nB：是。', options: ['这', '那', '哪', '什么', '谁', '也'], answer: '也', vi: 'Quyển kia cũng là sách của bạn à? — Đúng.' },
      ],
    },
    {
      id: 'ask',
      title: 'Đặt câu hỏi cho phần gạch chân (谁 · 什么 · 哪国)',
      type: 'mcq',
      items: [
        { q: '这是【汉语】词典。', options: ['这是什么词典？', '这是谁的词典？', '这是哪国词典？'], answer: 0, say: '这是什么词典？' },
        { q: '他是【美国】留学生。', options: ['他是什么留学生？', '他是哪国留学生？', '他是谁留学生？'], answer: 1, say: '他是哪国留学生？' },
        { q: '这是【刘老师】的书。', options: ['这是谁的书？', '这是什么书？', '谁是刘老师的书？'], answer: 0, say: '这是谁的书？' },
        { q: '大卫的朋友叫【李军】。', options: ['大卫的朋友叫谁？', '大卫的朋友叫什么名字？', '谁叫李军吗？'], answer: 1, say: '大卫的朋友叫什么名字？' },
        { q: '中村是【玛丽】的同屋。', options: ['中村是谁的同屋？', '中村是什么同屋？', '中村是哪国同屋？'], answer: 0, say: '中村是谁的同屋？' },
      ],
    },
    {
      id: 'de',
      title: 'Sắp xếp thành câu (định ngữ + 的)',
      type: 'order',
      items: [
        { prompt: 'Đây là tạp chí của bạn tôi.', tiles: ['这', '是', '我', '朋友', '的', '杂志'], answers: ['这是我朋友的杂志'], end: '。', vi: 'Đây là tạp chí của bạn tôi.' },
        { prompt: 'Kia là sách của ai?', tiles: ['那', '是', '谁', '的', '书'], answers: ['那是谁的书'], end: '？', vi: 'Kia là sách của ai?' },
        { prompt: 'Cô ấy là bạn cùng phòng của Mary.', tiles: ['她', '是', '玛丽', '的', '同屋'], answers: ['她是玛丽的同屋'], end: '。', vi: 'Cô ấy là bạn cùng phòng của Mary.' },
        { prompt: 'Đây không phải là tạp chí Nhật Bản.', tiles: ['这', '不是', '日本', '的', '杂志'], answers: ['这不是日本的杂志'], end: '。', vi: 'Đây không phải tạp chí của Nhật.' },
      ],
    },
    {
      id: 'dialog',
      title: 'Hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: 'A：玛丽，这是你的课本吗？\nB：不是，______。', options: ['是我同屋的课本', '是我的课本', '我同屋是课本'], answer: 0, say: '不是，是我同屋的课本。' },
        { q: 'A：他是谁？是你的朋友吗？\nB：是，他叫______，是______。', options: ['李军 / 我的中国朋友', '中国 / 李军的朋友', '朋友 / 李军'], answer: 0, say: '是，他叫李军，是我的中国朋友。' },
      ],
    },
  ],
  write: '书同汉语课本日国朋友',
}
