// Bài 17 · 做客（一） · Làm khách (1)
export default {
  n: 17,
  goal: 'Đến nhà người khác làm khách: mời vào, tặng quà, mời uống (请进, 一点儿心意，请收下, 什么都行); hỏi lựa chọn bằng “（是）A 还是 B”, nhấn mạnh bằng “就是”, nói khả năng bằng “会”.',
  // Bài khóa trang 143–144; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 245–246).
  // Sách in một bài khóa, giữa bài có dòng “……” (lược bớt một đoạn); ở đây tách thành hai đoạn hội thoại.
  // Phiên âm câu “我喜欢坐公共汽车……” sách in nhầm “gōngòng qìchē”; ở đây sửa thành “gōnggòng qìchē” như câu trước.
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  dialogs: [
    {
      scene: 'Đại Vệ và Mary đến nhà thầy Lưu làm khách: tặng quà, được mời uống nước, kể chuyện đi đường.',
      lines: [
        ['刘老师', '请进，请进！', 'Qǐng jìn, qǐng jìn!', 'Mời vào! Mời vào!'],
        ['大卫', '老师，您的家真干净啊！', 'Lǎoshī, nín de jiā zhēn gānjìng a!', 'Thưa thầy, nhà thầy sạch quá ạ!'],
        ['刘老师', '是吗？来，坐这儿吧！', 'Shì ma? Lái, zuò zhèr ba!', 'Thế à? Lại đây, ngồi đây đi!'],
        ['大卫', '这是给您的礼物。', 'Zhè shì gěi nín de lǐwù.', 'Đây là quà tặng thầy ạ.'],
        ['刘老师', '哎呀！你们太客气了。', 'Āiyā! Nǐmen tài kèqi le.', 'Ôi! Các em khách sáo quá rồi.'],
        ['大卫', '一点儿心意，请收下。', 'Yìdiǎnr xīnyì, qǐng shōuxia.', 'Một chút lòng thành, xin thầy nhận cho ạ.'],
        ['刘老师', '谢谢！你们喝什么？茶还是果汁？', 'Xièxie! Nǐmen hē shénme? Chá háishi guǒzhī?', 'Cảm ơn các em! Các em uống gì? Trà hay nước ép trái cây?'],
        ['大卫', '随便，什么都行。', 'Suíbiàn, shénme dōu xíng.', 'Dạ, gì cũng được ạ.'],
        ['玛丽', '我喝茶。', 'Wǒ hē chá.', 'Em uống trà ạ.'],
        ['刘老师', '路上顺利吗？', 'Lùshang shùnlì ma?', 'Đi đường thuận lợi không?'],
        ['玛丽', '不太顺利，车上有点儿挤，地铁站也有点儿远。', 'Bú tài shùnlì, chē shang yǒudiǎnr jǐ, dìtiězhàn yě yǒudiǎnr yuǎn.', 'Cũng không thuận lợi lắm, trên xe hơi đông người, ga tàu điện ngầm cũng hơi xa.'],
        ['刘老师', '你们一般坐公共汽车还是打车？', 'Nǐmen yìbān zuò gōnggòng qìchē háishi dǎ chē?', 'Các em thường đi xe buýt hay đi taxi?'],
        ['大卫', '我喜欢坐公共汽车，车上有空调，很舒服。', 'Wǒ xǐhuan zuò gōnggòng qìchē, chē shang yǒu kōngtiáo, hěn shūfu.', 'Em thích đi xe buýt, trên xe có điều hòa, rất thoải mái.'],
        ['玛丽', '我喜欢坐地铁。', 'Wǒ xǐhuan zuò dìtiě.', 'Em thích đi tàu điện ngầm.'],
      ],
      questions: [
        { q: '玛丽喝什么？', vi: 'Mary uống gì?', options: ['茶', '果汁', '咖啡'], answer: 0, explain: 'Đại Vệ nói “随便，什么都行” (gì cũng được), còn Mary chọn trà.' },
        { q: 'Vì sao đi đường không thuận lợi lắm?', options: ['Vì trên xe hơi đông, ga tàu điện ngầm cũng hơi xa.', 'Vì trời mưa, đường rất xa.', 'Vì hai bạn không biết nhà thầy ở đâu.'], answer: 0 },
        { q: '大卫为什么喜欢坐公共汽车？', vi: 'Vì sao Đại Vệ thích đi xe buýt?', options: ['车上有空调，很舒服', '车上不挤', '公共汽车站不远'], answer: 0 },
      ],
    },
    {
      scene: 'Một lúc sau, thầy Lưu mời hai bạn ở lại ăn trưa: ăn sủi cảo (饺子 jiǎozi) và hỏi các bạn có biết gói (包 bāo) sủi cảo không.',
      // Câu cuối: bản dịch của sách ghi “Không tính là biết”, nghĩa là “không biết (gói) lắm”.
      lines: [
        ['刘老师', '你们饿不饿？中午在我家吃饺子，怎么样？', 'Nǐmen è bu è? Zhōngwǔ zài wǒ jiā chī jiǎozi, zěnmeyàng?', 'Các em đói không? Buổi trưa ăn sủi cảo ở nhà thầy nhé, thế nào?'],
        ['大卫', '太好了，我最喜欢吃的就是饺子。', 'Tài hǎo le, wǒ zuì xǐhuan chī de jiù shì jiǎozi.', 'Tốt quá rồi, em thích nhất là ăn sủi cảo.'],
        ['刘老师', '你们会包吗？', 'Nǐmen huì bāo ma?', 'Các em biết gói không?'],
        ['玛丽', '不太会，我们试试吧！', 'Bú tài huì, wǒmen shìshi ba!', 'Không tính là biết, chúng em sẽ thử ạ.'],
      ],
      questions: [
        { q: '中午他们在哪儿吃饺子？', vi: 'Buổi trưa họ ăn sủi cảo ở đâu?', options: ['在刘老师家', '在学校', '在宿舍'], answer: 0 },
        { q: '大卫最喜欢吃什么？', vi: 'Đại Vệ thích ăn gì nhất?', options: ['饺子', '蛋糕', '巧克力'], answer: 0 },
        { q: '玛丽他们会包饺子吗？', vi: 'Mary và các bạn có biết gói sủi cảo không?', options: ['很会', '不太会'], answer: 1, explain: 'Mary trả lời “不太会，我们试试吧！”: không biết gói lắm, nhưng sẽ thử.' },
      ],
    },
  ],
  // Từ mới trang 144–145 (bài này không có 专有名词). 饺子 (jiǎozi: sủi cảo) và 包 (bāo: gói) có trong bài khóa; hai từ này đã học ở Bài 16.
  // 试: cột Hán Việt sách in “thức” (lỗi in, âm Hán Việt của 试 là “thí”); ở đây sửa thành “thí”.
  vocab: [
    ['做客', 'zuò kè', '', 'tố khách', 'làm khách'],
    ['请进', 'qǐng jìn', '', 'thỉnh tiến', 'mời vào'],
    ['真', 'zhēn', 'adv.', 'chân', 'thật, thật sự'],
    ['干净', 'gānjìng', 'adj.', 'can tịnh', 'sạch sẽ'],
    ['坐', 'zuò', 'v.', 'tọa', 'ngồi'],
    ['哎呀', 'āiyā', 'interj.', 'ngải nha', 'ái chà, ôi chao'],
    ['客气', 'kèqi', 'adj.', 'khách khí', 'khách sáo, khách khí'],
    ['一点儿', 'yìdiǎnr', 'q.', 'nhất điểm nhi', 'một chút, một ít'],
    ['心意', 'xīnyì', 'n.', 'tâm ý', 'tấm lòng'],
    ['收下', 'shōuxia', '', 'thu hạ', 'nhận lấy'],
    ['茶', 'chá', 'n.', 'trà', 'trà'],
    ['果汁', 'guǒzhī', 'n.', 'quả trấp', 'nước ép trái cây'],
    ['随便', 'suí biàn', '', 'tùy tiện', 'tùy ý, tùy thích'],
    ['行', 'xíng', 'v.', 'hành', 'được'],
    ['路上', 'lùshang', 'n.', 'lộ thượng', 'trên đường'],
    ['顺利', 'shùnlì', 'adj.', 'thuận lợi', 'thuận lợi'],
    ['挤', 'jǐ', 'adj.', 'tễ', 'đông đúc, chen chúc'],
    ['打车', 'dǎ chē', '', 'đả xa', 'bắt xe, gọi xe taxi'],
    ['地铁', 'dìtiě', 'n.', 'địa thiết', 'tàu điện ngầm'],
    ['站', 'zhàn', 'n.', 'trạm', 'ga (tàu)'],
    ['远', 'yuǎn', 'adj.', 'viễn', 'xa'],
    ['空调', 'kōngtiáo', 'n.', 'không điều', 'máy điều hòa'],
    ['饿', 'è', 'adj.', 'ngã', 'đói'],
    ['吃', 'chī', 'v.', 'ngật', 'ăn'],
    ['会', 'huì', 'aux.', 'hội', 'biết'],
    ['试', 'shì', 'v.', 'thí', 'thử'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 145–146). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ ngữ pháp sách không dịch; nghĩa tiếng Việt do trang web soạn.
  notes: [
    {
      zh: '一点儿心意，请收下',
      title: 'Một chút lòng thành, xin thầy nhận cho',
      body: 'Lời nói khách sáo thường dùng khi tặng quà cho người khác.',
      exLabel: 'Trong bài khóa',
      ex: [
        { ab: [
          ['大卫', '这是给您的礼物。', 'Zhè shì gěi nín de lǐwù.', 'Đây là quà tặng thầy ạ.'],
          ['刘老师', '哎呀！你们太客气了。', 'Āiyā! Nǐmen tài kèqi le.', 'Ôi! Các em khách sáo quá rồi.'],
          ['大卫', '一点儿心意，请收下。', 'Yìdiǎnr xīnyì, qǐng shōuxia.', 'Một chút lòng thành, xin thầy nhận cho ạ.'],
        ] },
      ],
      tip: 'Người nhận quà thường đáp lại bằng câu khách sáo “你太客气了 / 你们太客气了” (bạn khách sáo quá) rồi mới nhận và cảm ơn, như thầy Lưu trong bài khóa.',
    },
    {
      zh: '什么都行',
      title: 'Thế nào cũng được',
      body: 'Câu trả lời tương đối khách sáo của khách khi chủ nhà hỏi khách muốn ăn gì hoặc uống gì.',
      exLabel: 'Trong bài khóa',
      ex: [
        { ab: [
          ['刘老师', '你们喝什么？茶还是果汁？', 'Nǐmen hē shénme? Chá háishi guǒzhī?', 'Các em uống gì? Trà hay nước ép trái cây?'],
          ['大卫', '随便，什么都行。', 'Suíbiàn, shénme dōu xíng.', 'Dạ, gì cũng được ạ.'],
        ] },
      ],
      tip: '“什么 + 都 + 行” nghĩa là “cái gì cũng được”: đại từ nghi vấn 什么 ở đây không dùng để hỏi mà có nghĩa “bất cứ cái gì”. Hay đi kèm “随便” (tùy ý): 随便，什么都行。',
    },
  ],
  grammar: [
    {
      zh: '（是）A 还是 B',
      title: 'A hay là B',
      key: [['你们一般坐公共汽车还是打车？', 'Nǐmen yìbān zuò gōnggòng qìchē háishi dǎ chē?', 'Các em thường đi xe buýt hay đi taxi?']],
      note: 'Thường dùng trong câu nghi vấn, biểu thị sự lựa chọn.',
      ex: [
        ['你是美国人还是加拿大人？', 'Nǐ shì Měiguó rén háishi Jiānádà rén?', 'Bạn là người Mỹ hay người Canada?'],
        ['你（是）喝茶还是喝咖啡？', 'Nǐ (shì) hē chá háishi hē kāfēi?', 'Bạn uống trà hay uống cà phê?'],
        ['（是）你去还是我去？', '(Shì) nǐ qù háishi wǒ qù?', 'Bạn đi hay tôi đi?'],
      ],
      tip: 'Câu hỏi lựa chọn đã là câu hỏi nên cuối câu không thêm “吗” (không nói 你喝茶还是喝咖啡吗？). Chữ “是” trong ngoặc có thể bỏ; ở ví dụ ① “是” là động từ chính (là) nên phải giữ. Người trả lời chọn một trong hai: A：你喝茶还是喝咖啡？ B：我喝茶。',
    },
    {
      zh: '就是',
      title: 'Chính là',
      key: [['我最喜欢吃的就是饺子。', 'Wǒ zuì xǐhuan chī de jiù shì jiǎozi.', 'Thứ em thích ăn nhất chính là sủi cảo.']],
      note: 'Dùng để biểu thị ý nhấn mạnh.',
      ex: [
        ['他就是刘老师。', 'Tā jiù shì Liú lǎoshī.', 'Ông ấy chính là thầy Lưu.'],
        ['这儿就是图书馆。', 'Zhèr jiù shì túshūguǎn.', 'Đây chính là thư viện.'],
      ],
      tip: '“就是” khẳng định đúng người, vật, nơi đang nói tới, không phải cái khác: 他就是刘老师 = chính ông ấy là thầy Lưu. Mẫu câu “我最喜欢 + động từ + 的 + 就是 + danh từ” rất hay dùng để nói thứ mình thích nhất (định ngữ có động từ, bài 14).',
    },
    {
      zh: '会（1）',
      title: 'Biết (1)',
      key: [['你们会包吗？', 'Nǐmen huì bāo ma?', 'Các em biết gói không?']],
      note: 'Đứng trước động từ, dùng để biểu thị năng lực.',
      ex: [
        ['我会包饺子。', 'Wǒ huì bāo jiǎozi.', 'Tôi biết gói sủi cảo.'],
        ['我会说英语，他不会说英语。', 'Wǒ huì shuō Yīngyǔ, tā bú huì shuō Yīngyǔ.', 'Tôi biết nói tiếng Anh, anh ấy không biết nói tiếng Anh.'],
        ['你会骑自行车吗？', 'Nǐ huì qí zìxíngchē ma?', 'Bạn có biết đi xe đạp không?'],
      ],
      tip: '“会” chỉ năng lực có được nhờ học, luyện tập (biết nói tiếng Anh, biết đi xe đạp, biết gói sủi cảo). Phủ định: 不会 + động từ (đọc “bú huì”). Trả lời ngắn chỉ cần “会” / “不会” / “不太会” (như Mary: 不太会，我们试试吧！).',
    },
  ],
  // 朗读 trang 147: bảng g · k · h · j · q · x với üe · uei · üan · uan · ün · uen (ô trống là tổ hợp không có), rồi 16 từ.
  // Nghĩa tiếng Việt của các từ do trang web soạn.
  sounds: {
    table: {
      cols: ['g', 'k', 'h', 'j', 'q', 'x'],
      rows: ['üe', 'uei', 'üan', 'uan', 'ün', 'uen'],
      cells: [
        ['', '', '', 'jue', 'que', 'xue'],
        ['gui', 'kui', 'hui', '', '', ''],
        ['', '', '', 'juan', 'quan', 'xuan'],
        ['guan', 'kuan', 'huan', '', '', ''],
        ['', '', '', 'jun', 'qun', 'xun'],
        ['gun', 'kun', 'hun', '', '', ''],
      ],
    },
    words: [
      ['qiúxié', '球鞋', 'giày thể thao'], ['yóuwán', '游玩', 'đi chơi, du ngoạn'], ['wéntán', '文坛', 'văn đàn, giới văn học'], ['báiyún', '白云', 'mây trắng'],
      ['wéichéng', '围城', 'vây thành, thành bị bao vây'], ['tóngxué', '同学', 'bạn học'], ['zúqiú', '足球', 'bóng đá'], ['liúxíng', '流行', 'thịnh hành'],
      ['huánjìngxué', '环境学', 'môi trường học'], ['qúnyīnghuì', '群英会', 'hội tụ anh tài'], ['cǎigòutuán', '采购团', 'đoàn thu mua'], ['quántiānhòu', '全天候', 'mọi thời tiết, suốt ngày đêm'],
      ['guìjīnshǔ', '贵金属', 'kim loại quý'], ['xúnyángjiàn', '巡洋舰', 'tàu tuần dương'], ['húlún-tūnzǎo', '囫囵吞枣', 'nuốt chửng cả quả táo (học mà không hiểu)'], ['Lúgōu xiǎo yuè', '卢沟晓月', 'trăng sớm trên cầu Lư Câu (một cảnh đẹp của Bắc Kinh)'],
    ],
  },
  // 替换练习 trang 147–148
  subs: [
    {
      lines: ['你是{0}还是{1}？'],
      rows: [['喝茶', '喝咖啡'], ['中国人', '日本人'], ['学日语', '学英语'], ['送花儿', '送巧克力'], ['打车', '坐地铁'], ['今天去', '明天去']],
    },
    {
      lines: ['{0}就是{1}。'],
      rows: [['我最喜欢吃的', '饺子'], ['我最喜欢喝的', '咖啡'], ['我最喜欢看的', '中国电影'], ['他', '汉语最好的学生'], ['刘老师', '我们班的老师'], ['那个楼', '我们的宿舍楼']],
      note: '班 (bān): lớp; 我们班 = lớp chúng tôi.',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 147,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __un__ui　__ui__ian　__eng__iang　__ian__ue　__i__iu', '2. w__x__　y__w__　h__q__　ch__j__　y__l__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 147, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 148, sets: ['fill1', 'fill2'] },
    { n: '四', zh: '辨析并选词填空', vi: 'Phân biệt và chọn từ điền vào chỗ trống', page: 148, sets: ['yidian'] },
    {
      n: '五', zh: '用指定的词语完成对话', vi: 'Dùng từ cho sẵn hoàn thành hội thoại', page: 149, sets: ['dialog'],
      note: 'Sách để trống để người học tự viết. Ở đây mỗi câu có một cách hoàn thành gợi ý để chọn câu đúng ngữ pháp; bạn có thể tự đặt câu khác với từ cho sẵn.',
    },
    { n: '六', page: 149, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 干净 · 顺利 · 舒服 · 高兴 · 随便 · 挤 · 饿 · 远',
      type: 'fill',
      items: [
        { q: '他来学校的车上有点儿___。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '挤', vi: 'Trên xe anh ấy đi đến trường hơi đông.', explain: 'Giống bài khóa: 车上有点儿挤.' },
        {
          q: '他们的宿舍很___，看起来挺……的。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '干净', also: ['舒服'], vi: 'Ký túc xá của họ rất sạch sẽ, trông…',
          explain: 'Câu này có hai chỗ trống, dùng hai từ 干净 và 舒服. Đổi thứ tự (很舒服，看起来挺干净的) cũng được.',
        },
        { q: '他们的宿舍很干净，看起来挺___的。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '舒服', vi: 'Ký túc xá của họ rất sạch sẽ, trông khá dễ chịu. (看起来 kàn qǐlai: trông có vẻ)', explain: '“挺 + tính từ + 的” (bài 14).' },
        { q: '我有点儿___，吃什么都可以，你……。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '饿', vi: 'Tôi hơi đói, ăn gì cũng được…', explain: '“有点儿” đứng trước tính từ chỉ điều không như ý: 有点儿饿 (hơi đói).' },
        { q: '我有点儿饿，吃什么都可以，你___。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '随便', vi: 'Tôi hơi đói, ăn gì cũng được, tùy bạn.', explain: '“你随便” = tùy bạn (bạn chọn thế nào cũng được).' },
        { q: '今天我们没有作业，明天也没有听写，同学们都很___。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '高兴', vi: 'Hôm nay chúng tôi không có bài tập, ngày mai cũng không có nghe viết, các bạn học đều rất vui.' },
        { q: '今天回宿舍的路上车很多，不太___。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '顺利', vi: 'Hôm nay trên đường về ký túc xá xe rất nhiều, không thuận lợi lắm.', explain: 'Giống bài khóa: 路上顺利吗？——不太顺利。' },
        { q: '他家不太___，坐地铁十分钟就到。', options: ['干净', '顺利', '舒服', '高兴', '随便', '挤', '饿', '远'], answer: '远', vi: 'Nhà anh ấy không xa lắm, đi tàu điện ngầm mười phút là đến.', explain: '“就” biểu thị thời gian cần dùng rất ngắn (十分钟就到).' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 有点儿 · 一点儿 · 不太 · 最 · 太 · 真',
      type: 'fill',
      items: [
        { q: '今天天气___热，二十二度。', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '不太', vi: 'Hôm nay trời không nóng lắm, 22 độ.', explain: '22 độ là nhiệt độ dễ chịu: “不太热” (không nóng lắm).' },
        { q: '今天天气___热，所以我在房间不出去。', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '有点儿', also: ['真'], vi: 'Hôm nay trời hơi nóng, cho nên tôi ở trong phòng không ra ngoài. (出去 chūqu: đi ra ngoài)', explain: 'Nóng là điều không mong muốn nên dùng “有点儿 + tính từ”. Nói “真热” cũng đúng, nhưng nếu mỗi từ chỉ dùng một lần thì “真” dành cho câu 5.' },
        { q: '北京的夏天是六月、七月和八月，七月___热。', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '最', vi: 'Mùa hè ở Bắc Kinh là tháng 6, tháng 7 và tháng 8, tháng 7 nóng nhất. (月 yuè: tháng)', explain: 'Có phạm vi so sánh (三个月里) nên dùng “最”.' },
        { q: '今天___热了！', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '太', vi: 'Hôm nay nóng quá!', explain: '“太……了” (bài 6): … quá.' },
        { q: '今天___热啊！请给我……水。', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '真', vi: 'Hôm nay nóng thật đấy! …', explain: '“真 + tính từ (+ 啊)” để cảm thán, như bài khóa: 您的家真干净啊！' },
        { q: '今天真热啊！请给我___水。', options: ['有点儿', '一点儿', '不太', '最', '太', '真'], answer: '一点儿', vi: 'Hôm nay nóng thật đấy! Cho tôi một chút nước.', explain: '“一点儿” đứng trước danh từ (水): một chút nước.' },
      ],
    },
    {
      id: 'yidian',
      title: 'Phân biệt “一点儿” và “有点儿”',
      type: 'fill',
      items: [
        { q: '我没吃晚饭，___饿。', options: ['一点儿', '有点儿'], answer: '有点儿', vi: 'Tôi chưa ăn cơm tối, hơi đói.', explain: '“有点儿” đứng trước tính từ (饿), thường chỉ điều không như ý.' },
        { q: '咖啡里请加（jiā, thêm）___糖（táng, đường）。', options: ['一点儿', '有点儿'], answer: '一点儿', vi: 'Xin cho thêm một chút đường vào cà phê.', explain: '“一点儿” đứng trước danh từ (糖): một chút đường.' },
        { q: '我是学生，没有很多钱，只有___钱。', options: ['一点儿', '有点儿'], answer: '一点儿', vi: 'Tôi là sinh viên, không có nhiều tiền, chỉ có một ít tiền.', explain: '“一点儿” + danh từ (钱): một ít tiền.' },
        { q: '听说北京的冬天___冷，我要买毛衣。', options: ['一点儿', '有点儿'], answer: '有点儿', vi: 'Nghe nói mùa đông ở Bắc Kinh hơi lạnh, tôi muốn mua áo len.', explain: '“有点儿” + tính từ (冷): hơi lạnh.' },
        { q: '这件衣服的颜色___深。', options: ['一点儿', '有点儿'], answer: '有点儿', vi: 'Màu của bộ quần áo này hơi đậm.', explain: '“有点儿” + tính từ (深), giống bài 14: 这件蓝的颜色有点儿深。' },
      ],
    },
    {
      id: 'dialog',
      title: 'Dùng từ cho sẵn hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: 'A：你喜欢的颜色______？（是……还是……）\nB：我喜欢蓝色。', options: ['是蓝色还是红色', '是蓝色还是红色吗', '蓝色是还是红色'], answer: 0, say: '你喜欢的颜色是蓝色还是红色？', vi: 'Màu bạn thích là màu xanh lam hay màu đỏ? — Tôi thích màu xanh lam.', explain: 'Câu hỏi lựa chọn “（是）A 还是 B” không thêm “吗” ở cuối.' },
        { q: 'A：购物中心的东西贵不贵？\nB：______。（有点儿）', options: ['那儿的东西有点儿贵', '那儿的东西贵有点儿', '那儿的东西一点儿贵'], answer: 0, say: '那儿的东西有点儿贵。', vi: 'Đồ ở trung tâm thương mại có đắt không? — Đồ ở đó hơi đắt.', explain: '“有点儿” đứng trước tính từ: 有点儿贵.' },
        { q: 'A：张红会说英语吗？\nB：______。（会）', options: ['她会说英语', '她会英语说', '她说会英语'], answer: 0, say: '她会说英语。', vi: 'Trương Hồng có biết nói tiếng Anh không? — Cô ấy biết nói tiếng Anh.', explain: '“会” đứng trước động từ: 会说英语. Trả lời “她不会说英语” cũng được.' },
        { q: 'A：谁是刘老师？\nB：______。（就是）', options: ['他就是刘老师', '他是就刘老师', '就他是刘老师'], answer: 0, say: '他就是刘老师。', vi: 'Ai là thầy Lưu? — Ông ấy chính là thầy Lưu.', explain: '“就是” nhấn mạnh: chính là.' },
        { q: 'A：______。（一点儿）\nB：谢谢，你太客气了。', options: ['一点儿心意，请收下', '有点儿心意，请收下', '心意一点儿，请收下'], answer: 0, say: '一点儿心意，请收下。', vi: 'Một chút lòng thành, xin nhận cho. — Cảm ơn, bạn khách sáo quá.', explain: '“一点儿” đứng trước danh từ: 一点儿心意 (chú thích 1).' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: “还是”, “就是”, “会”',
      type: 'order',
      items: [
        { prompt: 'Các em uống trà hay nước ép trái cây?', tiles: ['你们', '喝', '茶', '还是', '果汁'], answers: ['你们喝茶还是果汁'], end: '？', vi: 'Các em uống trà hay nước ép trái cây?' },
        { prompt: 'Các em thường đi xe buýt hay đi taxi?', tiles: ['你们', '一般', '坐', '公共汽车', '还是', '打车'], answers: ['你们一般坐公共汽车还是打车'], end: '？', vi: 'Các em thường đi xe buýt hay đi taxi?' },
        { prompt: 'Bạn là người Mỹ hay người Canada?', tiles: ['你', '是', '美国人', '还是', '加拿大人'], answers: ['你是美国人还是加拿大人'], end: '？', vi: 'Bạn là người Mỹ hay người Canada?' },
        { prompt: 'Thứ tôi thích ăn nhất chính là sủi cảo.', tiles: ['我', '最', '喜欢', '吃', '的', '就是', '饺子'], answers: ['我最喜欢吃的就是饺子'], end: '。', vi: 'Thứ tôi thích ăn nhất chính là sủi cảo.' },
        { prompt: 'Đây chính là thư viện.', tiles: ['这儿', '就是', '图书馆'], answers: ['这儿就是图书馆'], end: '。', vi: 'Đây chính là thư viện.' },
        { prompt: 'Bạn có biết đi xe đạp không?', tiles: ['你', '会', '骑', '自行车', '吗'], answers: ['你会骑自行车吗'], end: '？', vi: 'Bạn có biết đi xe đạp không?' },
        { prompt: 'Tôi biết gói sủi cảo.', tiles: ['我', '会', '包', '饺子'], answers: ['我会包饺子'], end: '。', vi: 'Tôi biết gói sủi cảo.' },
      ],
    },
    {
      id: 'zuoke',
      title: 'Làm khách: chọn câu đúng, câu phù hợp',
      type: 'mcq',
      items: [
        { q: 'Khách đến nhà, chủ nhà mở cửa và nói:', options: ['请进，请进！', '不用谢！', '没关系！'], answer: 0, say: '请进，请进！', explain: '“请进” (qǐng jìn): mời vào.' },
        { q: 'Bạn tặng quà cho thầy giáo và nói:', options: ['一点儿心意，请收下。', '有点儿心意，请收下。', '没关系，请收下。'], answer: 0, say: '一点儿心意，请收下。', explain: '“一点儿 + danh từ” (一点儿心意); “有点儿” chỉ đứng trước tính từ.' },
        { q: 'Nhận quà, chủ nhà khách sáo nói:', options: ['哎呀！你们太客气了。', '哎呀！你们客气太了。', '哎呀！你们太了客气。'], answer: 0, say: '哎呀！你们太客气了。', explain: '“太 + tính từ + 了”: … quá.' },
        { q: 'A：你们喝什么？茶还是果汁？\nB (khách lịch sự, không chọn): ______', options: ['随便，什么都行。', '随便，什么都不行。', '什么随便都行。'], answer: 0, say: '随便，什么都行。', explain: 'Chú thích 2: câu trả lời khách sáo của khách khi chủ nhà hỏi muốn ăn, uống gì.' },
        { q: 'Câu hỏi lựa chọn nào đúng?', options: ['你喝茶还是喝咖啡？', '你喝茶还是喝咖啡吗？', '你还是喝茶喝咖啡？'], answer: 0, say: '你喝茶还是喝咖啡？', explain: 'Câu hỏi lựa chọn với “还是” không thêm “吗” ở cuối.' },
        { q: 'A：你们会包饺子吗？\nB：______，我们试试吧！', options: ['不太会', '不会太', '太不会'], answer: 0, say: '不太会，我们试试吧！', explain: '“不太 + động từ / tính từ”: không… lắm (bài 11).' },
        { q: 'A：你会说汉语吗？\nB：我______汉语。', options: ['会说一点儿', '一点儿会说', '有点儿会说'], answer: 0, say: '我会说一点儿汉语。', explain: '“会” đứng trước động từ; “一点儿” đứng trước danh từ: 会说一点儿汉语 (biết nói một chút tiếng Trung).' },
        { q: 'A：请问，哪儿是图书馆？\nB：这儿______图书馆。', options: ['就是', '还是', '会是'], answer: 0, say: '这儿就是图书馆。', explain: '“就是” nhấn mạnh: chính là.' },
      ],
    },
  ],
  write: '进您净坐意茶果站远包',
}
