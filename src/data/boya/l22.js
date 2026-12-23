// Bài 22 · 他感冒了 · Anh ấy bị cảm rồi

// 选词填空 trang 183: hai khung từ
const BANK1 = ['足球', '下雨', '休息', '前天', '回来']
const BANK2 = ['感冒', '能', '医生', '最好', '药', '请假条']

export default {
  n: 22,
  goal: 'Báo ốm, xin nghỉ học: kể triệu chứng (đau đầu, sốt, ho), kể chuyện đi khám bệnh và viết một tờ đơn xin nghỉ (请假条); dùng “能” để nói có thể / không thể làm gì, “不……了” để nói tình hình đã thay đổi (không… nữa), “最好” để khuyên; nói và viết ngày tháng theo thứ tự năm – tháng – ngày.',
  // Bài khóa trang 178–179; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 247–248).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước. Sách in “Bác sỹ”, giữ như sách.
  // Sách in đơn xin nghỉ (请假条) ngay sau hội thoại, không có tên người nói; ở đây tách thành đoạn 2, vai đọc là 大卫 (người viết đơn).
  // Phần thân đơn sách in thành một đoạn; ở đây tách theo câu cho dễ nghe. Phiên âm sách dùng dấu “、” giữa “tóu téng、fā shāo、késou”; ở đây dùng dấu phẩy như các bài trước.
  dialogs: [
    {
      scene: 'Mary báo với thầy Lưu rằng Đại Vệ bị cảm, hôm nay lại không đến lớp được, kể chuyện bạn ấy đi khám bệnh và nộp đơn xin nghỉ giúp bạn.',
      lines: [
        ['玛丽', '老师，大卫今天又不能来上课了。', 'Lǎoshī, Dàwèi jīntiān yòu bù néng lái shàng kè le.', 'Thưa thầy, hôm nay Đại Vệ lại không thể đi học được.'],
        ['刘老师', '是吗？他病了吗？', 'Shì ma? Tā bìng le ma?', 'Thế à, bạn ấy ốm rồi à?'],
        ['玛丽', '对，他感冒了。头疼，发烧，还有点儿咳嗽。', 'Duì, tā gǎnmào le. Tóu téng, fā shāo, hái yǒudiǎnr késou.', 'Vâng, bạn ấy bị cảm rồi. Đau đầu, sốt, còn hơi ho.'],
        ['刘老师', '怎么感冒了？', 'Zěnme gǎnmào le?', 'Sao lại bị cảm rồi?'],
        ['玛丽', '前天他去看了一场足球比赛，回来的时候下雨了，他没带伞，所以感冒了。', 'Qiántiān tā qù kàn le yì chǎng zúqiú bǐsài, huílai de shíhou xià yǔ le, tā méi dài sǎn, suǒyǐ gǎnmào le.', 'Hai hôm trước bạn ấy đi xem một trận bóng đá, khi về trời mưa, bạn ấy không mang ô, cho nên bị cảm ạ.'],
        ['刘老师', '去医院看病了吗？', 'Qù yīyuàn kàn bìng le ma?', 'Đi bệnh viện khám chưa?'],
        ['玛丽', '去了。医生说是感冒，给他开了一点儿药，又打了一针。医生还说最好休息一天。这是他的请假条。', 'Qù le. Yīshēng shuō shì gǎnmào, gěi tā kāi le yìdiǎnr yào, yòu dǎ le yì zhēn. Yīshēng hái shuō zuìhǎo xiūxi yì tiān. Zhè shì tā de qǐngjiàtiáo.', 'Đi rồi ạ. Bác sỹ nói là bị cảm. Đã kê đơn thuốc cho bạn ấy, còn tiêm một mũi. Bác sỹ còn nói, tốt nhất nghỉ ngơi một ngày. Đây là đơn xin nghỉ của bạn ấy.'],
        ['刘老师', '好的，我知道了。谢谢！', 'Hǎo de, wǒ zhīdao le. Xièxie!', 'Được rồi, tôi biết rồi. Cảm ơn em!'],
      ],
      questions: [
        { q: '大卫今天为什么不能来上课？', vi: 'Vì sao hôm nay Đại Vệ không thể đến lớp?', options: ['他感冒了', '他去看足球比赛了', '他去医院工作了'], answer: 0 },
        { q: 'Vì sao Đại Vệ bị cảm?', options: ['Hôm kia đi xem bóng đá, lúc về trời mưa mà không mang ô.', 'Hôm qua đi bơi, về nhà rất muộn.', 'Mấy hôm nay ngủ muộn, không nghỉ ngơi.'], answer: 0, explain: 'Mary kể: 前天他去看了一场足球比赛，回来的时候下雨了，他没带伞，所以感冒了。' },
        { q: '医生说什么？', vi: 'Bác sĩ nói gì?', options: ['最好休息一天', '最好休息三天', '不用休息，能去上课'], answer: 0, explain: 'Mary nói: 医生还说最好休息一天。Bác sĩ còn kê thuốc và tiêm cho Đại Vệ một mũi.' },
      ],
    },
    {
      scene: 'Tờ đơn xin nghỉ (请假条) Đại Vệ viết gửi thầy giáo, Mary mang đến nộp.',
      lines: [
        ['大卫', '请假条', 'Qǐngjiàtiáo', 'Đơn xin nghỉ'],
        ['大卫', '老师：', 'Lǎoshī:', 'Thưa thầy:'],
        ['大卫', '您好！', 'Nín hǎo!', 'Em chào thầy!'],
        ['大卫', '真对不起，今天我感冒了，头疼、发烧、咳嗽，身体很不舒服，不能去上课了。', 'Zhēn duìbuqǐ, jīntiān wǒ gǎnmào le, tóu téng, fā shāo, késou, shēntǐ hěn bù shūfu, bù néng qù shàng kè le.', 'Thật xin lỗi thầy, hôm nay em bị cảm rồi, đau đầu, sốt, ho, sức khỏe không tốt lắm, không thể đi học được.'],
        ['大卫', '请一天假，希望您批准。', 'Qǐng yì tiān jià, xīwàng nín pīzhǔn.', 'Em xin nghỉ một hôm, mong thầy phê duyệt.'],
        ['大卫', '大卫', 'Dàwèi', 'Đại Vệ'],
        ['大卫', '2023年4月18日', 'Èr líng èr sān nián sì yuè shíbā rì', 'Ngày 18 tháng 4 năm 2023'],
      ],
      questions: [
        { q: '大卫为什么请假？', vi: 'Vì sao Đại Vệ xin nghỉ?', options: ['他感冒了，身体很不舒服。', '他要去看足球比赛。', '他要回国。'], answer: 0 },
        { q: '大卫请几天假？', vi: 'Đại Vệ xin nghỉ mấy ngày?', options: ['一天', '两天', '三天'], answer: 0, explain: 'Trong đơn: 请一天假 — “请假” (xin nghỉ) là động từ ly hợp, số ngày nghỉ có thể đặt vào giữa: 请 + 一天 + 假.' },
        { q: 'Đơn xin nghỉ ghi ngày nào?', options: ['2023年4月18日', '2023年8月4日', '2022年4月18日'], answer: 0, explain: 'Tiếng Trung viết ngày tháng theo thứ tự năm + tháng + ngày: 2023年4月18日 = ngày 18 tháng 4 năm 2023.' },
      ],
    },
  ],
  // Từ mới trang 179–180 (24 từ; bài này không có 专有名词 và không có 注释).
  // 头疼, 发烧, 回来, 看病, 打针, 请假 sách không ghi từ loại. 头疼: bảng từ in “tóuténg”, bài khóa in “tóu téng”; giữ đúng từng chỗ.
  // 打针: cột Hán Việt của sách in “đả kim” (âm Hán Việt của 针 là “châm”); giữ như sách.
  vocab: [
    ['能', 'néng', 'aux.', 'năng', 'có thể'],
    ['病', 'bìng', 'v.', 'bệnh', 'bệnh, ốm'],
    ['感冒', 'gǎnmào', 'v.', 'cảm mạo', 'cảm, cảm cúm'],
    ['头疼', 'tóuténg', '', 'đầu đông', 'đau đầu'],
    ['发烧', 'fā shāo', '', 'phát thiêu', 'sốt'],
    ['咳嗽', 'késou', 'v.', 'khái thấu', 'ho'],
    ['前天', 'qiántiān', 'n.', 'tiền thiên', 'hai ngày trước'],
    ['场', 'chǎng', 'mw.', 'trường', 'trận (lượng từ)'],
    ['足球', 'zúqiú', 'n.', 'túc cầu', 'bóng đá'],
    ['比赛', 'bǐsài', 'n.', 'tỉ trại', 'cuộc thi'],
    ['回来', 'huílai', '', 'hồi lai', 'trở về'],
    ['带', 'dài', 'v.', 'đới', 'mang, đem'],
    ['伞', 'sǎn', 'n.', 'tản', 'cái ô'],
    ['看病', 'kàn bìng', '', 'khán bệnh', 'khám bệnh'],
    ['开', 'kāi', 'v.', 'khai', 'kê đơn'],
    ['打针', 'dǎ zhēn', '', 'đả kim', 'tiêm'],
    ['最好', 'zuìhǎo', 'adv.', 'tối hảo', 'tốt nhất'],
    ['休息', 'xiūxi', 'v.', 'hưu tức', 'nghỉ ngơi'],
    ['请假条', 'qǐngjiàtiáo', 'n.', 'thỉnh giả điều', 'đơn xin nghỉ'],
    ['请假', 'qǐng jià', '', 'thỉnh giả', 'xin nghỉ'],
    ['希望', 'xīwàng', 'v.', 'hy vọng', 'hy vọng, mong'],
    ['批准', 'pīzhǔn', 'v.', 'phê chuẩn', 'phê duyệt'],
    ['月', 'yuè', 'n.', 'nguyệt', 'tháng'],
    ['日', 'rì', 'n.', 'nhật', 'ngày'],
  ],
  names: [],
  notes: [],
  // Điểm ngữ pháp theo đúng sách (trang 180–181). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  grammar: [
    {
      zh: '能',
      title: 'Có thể',
      key: [['大卫今天又不能来上课了。', 'Dàwèi jīntiān yòu bù néng lái shàng kè le.', 'Hôm nay Đại Vệ lại không thể đi học được.']],
      note: 'Biểu thị có năng lực hoặc khả năng làm việc gì.',
      ex: [
        ['我学汉语了，所以我能唱中文歌。', 'Wǒ xué Hànyǔ le, suǒyǐ wǒ néng chàng Zhōngwén gē.', 'Tôi học tiếng Trung rồi, nên tôi có thể hát bài hát tiếng Trung. (唱 chàng: hát; 歌 gē: bài hát)'],
        ['你有时间吗？能和我一起去吗？', 'Nǐ yǒu shíjiān ma? Néng hé wǒ yìqǐ qù ma?', 'Bạn có thời gian không? Có thể đi cùng tôi không?'],
        ['他感冒了，不能来上课了。', 'Tā gǎnmào le, bù néng lái shàng kè le.', 'Anh ấy bị cảm rồi, không thể đến lớp được.'],
      ],
      tip: '“能” là trợ động từ, đứng trước động từ; phủ định là “不能” (không thể, không được), hỏi “能……吗？” (có thể… không?) — hay dùng để rủ, nhờ: 能和我一起去吗？ Phân biệt với “会” (bài 17): “会” là biết làm nhờ học mà có (我会说汉语, 我不会包饺子); “能” là có khả năng hoặc có điều kiện để làm (có thời gian, sức khỏe cho phép…): 我会游泳，不过今天感冒了，不能去游泳。',
    },
    {
      zh: '了（3）：不 + VP + 了',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      // Câu trích của sách là “大卫今天不能来上课了。” (trong bài khóa có thêm “又”); giữ đúng như sách in ở mục này.
      title: '“了” (3): 不 + cụm động từ + 了',
      key: [['大卫今天不能来上课了。', 'Dàwèi jīntiān bù néng lái shàng kè le.', 'Hôm nay Đại Vệ không thể đi học được.']],
      pattern: '不 + VP + 了',
      note: '“不 + VP + 了” biểu thị tình huống xuất hiện sự thay đổi.',
      ex: [
        ['他不咳嗽了。', 'Tā bù késou le.', 'Anh ấy hết ho rồi.'],
        ['今天有点儿累，我不打算做饭了，吃面包吧。', 'Jīntiān yǒudiǎnr lèi, wǒ bù dǎsuàn zuò fàn le, chī miànbāo ba.', 'Hôm nay hơi mệt, tôi không định nấu cơm nữa, ăn bánh mì thôi. (做饭 zuò fàn: nấu cơm)'],
        ['玛丽不想请假，她头不疼了。', 'Mǎlì bù xiǎng qǐng jià, tā tóu bù téng le.', 'Mary không muốn xin nghỉ, cô ấy hết đau đầu rồi.'],
      ],
      tip: '“不……了” thường dịch là “không… nữa”, “hết… rồi”: trước đây có (hoặc định làm), bây giờ thì không. So sánh: 他不咳嗽 (anh ấy không ho — chỉ nói trạng thái) với 他不咳嗽了 (anh ấy hết ho rồi — trước ho, giờ không ho nữa). Câu bài khóa 大卫今天又不能来上课了: bình thường Đại Vệ đến lớp, hôm nay thì không đến được. Đừng nhầm với “没 + V” (bài 19): “没” phủ định việc đã xảy ra (他没带伞 — anh ấy đã không mang ô), và khi phủ định bằng “没” thì bỏ “了” ở cuối câu.',
    },
    {
      zh: '最好',
      title: 'Tốt nhất',
      key: [['医生还说最好休息一天。', 'Yīshēng hái shuō zuìhǎo xiūxi yì tiān.', 'Bác sỹ còn nói, tốt nhất nghỉ ngơi một ngày.']],
      note: 'Đặt trước động từ, biểu thị kiến nghị, đề xuất.',
      ex: [
        ['你感冒了，最好休息三天。', 'Nǐ gǎnmào le, zuìhǎo xiūxi sān tiān.', 'Bạn bị cảm rồi, tốt nhất nên nghỉ ngơi ba ngày.'],
        ['明天有考试，你最好准备准备。', 'Míngtiān yǒu kǎoshì, nǐ zuìhǎo zhǔnbèi zhǔnbèi.', 'Ngày mai có bài thi, tốt nhất bạn nên chuẩn bị một chút.'],
        ['八点上课，你最好七点就起床。', 'Bā diǎn shàng kè, nǐ zuìhǎo qī diǎn jiù qǐ chuáng.', '8 giờ vào học, tốt nhất bạn nên dậy từ lúc 7 giờ.'],
      ],
      tip: '“最好” là phó từ, thường đứng sau chủ ngữ, ngay trước phần động từ (你最好…), tiếng Việt dịch là “tốt nhất là…, tốt nhất nên…”. Khuyên không nên làm gì thì dùng “最好别 + V” (别: đừng, bài 20): 你感冒了，最好别去游泳。',
    },
    {
      zh: '日期表达法',
      title: 'Cách biểu đạt ngày tháng',
      key: [['2023年4月18日', 'Èr líng èr sān nián sì yuè shíbā rì', 'Ngày 18 tháng 4 năm 2023']],
      parts: [
        {
          zh: '汉语的日期表达顺序为：年 + 月 + 日。',
          vi: 'Thứ tự biểu đạt ngày tháng trong tiếng Trung là: năm + tháng + ngày.',
          ex: [
            ['1919年5月4日', 'yī jiǔ yī jiǔ nián wǔ yuè sì rì', 'ngày 4 tháng 5 năm 1919 (ngày nổ ra Phong trào Ngũ Tứ)'],
            ['2008年8月8日', 'èr líng líng bā nián bā yuè bā rì', 'ngày 8 tháng 8 năm 2008 (ngày khai mạc Thế vận hội Bắc Kinh)'],
            ['2022年12月24日', 'èr líng èr èr nián shí’èr yuè èrshísì rì', 'ngày 24 tháng 12 năm 2022'],
          ],
        },
        {
          zh: '在口语里，常用“号”，不用“日”。',
          vi: 'Trong khẩu ngữ, thường dùng “号”, không dùng “日”.',
          ex: [
            ['9月10号', 'jiǔ yuè shí hào', 'ngày 10 tháng 9'],
            ['10月1号', 'shí yuè yī hào', 'ngày 1 tháng 10'],
            ['12月31号', 'shí’èr yuè sānshíyī hào', 'ngày 31 tháng 12'],
          ],
        },
      ],
      tip: 'Năm đọc lần lượt từng chữ số rồi thêm “年”: 2023年 = èr líng èr sān nián (số 0 đọc “líng”; số 1 trong năm đọc “yī”, không đọc “yāo” như trong số phòng, số điện thoại). Tháng: số + 月 (一月 … 十二月); ngày: số + 日 (văn viết) hoặc 号 (khẩu ngữ). Thứ tự đi từ lớn đến nhỏ, ngược với tiếng Việt; có thứ thì đặt sau cùng: 2023年4月18日星期二. Hỏi ngày: 今天几月几号？ — 今天4月18号。',
    },
  ],
  // Bài này không có phần 朗读 (语音练习 chỉ có 绕口令), nên không có `sounds`.
  // 替换练习 trang 182
  subs: [
    {
      lines: ['{0}，不能{1}了。'],
      rows: [['我有点儿不舒服', '去上课'], ['下雪了', '出去玩儿'], ['早上八点有课', '睡懒觉'], ['我没有钱', '买东西'], ['他感冒了', '去游泳']],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 182,
      parts: [
        // 绕口令 trang 182: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
        {
          zh: '绕口令', vi: 'Bài vè', kind: 'read',
          sentences: [
            ['猎人容老六，', 'Lièrén Róng Lǎoliù,', 'Bác thợ săn Dung Lão Lục,'],
            ['赶集去卖肉。', 'Gǎnjí qù mài ròu.', 'đi họp chợ bán thịt.'],
            ['狼肉无人问，', 'Lángròu wú rén wèn,', 'Thịt sói không ai hỏi mua,'],
            ['鹿肉没卖够。', 'Lùròu méi màigòu.', 'thịt hươu thì không đủ bán.'],
            ['老容手一扬，', 'Lǎo Róng shǒu yì yáng,', 'Lão Dung vung tay lên,'],
            ['半价卖狼肉。', 'Bàn jià mài lángròu.', 'bán nửa giá thịt sói.'],
          ],
        },
      ],
      note: 'Ghi chú thêm (ngoài sách): bài vè luyện phân biệt phụ âm l và r: Lièrén – Róng – Lǎoliù, lángròu – lùròu. 猎人 (lièrén): thợ săn; 赶集 (gǎnjí): đi họp chợ; 狼 (láng): con sói; 鹿 (lù): con hươu; 半价 (bàn jià): nửa giá.',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 182, kind: 'subs' },
    {
      n: '三', zh: '用时间词填表', vi: 'Dùng từ chỉ thời gian điền vào bảng', page: 182, sets: ['table'],
      note: 'Sách in bảng 5 hàng: 前天 · 昨天 · 今天 · 明天 · 后天 (hòutiān: ngày kia), mỗi hàng có ô ngày tháng và ô thứ. Chỉ hàng 今天 cho sẵn: 9月2日, 星期三; các ô còn lại để trống. Ở đây mỗi ô trống là một câu chọn đáp án.',
    },
    { n: '四', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 183, sets: ['fill1', 'fill2'] },
    { n: '五', zh: '辨析并选词填空', vi: 'Phân biệt và chọn từ điền vào chỗ trống', page: 183, sets: ['nenghui'] },
    { n: '六', page: 183, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'table',
      title: 'Điền vào bảng: 今天是9月2日，星期三',
      type: 'mcq',
      items: [
        { group: '前天', q: '今天：9月2日　星期三\n前天：______', sub: 'Hôm kia là ngày mấy?', options: ['8月31日', '8月30日', '9月1日'], answer: 0, say: '前天是8月31日。', vi: 'Hôm kia là ngày 31 tháng 8.', explain: 'Tháng 8 có 31 ngày, nên trước ngày 2/9 hai ngày là ngày 31/8.' },
        { group: '前天', q: '今天：9月2日　星期三\n前天：______', sub: 'Hôm kia là thứ mấy?', options: ['星期一', '星期二', '星期五'], answer: 0, say: '前天是星期一。', vi: 'Hôm kia là thứ Hai.', explain: '星期三 (thứ Tư) lùi hai ngày là 星期一 (thứ Hai).' },
        { group: '昨天', q: '今天：9月2日　星期三\n昨天：______', sub: 'Hôm qua là ngày mấy?', options: ['9月1日', '8月31日', '9月3日'], answer: 0, say: '昨天是9月1日。', vi: 'Hôm qua là ngày 1 tháng 9.' },
        { group: '昨天', q: '今天：9月2日　星期三\n昨天：______', sub: 'Hôm qua là thứ mấy?', options: ['星期二', '星期四', '星期一'], answer: 0, say: '昨天是星期二。', vi: 'Hôm qua là thứ Ba.' },
        { group: '明天', q: '今天：9月2日　星期三\n明天：______', sub: 'Ngày mai là ngày mấy?', options: ['9月3日', '9月1日', '9月4日'], answer: 0, say: '明天是9月3日。', vi: 'Ngày mai là ngày 3 tháng 9.' },
        { group: '明天', q: '今天：9月2日　星期三\n明天：______', sub: 'Ngày mai là thứ mấy?', options: ['星期四', '星期二', '星期五'], answer: 0, say: '明天是星期四。', vi: 'Ngày mai là thứ Năm.' },
        { group: '后天', q: '今天：9月2日　星期三\n后天：______', sub: 'Ngày kia (后天 hòutiān) là ngày mấy?', options: ['9月4日', '9月3日', '9月5日'], answer: 0, say: '后天是9月4日。', vi: 'Ngày kia là ngày 4 tháng 9.' },
        { group: '后天', q: '今天：9月2日　星期三\n后天：______', sub: 'Ngày kia (后天 hòutiān) là thứ mấy?', options: ['星期五', '星期六', '星期四'], answer: 0, say: '后天是星期五。', vi: 'Ngày kia là thứ Sáu.', explain: 'Thứ tự: 前天 (hôm kia) → 昨天 (hôm qua) → 今天 (hôm nay) → 明天 (ngày mai) → 后天 (ngày kia).' },
      ],
    },
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 足球 · 下雨 · 休息 · 前天 · 回来',
      type: 'fill',
      items: [
        { q: '我最喜欢看___比赛。', options: BANK1, answer: '足球', vi: 'Tôi thích xem nhất là các trận đấu bóng đá.', explain: 'Bài khóa: 前天他去看了一场足球比赛。' },
        { q: '学习四个小时了，___一下儿吧。', options: BANK1, answer: '休息', vi: 'Học bốn tiếng rồi, nghỉ một lát đi.', explain: '“休息一下儿” = nghỉ một lát.' },
        { q: '我___病了没上课，今天上课的时候，老师问的问题我都不会。', options: BANK1, answer: '前天', vi: 'Hôm kia tôi bị ốm không đi học, hôm nay lúc lên lớp, những câu thầy hỏi tôi đều không trả lời được.', explain: 'Từ chỉ thời gian “前天” (hôm kia) đứng sau chủ ngữ, trước động từ.' },
        { q: '你工作太忙了，什么时候___？', options: BANK1, answer: '回来', also: ['休息'], vi: 'Bạn bận việc quá, khi nào thì về?', explain: 'Mỗi từ trong khung dùng một lần thì câu này điền “回来” (“休息” dành cho câu 2). Nói “什么时候休息？” (khi nào nghỉ ngơi?) cũng đúng.' },
        { q: '___了，你还出去吗？', options: BANK1, answer: '下雨', vi: 'Trời mưa rồi, bạn vẫn còn ra ngoài à?', explain: '“下雨了” = trời mưa rồi (xuất hiện tình huống mới, bài 19).' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 感冒 · 能 · 医生 · 最好 · 药 · 请假条',
      type: 'fill',
      items: [
        { q: '我___了，去看……。', options: BANK2, answer: '感冒', vi: 'Tôi bị cảm rồi, đi…', explain: 'Giống bài khóa: 他感冒了。' },
        { q: '我感冒了，去看___。', options: BANK2, answer: '医生', vi: 'Tôi bị cảm rồi, đi khám bác sĩ.', explain: '“看医生” = đi khám bác sĩ (giống “看病”).' },
        { q: '医生给我开了___，说我……休息一天，', options: BANK2, answer: '药', vi: 'Bác sĩ kê thuốc cho tôi…', explain: '“开药” = kê thuốc (bài khóa: 给他开了一点儿药).' },
        { q: '医生给我开了药，说我___休息一天，', options: BANK2, answer: '最好', vi: 'Bác sĩ kê thuốc cho tôi, nói tốt nhất tôi nên nghỉ ngơi một ngày,', explain: '“最好” đứng trước động từ, biểu thị lời khuyên (bài khóa: 医生还说最好休息一天).' },
        { q: '……所以我今天不___去上课了。', options: BANK2, answer: '能', vi: '…cho nên hôm nay tôi không thể đi học được.', explain: '“不能 + V + 了”: tình hình thay đổi, không thể làm được nữa (giống bài khóa: 大卫今天又不能来上课了).' },
        { q: '你把我的___给老师，好吗？', options: BANK2, answer: '请假条', vi: 'Bạn đưa đơn xin nghỉ của tôi cho thầy giúp tôi, được không?', explain: '“把我的请假条给老师” = đưa đơn xin nghỉ của tôi cho thầy (“把” bǎ: đưa tân ngữ lên trước động từ).' },
      ],
    },
    {
      id: 'nenghui',
      title: 'Phân biệt “能” và “会” rồi điền vào chỗ trống',
      type: 'fill',
      items: [
        { q: '如果有钱的话，就___买东西。', options: ['能', '会'], answer: '能', vi: 'Nếu có tiền thì có thể mua đồ.', explain: 'Có tiền là điều kiện để làm việc đó → “能” (có thể).' },
        { q: '你不___说汉语的话，就说英语吧。', options: ['能', '会'], answer: '会', vi: 'Nếu bạn không biết nói tiếng Trung thì nói tiếng Anh đi.', explain: 'Nói tiếng Trung là kỹ năng học mà có → “会” (biết).' },
        { q: '玛丽病了，不___来上课。', options: ['能', '会'], answer: '能', vi: 'Mary ốm rồi, không thể đến lớp.', explain: 'Bị ốm nên không có điều kiện làm → “不能”.' },
        { q: '你___告诉我你的名字吗？', options: ['能', '会'], answer: '能', vi: 'Bạn có thể cho tôi biết tên của bạn không?', explain: 'Hỏi nhờ, đề nghị dùng “能……吗？” (có thể… không?). 告诉 (gàosu): nói cho biết.' },
        { q: '我不___包饺子。', options: ['能', '会'], answer: '会', vi: 'Tôi không biết gói sủi cảo.', explain: 'Gói sủi cảo là kỹ năng học mà có → “会” (bài 17: 你们会包吗？).' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: 能 · 不……了 · 最好 · ngày tháng',
      type: 'mcq',
      items: [
        { q: 'A：明天你能来上课吗？\nB：我感冒了，明天___来。', options: ['不能', '不会', '没'], answer: 0, say: '我感冒了，明天不能来。', vi: 'Tôi bị cảm rồi, mai không đến được.', explain: 'Bị ốm nên không có điều kiện làm → “不能”. Hỏi bằng “能” thì trả lời bằng “能 / 不能”.' },
        { q: '我___游泳，不过今天头疼，不能去游泳。', options: ['会', '能', '最好'], answer: 0, say: '我会游泳，不过今天头疼，不能去游泳。', vi: 'Tôi biết bơi, nhưng hôm nay đau đầu, không đi bơi được.', explain: 'Biết bơi là kỹ năng học mà có → “会”; hôm nay không có điều kiện → “不能”.' },
        { q: 'Chọn câu đúng: “Anh ấy hết ho rồi.”', options: ['他不咳嗽了。', '他不咳嗽。', '他没咳嗽了。'], answer: 0, say: '他不咳嗽了。', explain: '“不 + V + 了” biểu thị tình hình đã thay đổi: trước ho, bây giờ không ho nữa. “他不咳嗽” chỉ nói trạng thái; “没” không đi với “了” ở cuối câu.' },
        { q: '今天有点儿累，我不打算做饭___，吃面包吧。', options: ['了', '吗', '呢'], answer: 0, say: '今天有点儿累，我不打算做饭了，吃面包吧。', vi: 'Hôm nay hơi mệt, tôi không định nấu cơm nữa, ăn bánh mì thôi.', explain: '“不 + VP + 了”: thay đổi dự định (lúc đầu định nấu, giờ không nấu nữa).' },
        { q: 'A：我头疼，发烧。\nB：你___去医院看病。', options: ['最好', '最', '会'], answer: 0, say: '你最好去医院看病。', vi: 'Tốt nhất bạn nên đi bệnh viện khám.', explain: '“最好” đứng trước động từ, biểu thị lời khuyên, đề xuất.' },
        { q: '明天有考试，你最好___。', options: ['准备准备', '准备了', '不准备了'], answer: 0, say: '明天有考试，你最好准备准备。', vi: 'Ngày mai có bài thi, tốt nhất bạn nên chuẩn bị một chút.', explain: 'Sau “最好” là việc nên làm; động từ lặp lại “准备准备” làm lời khuyên nhẹ nhàng hơn (bài 16).' },
        { q: 'A：大卫怎么没来上课？\nB：他___了，头疼，发烧，还有点儿咳嗽。', options: ['感冒', '休息', '批准'], answer: 0, say: '他感冒了，头疼，发烧，还有点儿咳嗽。', vi: 'Anh ấy bị cảm rồi, đau đầu, sốt, còn hơi ho.' },
        { q: 'Chọn cách viết đúng: “ngày 18 tháng 4 năm 2023”', options: ['2023年4月18日', '18日4月2023年', '4月18日2023年'], answer: 0, say: '2023年4月18日', explain: 'Tiếng Trung viết ngày tháng theo thứ tự năm + tháng + ngày (từ lớn đến nhỏ).' },
        { q: 'A：今天几月几号？\nB：今天___。（ngày 2 tháng 9）', options: ['9月2号', '2号9月', '2月9号'], answer: 0, say: '今天9月2号。', vi: 'Hôm nay là ngày 2 tháng 9.', explain: 'Khi nói thường dùng “号” thay cho “日”; tháng đứng trước ngày.' },
        { q: 'Năm 2008 trong tiếng Trung đọc thế nào?', options: ['èr líng líng bā nián', 'èrqiān líng bā nián', 'èrqiān bā nián'], answer: 0, say: '2008年', explain: 'Năm đọc lần lượt từng chữ số rồi thêm “年”; số 0 đọc “líng”.' },
        { q: 'A：你能和我一起去看足球比赛吗？\nB：对不起，我有点儿不舒服，___。', options: ['不能去了', '不会去了', '没去了'], answer: 0, say: '对不起，我有点儿不舒服，不能去了。', vi: 'Xin lỗi, tôi hơi không khỏe, không đi được nữa rồi.', explain: '“不能 + V + 了”: vì sức khỏe nên tình hình thay đổi, không đi được nữa (giống bài tập thay thế: 我有点儿不舒服，不能去上课了).' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: câu trong bài khóa và ngày tháng',
      type: 'order',
      items: [
        { prompt: 'Hôm nay Đại Vệ lại không thể đến lớp được.', tiles: ['大卫', '今天', '又', '不能', '来', '上课', '了'], answers: ['大卫今天又不能来上课了'], end: '。', vi: 'Hôm nay Đại Vệ lại không thể đến lớp được.', explain: '“又” (lại) và “不能” đều đứng trước động từ; “了” cuối câu cho biết tình hình đã thay đổi.' },
        { prompt: 'Anh ấy không mang ô, cho nên bị cảm.', tiles: ['他', '没', '带', '伞', '所以', '感冒', '了'], answers: ['他没带伞，所以感冒了'], end: '。', vi: 'Anh ấy không mang ô, cho nên bị cảm.' },
        { prompt: 'Bác sĩ kê cho anh ấy một ít thuốc.', tiles: ['医生', '给他', '开了', '一点儿', '药'], answers: ['医生给他开了一点儿药'], end: '。', vi: 'Bác sĩ kê cho anh ấy một ít thuốc.', explain: '“给 + người + động từ”: làm gì cho ai; “V + 了 + số lượng + danh từ” (bài 21).' },
        { prompt: 'Bác sĩ nói tốt nhất nên nghỉ ngơi một ngày.', tiles: ['医生', '说', '最好', '休息', '一天'], answers: ['医生说最好休息一天'], end: '。', vi: 'Bác sĩ nói tốt nhất nên nghỉ ngơi một ngày.' },
        { prompt: 'Em xin nghỉ một hôm, mong thầy phê duyệt.', tiles: ['请', '一天', '假', '希望', '您', '批准'], answers: ['请一天假，希望您批准'], end: '。', vi: 'Em xin nghỉ một hôm, mong thầy phê duyệt.', explain: '“请假” là động từ ly hợp: số ngày nghỉ có thể đặt vào giữa — 请一天假 (cũng nói 请假一天).' },
        { prompt: 'Anh ấy hết ho rồi.', tiles: ['他', '不', '咳嗽', '了'], answers: ['他不咳嗽了'], end: '。', vi: 'Anh ấy hết ho rồi.' },
        { prompt: 'Ngày 18 tháng 4 năm 2023', tiles: ['4月', '18日', '2023年'], answers: ['2023年4月18日'], vi: 'Ngày 18 tháng 4 năm 2023', explain: 'Thứ tự: năm + tháng + ngày.' },
        { prompt: 'Hôm nay là thứ Tư, ngày 2 tháng 9.', tiles: ['今天', '是', '9月', '2日', '星期三'], answers: ['今天是9月2日星期三'], end: '。', vi: 'Hôm nay là thứ Tư, ngày 2 tháng 9.', explain: 'Tiếng Trung nói ngày tháng trước, thứ sau cùng (ngược với tiếng Việt).' },
      ],
    },
  ],
  write: '病前场球给开休息假月',
}
