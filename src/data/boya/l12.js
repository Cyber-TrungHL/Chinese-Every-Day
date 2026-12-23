// Bài 12 · 你在干什么 · Bạn đang làm gì?
export default {
  n: 12,
  goal: 'Gọi điện thoại hỏi bạn đang làm gì (在 + động từ + 呢), nói “mỗi… đều…” (每……都……), nói các thứ trong tuần và khoảng thời gian “từ… đến…” (从……到……).',
  // Bài khóa trang 109–110; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 243).
  // Bản dịch của sách viết “David”; ở đây ghi “Đại Vệ” cho thống nhất với các bài trước.
  dialogs: [
    {
      scene: 'Mary gọi điện cho Đại Vệ: Đại Vệ đang làm bài tập, còn Mary đang uống cà phê ở quán bar.',
      lines: [
        ['大卫', '喂，你好！', 'Wèi, nǐ hǎo!', 'Alo, xin chào!'],
        ['玛丽', '喂，大卫，是我，玛丽。', 'Wèi, Dàwèi, shì wǒ, Mǎlì.', 'Alo, Đại Vệ, là tôi, Mary đây.'],
        ['大卫', '啊，玛丽，你好！', 'À, Mǎlì, nǐ hǎo!', 'Mary à, chào bạn.'],
        ['玛丽', '大卫，你在干什么呢？', 'Dàwèi, nǐ zài gàn shénme ne?', 'Đại Vệ, bạn đang làm gì đấy?'],
        ['大卫', '我在做作业。', 'Wǒ zài zuò zuòyè.', 'Tôi đang làm bài tập về nhà.'],
        ['玛丽', '是吗？你每天都有很多作业吗？', 'Shì ma? Nǐ měi tiān dōu yǒu hěn duō zuòyè ma?', 'Thế à? Bạn mỗi ngày đều có nhiều bài tập thế à?'],
        ['大卫', '不是。今天是星期三，从早上八点到中午十二点，我有四节课，明天还有听写，所以作业很多。你呢？在干什么？', 'Bú shì. Jīntiān shì xīngqīsān, cóng zǎoshang bā diǎn dào zhōngwǔ shí’èr diǎn, wǒ yǒu sì jié kè, míngtiān hái yǒu tīngxiě, suǒyǐ zuòyè hěn duō. Nǐ ne? Zài gàn shénme?', 'Không phải, hôm nay là thứ tư, từ 8 giờ sáng đến 12 giờ trưa, tôi có 4 tiết học, ngày mai còn có nghe và viết, nên bài tập rất nhiều. Thế còn bạn? Đang làm gì đấy?'],
        ['玛丽', '我在酒吧喝咖啡。', 'Wǒ zài jiǔbā hē kāfēi.', 'Tôi đang uống cà phê ở quán bar.'],
        ['大卫', '哪个酒吧？', 'Nǎge jiǔbā?', 'Quán bar nào?'],
        ['玛丽', '学校书店对面的那个。', 'Xuéxiào shūdiàn duìmiàn de nàge.', 'Quán đối diện nhà sách trường học ấy.'],
        ['大卫', '你自己吗？', 'Nǐ zìjǐ ma?', 'Bạn đi một mình à?'],
        ['玛丽', '不，还有我的同屋和她的朋友，他们在唱歌呢。', 'Bù, hái yǒu wǒ de tóngwū hé tā de péngyou, tāmen zài chàng gē ne.', 'Không, còn có bạn cùng phòng của tôi và bạn của cô ấy nữa, họ đang hát.'],
        ['大卫', '明天你们没有课吗？', 'Míngtiān nǐmen méiyǒu kè ma?', 'Ngày mai các bạn không phải đi học à?'],
        ['玛丽', '有，我们十点就回宿舍。', 'Yǒu, wǒmen shí diǎn jiù huí sùshè.', 'Có, 10 giờ chúng tôi về ký túc xá.'],
      ],
      questions: [
        { q: '大卫在干什么？', vi: 'Đại Vệ đang làm gì?', options: ['他在做作业。', '他在喝咖啡。', '他在唱歌。'], answer: 0 },
        { q: '从早上八点到中午十二点，大卫有几节课？', vi: 'Từ 8 giờ sáng đến 12 giờ trưa, Đại Vệ có mấy tiết học?', options: ['两节', '四节', '八节'], answer: 1 },
        { q: '玛丽在哪儿喝咖啡？', vi: 'Mary uống cà phê ở đâu?', options: ['学校书店对面的酒吧', '学校的书店里', '她的宿舍'], answer: 0 },
      ],
    },
  ],
  // Từ mới trang 110–111 (bài này không có 专有名词). Sách in hai mục “在”: số 3 (adv./prep.) và số 21 (adv.).
  vocab: [
    ['喂', 'wèi', 'interj.', 'úy', 'alo (dùng khi trả lời điện thoại)'],
    ['啊', 'à', 'interj.', 'a', 'à, ồ'],
    ['在', 'zài', 'adv./prep.', 'tại', 'ở, đang ở'],
    ['干', 'gàn', 'v.', 'cán', 'làm'],
    ['做', 'zuò', 'v.', 'tố', 'làm'],
    ['作业', 'zuòyè', 'n.', 'tác nghiệp', 'bài tập'],
    ['每', 'měi', 'pron.', 'mỗi', 'mỗi, từng'],
    ['天', 'tiān', 'n.', 'thiên', 'ngày'],
    ['星期三', 'xīngqīsān', 'n.', 'tinh kỳ tam', 'thứ tư'],
    ['从……到……', 'cóng……dào……', '', 'tòng... đáo', 'từ... đến'],
    ['中午', 'zhōngwǔ', 'n.', 'trung ngọ', 'buổi trưa'],
    ['节', 'jié', 'mw.', 'tiết', 'tiết học (lượng từ)'],
    ['听写', 'tīngxiě', 'n.', 'thính tả', 'nghe và viết'],
    ['所以', 'suǒyǐ', 'conj.', 'sở dĩ', 'do đó, cho nên'],
    ['酒吧', 'jiǔbā', 'n.', 'tửu ba', 'quán rượu, quán bar'],
    ['喝', 'hē', 'v.', 'hát', 'uống'],
    ['咖啡', 'kāfēi', 'n.', 'ca phi', 'cà phê'],
    ['书店', 'shūdiàn', 'n.', 'thư điếm', 'hiệu sách'],
    ['对面', 'duìmiàn', 'n.', 'đối diện', 'đối diện'],
    ['自己', 'zìjǐ', 'pron.', 'tự kỷ', 'tự mình, một mình'],
    ['在', 'zài', 'adv.', 'tại', 'đang'],
    ['唱', 'chàng', 'v.', 'xướng', 'hát, ca hát'],
    ['歌', 'gē', 'n.', 'ca', 'bài hát'],
    ['回', 'huí', 'v.', 'hồi', 'trở về'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 111–113). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ ngữ pháp sách không dịch; nghĩa tiếng Việt do trang web soạn.
  notes: [
    {
      zh: '喂',
      title: 'Alo',
      body: '“喂” là hô ngữ người Trung Quốc thường dùng khi gọi điện thoại.',
      exLabel: 'Trong bài khóa',
      ex: [
        ['喂，你好！', 'Wèi, nǐ hǎo!', 'Alo, xin chào!'],
        ['喂，大卫，是我，玛丽。', 'Wèi, Dàwèi, shì wǒ, Mǎlì.', 'Alo, Đại Vệ, là tôi, Mary đây.'],
      ],
      tip: 'Sách ghi “喂” là wèi; khi nghe điện thoại, người Trung Quốc thường đọc lên giọng thành “wéi”.',
    },
  ],
  grammar: [
    {
      zh: 'S + 在 + VP（呢）',
      title: 'Đang',
      key: [
        ['你在干什么呢？', 'Nǐ zài gàn shénme ne?', 'Bạn đang làm gì đấy?'],
        ['他们在唱歌呢。', 'Tāmen zài chàng gē ne.', 'Họ đang hát.'],
      ],
      note: '“在 + VP”, “在 + VP + 呢” biểu thị động tác đang tiến hành hoặc trạng thái đang tồn tại.',
      // Ví dụ ② sách in chú thích “（xiūxi，nghỉ ngơi）” ngay trong câu; giữ nguyên (file đọc tự bỏ phần trong ngoặc).
      ex: [
        ['昨天晚上8点，我在看电影。', 'Zuótiān wǎnshang bā diǎn, wǒ zài kàn diànyǐng.', 'Lúc 8 giờ tối hôm qua, tôi đang xem phim.'],
        ['大卫现在在喝啤酒呢，他想休息（xiūxi，nghỉ ngơi）一下儿。', 'Dàwèi xiànzài zài hē píjiǔ ne, tā xiǎng xiūxi yíxiàr.', 'Bây giờ Đại Vệ đang uống bia, anh ấy muốn nghỉ ngơi một chút.'],
        { ab: [
          ['A', '你现在在干什么呢？', 'Nǐ xiànzài zài gàn shénme ne?', 'Bây giờ bạn đang làm gì thế?'],
          ['B', '我在上课呢。', 'Wǒ zài shàng kè ne.', 'Tôi đang trong giờ học.'],
        ] },
        { ab: [
          ['A', '星期三上午十点，你在干什么？', 'Xīngqīsān shàngwǔ shí diǎn, nǐ zài gàn shénme?', 'Mười giờ sáng thứ Tư, bạn đang làm gì?'],
          ['B', '我在学校的商店买东西。', 'Wǒ zài xuéxiào de shāngdiàn mǎi dōngxi.', 'Tôi đang mua đồ ở cửa hàng của trường.'],
        ] },
      ],
      tip: '“在 + động từ” là “đang” (我在做作业); “在 + nơi chốn” là “ở, tại” như bài 4. Trong câu “我在酒吧喝咖啡” và ví dụ ④, “在” đứng trước nơi chốn (ở quán bar, ở cửa hàng); vì là câu trả lời cho “你在干什么？” nên vẫn hiểu là “đang… ở…”.',
    },
    {
      zh: '每……都……',
      title: 'Mỗi... đều...',
      key: [['你每天都有很多作业吗？', 'Nǐ měi tiān dōu yǒu hěn duō zuòyè ma?', 'Bạn mỗi ngày đều có nhiều bài tập thế à?']],
      note: 'Biểu thị không có ngoại lệ.',
      ex: [
        ['我每天早上都喝咖啡。', 'Wǒ měi tiān zǎoshang dōu hē kāfēi.', 'Sáng nào tôi cũng uống cà phê.'],
        ['他们每个人都知道。', 'Tāmen měi ge rén dōu zhīdào.', 'Họ ai cũng biết.'],
        ['这儿每天都下雨。', 'Zhèr měi tiān dōu xià yǔ.', 'Ở đây ngày nào cũng mưa.'],
        ['大卫每个周末都去酒吧。', 'Dàwèi měi ge zhōumò dōu qù jiǔbā.', 'Cuối tuần nào Đại Vệ cũng đi quán bar.'],
      ],
      tip: 'Sau “每” thường có lượng từ (每个人, 每个周末); riêng “天” đứng ngay sau “每” (每天, không nói 每个天). “都” luôn đứng ngay trước động từ: 我每天都喝咖啡, không nói 我都每天喝咖啡.',
    },
    {
      zh: '星期的表达法',
      title: 'Cách biểu đạt ngày trong tuần',
      // Sách chỉ in bảng (không có câu trích bài khóa và lời giải thích): mỗi cột là một ví dụ.
      exLabel: 'Bảng trong sách',
      ex: [
        ['星期一', 'xīngqīyī', 'Thứ 2'],
        ['星期二', 'xīngqī’èr', 'Thứ 3'],
        ['星期三', 'xīngqīsān', 'Thứ 4'],
        ['星期四', 'xīngqīsì', 'Thứ 5'],
        ['星期五', 'xīngqīwǔ', 'Thứ 6'],
        ['星期六', 'xīngqīliù', 'Thứ 7'],
        ['星期日（星期天）', 'xīngqīrì (xīngqītiān)', 'Chủ nhật'],
      ],
      tip: 'Cách nhớ: số sau “星期” nhỏ hơn “thứ” của tiếng Việt một đơn vị (星期一 = thứ Hai, 星期六 = thứ Bảy). Chủ nhật là 星期日 hoặc 星期天 (星期天 hay dùng khi nói), không có “星期七”. Hỏi thứ mấy: 今天星期几？',
    },
    {
      zh: '从……到……',
      title: 'Từ... đến...',
      key: [['从早上八点到中午十二点，我有四节课。', 'Cóng zǎoshang bā diǎn dào zhōngwǔ shí’èr diǎn, wǒ yǒu sì jié kè.', 'Từ 8 giờ sáng đến 12 giờ trưa, tôi có 4 tiết học.']],
      note: 'Biểu thị thời gian bắt đầu và kết thúc.',
      ex: [
        ['中村从下午四点到晚上八点有时间。', 'Zhōngcūn cóng xiàwǔ sì diǎn dào wǎnshang bā diǎn yǒu shíjiān.', 'Nakamura có thời gian từ 4 giờ chiều đến 8 giờ tối.'],
        ['他们从星期一到星期五都有课。', 'Tāmen cóng xīngqīyī dào xīngqīwǔ dōu yǒu kè.', 'Từ thứ Hai đến thứ Sáu họ đều có tiết học.'],
        ['大卫从晚上八点到十点做作业。', 'Dàwèi cóng wǎnshang bā diǎn dào shí diǎn zuò zuòyè.', 'Đại Vệ làm bài tập từ 8 giờ đến 10 giờ tối.'],
      ],
      tip: '“从……到……” đứng trước động từ, trước hoặc sau chủ ngữ đều được (大卫从八点到十点做作业 / 从八点到十点，大卫做作业), không đặt cuối câu như tiếng Việt. Muốn nói “ngày nào trong khoảng đó cũng…” thì thêm “都”: 从星期一到星期五都有课.',
    },
  ],
  // 朗读 trang 113: bảng c · q · ch với uan · uen · üan · üen (ô trống là tổ hợp không có), rồi 10 từ.
  sounds: {
    table: {
      cols: ['c', 'q', 'ch'],
      rows: ['uan', 'uen', 'üan', 'üen'],
      cells: [['cuan', '', 'chuan'], ['cun', '', 'chun'], ['', 'quan', ''], ['', 'qun', '']],
    },
    words: [
      ['xiàoyuán', '校园', 'khuôn viên trường'], ['bù chún', '不纯', 'không thuần, không tinh khiết'], ['zuò chuán', '坐船', 'đi thuyền'], ['miàntiáor', '面条儿', 'mì sợi'],
      ['rèqíng', '热情', 'nhiệt tình'], ['lùnwén', '论文', 'luận văn'], ['quàn xué', '劝学', 'khuyến học'], ['xìngfú', '幸福', 'hạnh phúc'],
      ['bào míng', '报名', 'đăng ký, ghi danh'], ['quèshí', '确实', 'quả thật, đúng là'],
    ],
  },
  // 替换练习 trang 113–114
  subs: [
    { lines: ['A：你在干什么呢？', 'B：我在{0}呢。'], rows: [['做作业'], ['喝啤酒'], ['买书'], ['游泳'], ['唱歌']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 113,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __un__uang　__uan__ui　__uan__ai　__uan__u　__uan__iu', '2. y__y__　h__l__　sh__y__　w__q__　j__s__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 113, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 114, sets: ['fill'] },
    { n: '四', zh: '用“从……到……”连词成句', vi: 'Dùng “从…到…” nối các từ thành câu', page: 114, sets: ['cong'] },
    {
      n: '五', zh: '看课表说时间安排', vi: 'Nhìn thời khóa biểu và nói thời gian', page: 115, kind: 'speak',
      example: '例：今天是星期三，我上午下午都有课，晚上还有讲座。',
      tip: 'Chọn một ngày trong thời khóa biểu (mô tả bên dưới) và nói theo câu mẫu: hôm nay thứ mấy, buổi nào có tiết, tiết gì, từ mấy giờ đến mấy giờ. Cố dùng “从……到……”, “都”, “还”. Sau đó mở câu gợi ý để so.',
      note: 'Sách in thời khóa biểu “课程表” từ 星期一 đến 星期五, mỗi ngày 10 tiết. Buổi sáng (上午): 第一节 8：00—8：50, 第二节 9：00—9：50, 第三节 10：10—11：00, 第四节 11：10—12：00; buổi chiều (下午): 第五节 13：00—13：50, 第六节 14：00—14：50, 第七节 15：10—16：00, 第八节 16：10—17：00; buổi tối (晚上): 第九节 18：00—18：50, 第十节 19：00—19：50. Thứ Hai: tiết 1–2 汉语 (Hán ngữ), tiết 3–4 口语 (khẩu ngữ), tiết 5–6 听力 (nghe). Thứ Ba: tiết 1–2 口语, tiết 3–4 汉语, tiết 9–10 讲座 (tọa đàm). Thứ Tư: tiết 1–2 口语, tiết 5–6 汉字 (chữ Hán), tiết 9–10 讲座. Thứ Năm: tiết 3–4 汉语, tiết 5–6 听力. Thứ Sáu: tiết 1–2 汉语, tiết 3–4 口语. Các ô còn lại để trống (không có tiết).',
      model: [
        ['今天是星期一，我上午下午都有课，晚上没有课。', 'Jīntiān shì xīngqīyī, wǒ shàngwǔ xiàwǔ dōu yǒu kè, wǎnshang méiyǒu kè.', 'Hôm nay là thứ Hai, buổi sáng và buổi chiều tôi đều có tiết học, buổi tối không có tiết.'],
        ['星期一上午我有两节汉语课、两节口语课，下午还有两节听力课。', 'Xīngqīyī shàngwǔ wǒ yǒu liǎng jié Hànyǔ kè, liǎng jié kǒuyǔ kè, xiàwǔ hái yǒu liǎng jié tīnglì kè.', 'Sáng thứ Hai tôi có 2 tiết Hán ngữ, 2 tiết khẩu ngữ, buổi chiều còn có 2 tiết nghe.'],
        ['今天是星期二，我上午有课，下午没有课，晚上还有讲座。', 'Jīntiān shì xīngqī’èr, wǒ shàngwǔ yǒu kè, xiàwǔ méiyǒu kè, wǎnshang hái yǒu jiǎngzuò.', 'Hôm nay là thứ Ba, buổi sáng tôi có tiết học, buổi chiều không có tiết, buổi tối còn có buổi tọa đàm.'],
        ['星期二晚上从六点到七点五十有讲座。', 'Xīngqī’èr wǎnshang cóng liù diǎn dào qī diǎn wǔshí yǒu jiǎngzuò.', 'Tối thứ Ba từ 6 giờ đến 7 giờ 50 có buổi tọa đàm.'],
        ['星期三上午从八点到九点五十，我有两节口语课。', 'Xīngqīsān shàngwǔ cóng bā diǎn dào jiǔ diǎn wǔshí, wǒ yǒu liǎng jié kǒuyǔ kè.', 'Sáng thứ Tư từ 8 giờ đến 9 giờ 50, tôi có 2 tiết khẩu ngữ.'],
        ['今天是星期四，我从上午十点十分到十二点有汉语课，下午还有两节听力课。', 'Jīntiān shì xīngqīsì, wǒ cóng shàngwǔ shí diǎn shí fēn dào shí’èr diǎn yǒu Hànyǔ kè, xiàwǔ hái yǒu liǎng jié tīnglì kè.', 'Hôm nay là thứ Năm, từ 10 giờ 10 sáng đến 12 giờ tôi có tiết Hán ngữ, buổi chiều còn có 2 tiết nghe.'],
        ['今天是星期五，我上午有四节课，下午和晚上都没有课。', 'Jīntiān shì xīngqīwǔ, wǒ shàngwǔ yǒu sì jié kè, xiàwǔ hé wǎnshang dōu méiyǒu kè.', 'Hôm nay là thứ Sáu, buổi sáng tôi có 4 tiết học, buổi chiều và buổi tối đều không có tiết.'],
        ['从星期一到星期五，我每天上午都有课。', 'Cóng xīngqīyī dào xīngqīwǔ, wǒ měi tiān shàngwǔ dōu yǒu kè.', 'Từ thứ Hai đến thứ Sáu, sáng nào tôi cũng có tiết học.'],
      ],
    },
    { n: '六', page: 115, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 所以 · 对面 · 就 · 节 · 自己',
      type: 'fill',
      items: [
        { q: '夏天太热，___我不喜欢夏天。', options: ['所以', '对面', '就', '节', '自己'], answer: '所以', vi: 'Mùa hè nóng quá, cho nên tôi không thích mùa hè.' },
        { q: '大卫没有时间，你___去看电影吧。', options: ['所以', '对面', '就', '节', '自己'], answer: '自己', vi: 'Đại Vệ không có thời gian, bạn tự đi xem phim đi.' },
        { q: '我们学校早上八点___上课，太早了。', options: ['所以', '对面', '就', '节', '自己'], answer: '就', vi: 'Trường chúng tôi 8 giờ sáng đã vào học rồi, sớm quá.', explain: '“就” đặt trước động từ, nhấn mạnh việc xảy ra sớm (mới 8 giờ đã vào học).' },
        { q: '我在201，她在202，她的房间在我房间的___。', options: ['所以', '对面', '就', '节', '自己'], answer: '对面', vi: 'Tôi ở phòng 201, cô ấy ở phòng 202, phòng của cô ấy ở đối diện phòng tôi.' },
        { q: '从星期二到星期五，每天我都有四___课。', options: ['所以', '对面', '就', '节', '自己'], answer: '节', vi: 'Từ thứ Ba đến thứ Sáu, ngày nào tôi cũng có bốn tiết học.', explain: '“节” là lượng từ của tiết học: 四节课.' },
      ],
    },
    {
      id: 'cong',
      title: 'Dùng “从……到……” nối các từ thành câu',
      type: 'order',
      items: [
        { prompt: '1. 早上八点　中午十二点　有课', tiles: ['中午十二点', '有课', '从', '到', '早上八点'], answers: ['从早上八点到中午十二点有课'], end: '。', vi: 'Có tiết học từ 8 giờ sáng đến 12 giờ trưa.' },
        { prompt: '2. 上午十点　下午四点　没有时间', tiles: ['到', '没有时间', '上午十点', '从', '下午四点'], answers: ['从上午十点到下午四点没有时间'], end: '。', vi: 'Từ 10 giờ sáng đến 4 giờ chiều không có thời gian.' },
        { prompt: '3. 晚上八点　十点　做作业', tiles: ['十点', '从', '做作业', '晚上八点', '到'], answers: ['从晚上八点到十点做作业'], end: '。', vi: 'Làm bài tập từ 8 giờ đến 10 giờ tối.' },
        { prompt: '4. 星期一　星期五　有课', tiles: ['有课', '星期五', '到', '星期一', '从'], answers: ['从星期一到星期五有课'], end: '。', vi: 'Từ thứ Hai đến thứ Sáu có tiết học.' },
        { prompt: '5. 今天下午　明天上午　在宿舍里休息（xiūxi，nghỉ ngơi）', tiles: ['明天上午', '在宿舍里休息', '从', '今天下午', '到'], answers: ['从今天下午到明天上午在宿舍里休息'], end: '。', vi: 'Từ chiều nay đến sáng mai nghỉ ngơi ở ký túc xá.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: 在……呢 · 每……都…… · 从……到……',
      type: 'order',
      items: [
        { prompt: 'Bạn đang làm gì đấy?', tiles: ['什么', '在', '呢', '你', '干'], answers: ['你在干什么呢'], end: '？', vi: 'Bạn đang làm gì đấy?' },
        { prompt: 'Họ đang hát.', tiles: ['呢', '唱歌', '他们', '在'], answers: ['他们在唱歌呢'], end: '。', vi: 'Họ đang hát.' },
        { prompt: 'Tôi đang uống cà phê ở quán bar.', tiles: ['喝', '酒吧', '我', '咖啡', '在'], answers: ['我在酒吧喝咖啡'], end: '。', vi: 'Tôi đang uống cà phê ở quán bar.' },
        { prompt: 'Sáng nào tôi cũng uống cà phê.', tiles: ['都', '早上', '喝', '我', '咖啡', '每天'], answers: ['我每天早上都喝咖啡', '每天早上我都喝咖啡'], end: '。', vi: 'Sáng nào tôi cũng uống cà phê.' },
        { prompt: 'Cuối tuần nào Đại Vệ cũng đi quán bar.', tiles: ['周末', '去', '大卫', '都', '酒吧', '每个'], answers: ['大卫每个周末都去酒吧', '每个周末大卫都去酒吧'], end: '。', vi: 'Cuối tuần nào Đại Vệ cũng đi quán bar.' },
        { prompt: 'Từ thứ Hai đến thứ Sáu họ đều có tiết học.', tiles: ['到', '他们', '有课', '星期一', '都', '从', '星期五'], answers: ['他们从星期一到星期五都有课', '从星期一到星期五他们都有课'], end: '。', vi: 'Từ thứ Hai đến thứ Sáu họ đều có tiết học.' },
      ],
    },
    {
      id: 'week',
      title: 'Chọn đáp án đúng: thứ trong tuần · 在 · 每……都…… · 从……到……',
      type: 'mcq',
      items: [
        { q: 'Thứ Tư nói bằng tiếng Trung là:', options: ['星期三', '星期四', '星期二'], answer: 0, say: '星期三', explain: 'Số sau “星期” nhỏ hơn “thứ” của tiếng Việt một đơn vị: thứ Tư → 星期三.' },
        { q: 'Chủ nhật nói bằng tiếng Trung là:', options: ['星期七', '星期天', '星期六'], answer: 1, say: '星期天', explain: 'Chủ nhật là 星期日 hoặc 星期天; không có “星期七”. 星期六 là thứ Bảy.' },
        { q: '今天是星期五，明天是______。', options: ['星期六', '星期四', '星期日'], answer: 0, say: '今天是星期五，明天是星期六。', vi: 'Hôm nay là thứ Sáu, ngày mai là thứ Bảy.' },
        { q: 'A：你在干什么呢？\nB：我______做作业呢。', options: ['在', '是', '有'], answer: 0, say: '我在做作业呢。', vi: 'Tôi đang làm bài tập.' },
        { q: '我每天早上______喝咖啡。', options: ['都', '是', '从'], answer: 0, say: '我每天早上都喝咖啡。', vi: 'Sáng nào tôi cũng uống cà phê.', explain: '“每……都……”: “都” đứng ngay trước động từ, biểu thị không có ngoại lệ.' },
        { q: '______星期一到星期五，他们都有课。', options: ['从', '是', '到'], answer: 0, say: '从星期一到星期五，他们都有课。', vi: 'Từ thứ Hai đến thứ Sáu, họ đều có tiết học.' },
        { q: '大卫从晚上八点______十点做作业。', options: ['到', '从', '在'], answer: 0, say: '大卫从晚上八点到十点做作业。', vi: 'Đại Vệ làm bài tập từ 8 giờ đến 10 giờ tối.' },
        { q: 'Câu nào đúng?', options: ['我每天都喝咖啡。', '我都每天喝咖啡。', '每天我喝都咖啡。'], answer: 0, say: '我每天都喝咖啡。', vi: 'Ngày nào tôi cũng uống cà phê.', explain: '“都” phải đứng ngay trước động từ (喝).' },
      ],
    },
  ],
  write: '干做作每从到所以吧点',
}
