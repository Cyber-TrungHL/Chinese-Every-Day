// Bài 8 · 你的电话号码是多少 · Số điện thoại của bạn là bao nhiêu?
export default {
  n: 8,
  goal: 'Hỏi và nói số điện thoại, số phòng, số tuyến xe buýt; rủ bạn bằng “吧”, hỏi đường bằng “怎么走呢”, hỏi số bằng “几” / “多少”.',
  dialogs: [
    {
      scene: 'Trương Hồng gọi điện rủ Mary cuối tuần đến trường mình chơi.',
      lines: [
        ['张红', '玛丽，周末你有空儿吗？', 'Mǎlì, zhōumò nǐ yǒu kòngr ma?', 'Mary, cuối tuần bạn có rảnh không?'],
        ['玛丽', '有。什么事儿？', 'Yǒu. Shénme shìr?', 'Có, có việc gì thế?'],
        ['张红', '来我们学校玩儿吧！', 'Lái wǒmen xuéxiào wánr ba!', 'Đến trường tôi chơi đi!'],
        ['玛丽', '好啊！不过，去你们学校怎么走呢？', 'Hǎo a! Búguò, qù nǐmen xuéxiào zěnme zǒu ne?', 'Được thôi! Nhưng mà, đến trường bạn đi như thế nào?'],
        ['张红', '21路和106路公共汽车都到。骑自行车也很快，十五分钟就到。', 'Èrshíyī lù hé yāo líng liù lù gōnggòng qìchē dōu dào. Qí zìxíngchē yě hěn kuài, shíwǔ fēnzhōng jiù dào.', 'Xe bus số 21 và 106 đều đến được. Đạp xe đạp cũng rất nhanh, 15 phút là tới.'],
        ['玛丽', '你的宿舍在哪儿？', 'Nǐ de sùshè zài nǎr?', 'Ký túc xá của bạn ở đâu?'],
        ['张红', '在校园的东南边，是东5号楼。', 'Zài xiàoyuán de dōngnánbian, shì dōng wǔ hào lóu.', 'Ở phía đông nam của trường học, là tòa số 5 phía đông.'],
        ['玛丽', '你的房间号是多少？', 'Nǐ de fángjiān hào shì duōshao?', 'Phòng của bạn số bao nhiêu?'],
        ['张红', '502号。我的宿舍是东5号楼502室。', 'Wǔ líng èr hào. Wǒ de sùshè shì dōng wǔ hào lóu wǔ líng èr shì.', 'Số 502. Phòng ký túc xá của tôi là phòng 502, tòa số 5, phía đông.'],
        ['玛丽', '你的手机号码是多少？', 'Nǐ de shǒujī hàomǎ shì duōshao?', 'Số điện thoại di động của bạn là bao nhiêu?'],
        ['张红', '18563861023。你有手机吗？', 'Yāo bā wǔ liù sān bā liù yāo líng èr sān. Nǐ yǒu shǒujī ma?', '18563861023. Bạn có điện thoại di động không?'],
        ['玛丽', '我没有中国的手机，不过我朋友有。', 'Wǒ méiyǒu Zhōngguó de shǒujī, búguò wǒ péngyou yǒu.', 'Tôi không có điện thoại di động Trung Quốc, nhưng bạn của tôi có.'],
        ['张红', '号码是多少？', 'Hàomǎ shì duōshao?', 'Số điện thoại là bao nhiêu?'],
        ['玛丽', '13695670132。', 'Yāo sān liù jiǔ wǔ liù qī líng yāo sān èr.', '13695670132.'],
        ['张红', '好，有事儿打电话。我等你。', 'Hǎo, yǒu shìr dǎ diànhuà. Wǒ děng nǐ.', 'Được, có việc gì thì gọi điện thoại nhé. Tôi đợi bạn.'],
      ],
      questions: [
        { q: '去张红的学校怎么走？', vi: 'Đến trường của Trương Hồng đi như thế nào?', options: ['21路和106路公共汽车都到。', '21路到，106路不到。', '106路到，21路不到。'], answer: 0 },
        { q: '张红的宿舍在哪儿？', vi: 'Ký túc xá của Trương Hồng ở đâu?', options: ['校园的东南边，东5号楼', '校园的西南边，西5号楼', '校园的东北边，东2号楼'], answer: 0 },
        { q: '玛丽有中国的手机吗？', vi: 'Mary có điện thoại di động Trung Quốc không?', options: ['有。', '没有，不过她朋友有。', '没有，她朋友也没有。'], answer: 1 },
      ],
    },
  ],
  vocab: [
    ['周末', 'zhōumò', 'n.', 'chu mạt', 'cuối tuần'],
    ['啊', 'a', 'part.', 'a', 'a, à, hả... (trợ từ tình thái)'],
    ['不过', 'búguò', 'conj.', 'bất quá', 'nhưng, tuy nhiên'],
    ['怎么', 'zěnme', 'pron.', 'chẩm ma', 'như thế nào'],
    ['走', 'zǒu', 'v.', 'tẩu', 'đi, đi bộ'],
    ['路', 'lù', 'n.', 'lộ', 'đường đi'],
    ['和', 'hé', 'conj.', 'hòa', 'và, với, cùng'],
    ['公共汽车', 'gōnggòng qìchē', '', 'công cộng khí xa', 'xe buýt'],
    ['都', 'dōu', 'adv.', 'đô', 'đều'],
    ['到', 'dào', 'v.', 'đáo', 'đến, tới'],
    ['骑', 'qí', 'v.', 'kị', 'cưỡi (ngựa), đi (xe đạp, xe máy)'],
    ['快', 'kuài', 'adj.', 'khoái', 'nhanh'],
    ['分钟', 'fēnzhōng', 'mw.', 'phân chung', 'phút'],
    ['就', 'jiù', 'adv.', 'tựu', 'thì, bèn'],
    ['校园', 'xiàoyuán', 'n.', 'hiệu viên', 'vườn trường'],
    ['东南', 'dōngnán', 'n.', 'đông nam', 'phía đông nam'],
    ['东', 'dōng', 'n.', 'đông', 'phía đông'],
    ['二', 'èr', 'num.', 'nhị', 'số 2'],
    ['号', 'hào', 'n.', 'hiệu', 'số'],
    ['房间', 'fángjiān', 'n.', 'phòng gian', 'phòng, căn phòng'],
    ['多少', 'duōshao', 'pron.', 'đa thiểu', 'bao nhiêu'],
    ['室', 'shì', 'n.', 'thất', 'phòng, buồng'],
    ['手机', 'shǒujī', 'n.', 'thủ cơ', 'điện thoại di động'],
    ['号码', 'hàomǎ', 'n.', 'hiệu mã', 'số, mã số'],
    ['打', 'dǎ', 'v.', 'đả', 'gọi (điện thoại)'],
    ['电话', 'diànhuà', 'n.', 'điện thoại', 'điện thoại'],
    ['等', 'děng', 'v.', 'đẳng', 'đợi'],
  ],
  // Sách không in bảng 专有名词 ở bài này.
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 83–84). tip = ghi chú thêm, không có trong sách.
  notes: [
    {
      zh: '十五分钟就到',
      // Sách không in tiêu đề tiếng Việt cho chú thích; dùng câu dịch ở phần 课文译文 (trang 241).
      title: '15 phút là tới',
      body: '“就” biểu thị khoảng thời gian cần dùng rất ngắn.',
      ex: [
        ['去图书馆五分钟就到。', 'Qù túshūguǎn wǔ fēnzhōng jiù dào.', 'Đến thư viện năm phút là tới.'],
        ['电影一会儿就开始。', 'Diànyǐng yíhuìr jiù kāishǐ.', 'Phim một lát nữa là bắt đầu.'],
      ],
    },
  ],
  grammar: [
    {
      zh: '吧（2）',
      title: 'Trợ từ “吧” (2)',
      key: [['来我们学校玩儿吧！', 'Lái wǒmen xuéxiào wánr ba!', 'Đến trường tôi chơi đi!']],
      note: '“吧” đặt ở cuối câu để diễn đạt ngữ khí cầu khiến.',
      ex: [
        ['来我家玩儿吧！', 'Lái wǒ jiā wánr ba!', 'Đến nhà tôi chơi đi!'],
        ['我们去图书馆吧！', 'Wǒmen qù túshūguǎn ba!', 'Chúng ta đi thư viện đi!'],
        ['我们骑自行车去吧！', 'Wǒmen qí zìxíngchē qù ba!', 'Chúng ta đi xe đạp đi!'],
      ],
    },
    {
      zh: '呢（2）',
      title: 'Trợ từ “呢” (2)',
      key: [['去你们学校怎么走呢？', 'Qù nǐmen xuéxiào zěnme zǒu ne?', 'Đến trường bạn đi như thế nào?']],
      note: '“呢” có thể đặt ở cuối câu nghi vấn đặc biệt để tăng ngữ khí nghi vấn.',
      ex: [
        ['去图书馆怎么走呢？', 'Qù túshūguǎn zěnme zǒu ne?', 'Đến thư viện đi như thế nào nhỉ?'],
        ['这是谁的书呢？', 'Zhè shì shéi de shū ne?', 'Đây là sách của ai nhỉ?'],
        ['玛丽在哪儿呢？', 'Mǎlì zài nǎr ne?', 'Mary ở đâu nhỉ?'],
      ],
    },
    {
      zh: '号码表达法',
      title: 'Cách biểu đạt số',
      key: [['我的宿舍是东5号楼502室。', 'Wǒ de sùshè shì dōng wǔ hào lóu wǔ líng èr shì.', 'Phòng ký túc xá của tôi là phòng 502, tòa số 5, phía đông.']],
      note: 'Trong tiếng Trung, số được đọc giống như viết, riêng số “1” đọc là “yāo”.',
      // Sách in cách đọc trong ngoặc ngay sau con số; giữ nguyên trong câu chữ Hán.
      ex: [
        ['我的房间号是201（èr líng yāo）。', 'Wǒ de fángjiān hào shì èr líng yāo.', 'Số phòng của tôi là 201.'],
        ['他的电话号码是31653415（sān yāo liù wǔ sān sì yāo wǔ）。', 'Tā de diànhuà hàomǎ shì sān yāo liù wǔ sān sì yāo wǔ.', 'Số điện thoại của anh ấy là 31653415.'],
        ['108（yāo líng bā）路公共汽车到北京大学。', 'Yāo líng bā lù gōnggòng qìchē dào Běijīng Dàxué.', 'Xe buýt tuyến 108 đến Đại học Bắc Kinh.'],
      ],
      tip: 'Theo phiên âm của bài khóa: số tuyến xe có hai chữ số đọc như số đếm (21路 èrshíyī lù), còn dãy số dài như 106路, 502号 hay số điện thoại thì đọc từng chữ số (yāo líng liù lù, wǔ líng èr hào). Số 0 đọc là “líng”.',
    },
    {
      zh: '“几”和“多少”（1）',
      title: '“几” và “多少” (1)',
      key: [['你的房间号是多少？', 'Nǐ de fángjiān hào shì duōshao?', 'Phòng của bạn số bao nhiêu?']],
      note: '“几” và “多少” đều có thể dùng để hỏi số.',
      ex: [
        ['你的宿舍是几号楼？', 'Nǐ de sùshè shì jǐ hào lóu?', 'Ký túc xá của bạn là tòa số mấy?'],
        ['大卫的电话号码是多少？', 'Dàwèi de diànhuà hàomǎ shì duōshao?', 'Số điện thoại của Đại Vệ là bao nhiêu?'],
        ['张红的房间号是多少？', 'Zhāng Hóng de fángjiān hào shì duōshao?', 'Phòng của Trương Hồng số bao nhiêu?'],
      ],
      tip: '“几” thường dùng khi con số nhỏ (thường dưới 10) và phải có lượng từ hoặc danh từ đi sau (几号楼, 几点); “多少” dùng cho số bất kỳ và có thể đứng một mình (是多少？), nên số điện thoại, số phòng thường hỏi bằng “多少”.',
    },
  ],
  sounds: {
    // Bảng trong sách: vận mẫu (hàng trên) và cách viết khi đứng đầu âm tiết, không có thanh mẫu (hàng dưới)
    table: { cols: ['ia', 'ie', 'iong', 'uai', 'uei'], rows: ['viết là'], cells: [['ya', 'ye', 'yong', 'wai', 'wei']] },
    words: [
      ['yǒuhǎo', '友好', 'thân thiện, hữu hảo'], ['yǔnxǔ', '允许', 'cho phép'], ['yǐngxiǎng', '影响', 'ảnh hưởng'], ['jiǎngjiě', '讲解', 'giảng giải'],
      ['gǎnrǎn', '感染', 'lây nhiễm; truyền cảm'], ['biǎoyǎn', '表演', 'biểu diễn'], ['zhǐyǒu', '只有', 'chỉ có'], ['zhǎnlǎn', '展览', 'triển lãm'],
      ['suǒyǐ', '所以', 'cho nên, vì vậy'], ['yǔfǎ', '语法', 'ngữ pháp'],
    ],
  },
  subs: [
    {
      lines: ['A：{0}在哪儿？', 'B：在校园的{1}。'],
      rows: [['你的宿舍', '西南边'], ['图书馆', '北边'], ['教学楼', '西北边'], ['电影院', '东南边']],
      note: 'Sách in hai cột thay thế riêng kèm sơ đồ khuôn viên (mũi tên 北 chỉ lên trên): 教学楼 góc tây bắc, 图书馆 phía bắc, 宿舍 góc tây nam, 电影院 (diànyǐngyuàn, rạp chiếu phim) góc đông nam. Các cặp hỏi – đáp ở đây ghép theo sơ đồ.',
    },
    {
      lines: ['A：你的{0}是多少？', 'B：{1}。'],
      rows: [['电话号码', '82171901'], ['手机号码', '13691284712'], ['房间号', '1203'], ['学生证（zhèng, ID）号码', '20031208']],
      note: 'Tranh trong sách: danh thiếp của 李军 (电话 82171901, 手机号码 13691284712), cửa phòng số 1203 và thẻ sinh viên 学生证 (xuéshēngzhèng) số 20031208. Đọc từng chữ số, số “1” đọc là “yāo”.',
    },
    {
      lines: ['A：{0}你有空儿吗？', 'B：有。', 'A：我们去{1}吧。', 'B：好。'],
      rows: [['周末', '看（kàn, xem）电影'], ['下午', '图书馆'], ['明天', '北京大学玩儿'], ['明天晚上', '玛丽的房间']],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 84,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __a__e　__ing__uan　__ai__en　__ei__eng　__u__e', '2. j__y__　x__w__　y__y__　j__j__　w__j__'] },
      ],
    },
    {
      n: '二', zh: '读出下面的号码', vi: 'Đọc các số sau', page: 85, kind: 'speak',
      note: 'Sách in 4 tranh: ① cửa phòng số 1201; ② hộ chiếu ghi 姓名：黄大龙 (Huáng Dàlóng), 护照号 (hùzhào hào, số hộ chiếu)：4519618; ③ danh thiếp 货运公司 (huòyùn gōngsī, công ty vận tải) · 李先生 (ông Lý), 电话：82171901, 手机：13691284712; ④ biển trạm xe buýt tuyến 801路.',
      tip: 'Đọc to từng con số trong tranh: số phòng, số hộ chiếu, số điện thoại, số tuyến xe đọc từng chữ số, số “1” đọc là “yāo”, số 0 đọc là “líng”. Sau đó mở câu gợi ý để so.',
      prompts: [
        ['1201', '', 'Tranh 1: số phòng ghi trên cửa'],
        ['护照号：4519618', 'Hùzhào hào: …', 'Tranh 2: số hộ chiếu của 黄大龙'],
        ['电话：82171901', 'Diànhuà: …', 'Tranh 3: số điện thoại trên danh thiếp của 李先生'],
        ['手机：13691284712', 'Shǒujī: …', 'Tranh 3: số điện thoại di động trên cùng danh thiếp'],
        ['801路', '… lù', 'Tranh 4: số tuyến xe buýt trên biển trạm'],
      ],
      model: [
        ['房间号是1201。', 'Fángjiān hào shì yāo èr líng yāo.', 'Số phòng là 1201.'],
        ['黄大龙的护照号是4519618。', 'Huáng Dàlóng de hùzhào hào shì sì wǔ yāo jiǔ liù yāo bā.', 'Số hộ chiếu của Hoàng Đại Long là 4519618.'],
        ['李先生的电话是82171901。', 'Lǐ xiānsheng de diànhuà shì bā èr yāo qī yāo jiǔ líng yāo.', 'Số điện thoại của ông Lý là 82171901.'],
        ['李先生的手机号码是13691284712。', 'Lǐ xiānsheng de shǒujī hàomǎ shì yāo sān liù jiǔ yāo èr bā sì qī yāo èr.', 'Số di động của ông Lý là 13691284712.'],
        ['801路公共汽车。', 'Bā líng yāo lù gōnggòng qìchē.', 'Xe buýt tuyến 801.'],
      ],
    },
    { n: '三', zh: '替换练习', vi: 'Luyện tập thay thế', page: 85, kind: 'subs' },
    { n: '四', zh: '仿照例句改写句子', vi: 'Viết lại câu theo mẫu', page: 86, sets: ['rewrite'], example: '例：21路到北京大学，106路也到北京大学。→ 21路和106路都到北京大学。' },
    { n: '五', zh: '用“几”或“多少”提问', vi: 'Dùng “几” và “多少” đặt câu hỏi', page: 86, sets: ['ask'] },
    { n: '六', page: 86, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'rewrite',
      title: 'Viết lại câu theo mẫu: A……，B也…… → A和B都……',
      type: 'order',
      items: [
        { prompt: '大卫是留学生，玛丽也是留学生。', tiles: ['大卫', '和', '玛丽', '都', '是', '留学生'], answers: ['大卫和玛丽都是留学生', '玛丽和大卫都是留学生'], end: '。', vi: 'Đại Vệ và Mary đều là du học sinh.' },
        { prompt: '我的同屋有自行车，我也有自行车。', tiles: ['我的', '同屋', '和', '我', '都', '有', '自行车'], answers: ['我的同屋和我都有自行车', '我和我的同屋都有自行车'], end: '。', vi: 'Bạn cùng phòng của tôi và tôi đều có xe đạp.' },
        { prompt: '李军去图书馆，张红也去图书馆。', tiles: ['李军', '和', '张红', '都', '去', '图书馆'], answers: ['李军和张红都去图书馆', '张红和李军都去图书馆'], end: '。', vi: 'Lý Quân và Trương Hồng đều đi thư viện.' },
        { prompt: '中村明天没有时间，玛丽也没有时间。', tiles: ['中村', '和', '玛丽', '明天', '都', '没有', '时间'], answers: ['中村和玛丽明天都没有时间', '明天中村和玛丽都没有时间'], end: '。', vi: 'Ngày mai Nakamura và Mary đều không có thời gian.' },
      ],
    },
    {
      id: 'ask',
      title: 'Dùng “几” hoặc “多少” đặt câu hỏi cho phần gạch chân',
      type: 'mcq',
      items: [
        { q: '我的电话号码是【62578493】。', options: ['你的电话号码是多少？', '你的电话号码是几？', '你的电话号码是多少吗？'], answer: 0, say: '你的电话号码是多少？', vi: 'Số điện thoại của bạn là bao nhiêu?', explain: 'Số điện thoại là dãy số dài nên hỏi bằng 多少; câu đã có từ nghi vấn thì không thêm 吗.' },
        { q: '大卫的房间是【1106】。', options: ['大卫的房间是多少？', '大卫的房间是几？', '大卫的房间是几号楼？'], answer: 0, say: '大卫的房间是多少？', vi: 'Phòng của Đại Vệ số bao nhiêu?', explain: 'Cũng có thể nói: 大卫的房间是多少号？ · 几号楼 là hỏi số tòa nhà, không phải số phòng.' },
        { q: '我的房间在【6】号楼。', options: ['你的房间在几号楼？', '你的房间在几楼号？', '你的房间是几号楼吗？'], answer: 0, say: '你的房间在几号楼？', vi: 'Phòng của bạn ở tòa số mấy?', explain: 'Số nhỏ (6) đi với lượng từ / danh từ: 几 + 号楼.' },
        { q: '【108】路公共汽车到北京大学。', options: ['多少路公共汽车到北京大学？', '多少公共汽车到北京大学？', '108路公共汽车到北京大学吗？'], answer: 0, say: '多少路公共汽车到北京大学？', vi: 'Xe buýt tuyến số bao nhiêu đến Đại học Bắc Kinh?', explain: 'Hỏi số tuyến xe phải giữ 路: 多少路 (khẩu ngữ cũng hay nói 几路). “多少公共汽车” là hỏi bao nhiêu chiếc xe.' },
        { q: '我们早上【8：00】上课。', options: ['你们早上几点上课？', '你们早上多少上课？', '你们早上几上课？'], answer: 0, say: '你们早上几点上课？', vi: 'Buổi sáng các bạn mấy giờ vào học?', explain: 'Hỏi giờ dùng 几点.' },
        { q: '大卫是我的【第一个】美国朋友。', options: ['大卫是你的第几个美国朋友？', '大卫是你的几个美国朋友？', '大卫是你的第几美国朋友？'], answer: 0, say: '大卫是你的第几个美国朋友？', vi: 'Đại Vệ là người bạn Mỹ thứ mấy của bạn?', explain: 'Hỏi số thứ tự: 第 + 几 + lượng từ (第几个).' },
      ],
    },
    // Bài tập mở rộng (không có trong sách)
    {
      id: 'particle',
      title: 'Chọn trợ từ cuối câu: 吧 · 呢 · 吗',
      type: 'fill',
      items: [
        { q: '周末来我家玩儿___！', options: ['吧', '呢', '吗'], answer: '吧', vi: 'Cuối tuần đến nhà tôi chơi đi!', explain: '“吧” cuối câu: ngữ khí đề nghị, rủ rê.' },
        { q: '去北京大学怎么走___？', options: ['吧', '呢', '吗'], answer: '呢', vi: 'Đến Đại học Bắc Kinh đi như thế nào nhỉ?', explain: 'Câu đã có từ nghi vấn 怎么 nên thêm “呢”, không thêm “吗”.' },
        { q: '你有手机___？', options: ['吧', '呢', '吗'], answer: '吗', vi: 'Bạn có điện thoại di động không?', explain: 'Câu hỏi có / không dùng “吗”.' },
        { q: '我们骑自行车去___！', options: ['吧', '呢', '吗'], answer: '吧', vi: 'Chúng ta đi xe đạp đi!' },
        { q: '你的宿舍在哪儿___？', options: ['吧', '呢', '吗'], answer: '呢', vi: 'Ký túc xá của bạn ở đâu nhỉ?', explain: 'Câu đã có từ nghi vấn 哪儿 nên thêm “呢”.' },
        { q: '周末你有空儿___？', options: ['吧', '呢', '吗'], answer: '吗', vi: 'Cuối tuần bạn có rảnh không?' },
        { q: '那是谁的手机___？', options: ['吧', '呢', '吗'], answer: '呢', vi: 'Kia là điện thoại di động của ai nhỉ?' },
      ],
    },
    {
      id: 'haoma',
      title: 'Chọn cách đọc đúng của số (号码表达法)',
      type: 'mcq',
      items: [
        { q: 'Số phòng 201 đọc là:', options: ['èr líng yāo', 'èrbǎi líng yī', 'èr líng yī'], answer: 0, explain: 'Số dùng làm mã số đọc từng chữ số; số “1” đọc là “yāo”.' },
        { q: 'Số phòng 502 trong bài khóa đọc là:', options: ['wǔ líng èr', 'wǔbǎi líng èr', 'wǔ líng liǎng'], answer: 0 },
        { q: 'Số phòng 1106 (Đại Vệ) đọc là:', options: ['yāo yāo líng liù', 'yī yī líng liù', 'yìqiān yìbǎi líng liù'], answer: 0 },
        { q: 'Tuyến xe buýt 108 đọc là:', options: ['yāo líng bā', 'yìbǎi líng bā', 'yī líng bā'], answer: 0 },
        { q: 'Số điện thoại 31653415 đọc là:', options: ['sān yāo liù wǔ sān sì yāo wǔ', 'sān yī liù wǔ sān sì yī wǔ', 'sān yāo liù wǔ sānshísì yāo wǔ'], answer: 0 },
        { q: 'Số di động của Trương Hồng 18563861023 đọc là:', options: ['yāo bā wǔ liù sān bā liù yāo líng èr sān', 'yī bā wǔ liù sān bā liù yī líng èr sān', 'yāo bā wǔ liù sān bā liù yāo èr sān'], answer: 0, explain: 'Số 0 cũng phải đọc: líng.' },
      ],
    },
  ],
  write: '去号多少走手机电话等',
}
