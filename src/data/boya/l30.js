// Bài 30 · 我要参加联欢会 · Tôi muốn tham gia buổi liên hoan (ôn tập đơn nguyên 6)
export default {
  n: 30,
  goal: 'Nói về việc chuẩn bị cho chuyến đi và chuẩn bị tiết mục (hát bài hát tiếng Trung, dân ca) cho buổi liên hoan; dùng “多……啊” để cảm thán, “正在 + VP（呢）” để nói hành động đang diễn ra đúng lúc đó. Ôn toàn bộ ngữ pháp bài 26–29.',
  // Bài khóa trang 233–234; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 252).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  // Phiên âm giữ đúng như sách in: “zhǔnbèi hǎo”, “dàigòu”, “zhěng tiān”, “Hǎojí le”, “tīngdǒng”, “xià cì”.
  dialogs: [
    {
      scene: 'Sắp đến ngày đi du lịch, Mary hỏi Đại Vệ đã chuẩn bị hành lý chưa; Đại Vệ đang chuẩn bị tiết mục hát cho buổi liên hoan của học sinh Trung Quốc.',
      lines: [
        ['玛丽', '大卫，快要出发了，你准备好行李了吗？穿的衣服带够了吗？', 'Dàwèi, kuàiyào chūfā le, nǐ zhǔnbèi hǎo xíngli le ma? Chuān de yīfu dàigòu le ma?', 'Đại Vệ, sắp xuất phát rồi, bạn chuẩn bị hành lý xong chưa? Quần áo mang đủ chưa?'],
        ['大卫', '我昨天收拾了半天，早就准备好了。', 'Wǒ zuótiān shōushi le bàntiān, zǎo jiù zhǔnbèi hǎo le.', 'Hôm qua tôi sắp xếp nửa ngày, sớm đã chuẩn bị xong rồi.'],
        ['玛丽', '那你整天在房间里干什么？', 'Nà nǐ zhěng tiān zài fángjiān li gàn shénme?', 'Thế cả ngày bạn ở trong phòng làm gì?'],
        ['大卫', '下周我要参加一个中国学生的联欢会，正在准备节目呢。', 'Xià zhōu wǒ yào cānjiā yí ge Zhōngguó xuésheng de liánhuānhuì, zhèngzài zhǔnbèi jiémù ne.', 'Tuần sau tôi tham gia buổi liên hoan của học sinh Trung Quốc, đang chuẩn bị tiết mục đây.'],
        ['玛丽', '你唱歌唱得那么好，还需要准备吗？', 'Nǐ chàng gē chàng de nàme hǎo, hái xūyào zhǔnbèi ma?', 'Bạn hát hay như thế, còn phải chuẩn bị à?'],
        ['大卫', '我不想唱英文歌，我打算唱一首中文歌。', 'Wǒ bù xiǎng chàng Yīngwén gē, wǒ dǎsuàn chàng yì shǒu Zhōngwén gē.', 'Tôi không muốn hát bài hát tiếng Anh, tôi định hát một bài hát tiếng Trung.'],
        ['玛丽', '好极了。你打算唱流行歌曲吗？', 'Hǎojí le. Nǐ dǎsuàn chàng liúxíng gēqǔ ma?', 'Tốt quá rồi. Bạn định hát ca khúc thịnh hành à?'],
        ['大卫', '不，我想唱一首民歌。', 'Bù, wǒ xiǎng chàng yì shǒu míngē.', 'Không, tôi muốn hát một bài dân ca.'],
        ['玛丽', '民歌？民歌很好听啊。', 'Míngē? Míngē hěn hǎotīng a.', 'Dân ca? Dân ca nghe rất hay.'],
        ['大卫', '我的发音不太好，他们能听懂吗？', 'Wǒ de fāyīn bú tài hǎo, tāmen néng tīngdǒng ma?', 'Tôi phát âm không tốt lắm, họ có thể nghe hiểu không nhỉ?'],
        ['玛丽', '如果是有名的民歌，他们一定很熟悉歌词，没问题吧。', 'Rúguǒ shì yǒumíng de míngē, tāmen yídìng hěn shúxi gēcí, méi wèntí ba.', 'Nếu như bài dân ca nổi tiếng, họ nhất định sẽ rất thuộc lời bài hát, không vấn đề gì.'],
        ['大卫', '可是，我的发音太不标准的话，那多没面子啊！', 'Kěshì, wǒ de fāyīn tài bù biāozhǔn dehuà, nà duō méi miànzi a!', 'Nhưng mà, nếu tôi phát âm không chuẩn lắm, thế thì mất mặt quá.'],
        ['玛丽', '你可以上网下载啊，有空儿的时候多听听，也许会有帮助。', 'Nǐ kěyǐ shàng wǎng xiàzài a, yǒu kòngr de shíhou duō tīngting, yěxǔ huì yǒu bāngzhù.', 'Bạn có thể lên mạng tải về, có thời gian nghe nhiều vào, có lẽ sẽ có ích.'],
        ['大卫', '谢谢！对了，你和我一起参加联欢会怎么样？', 'Xièxie! Duì le, nǐ hé wǒ yìqǐ cānjiā liánhuānhuì zěnmeyàng?', 'Cảm ơn! Đúng rồi, bạn và tôi cùng tham gia tiệc liên hoan, thế nào?'],
        ['玛丽', '不了，下次吧！', 'Bù le, xià cì ba!', 'Không, lần sau nhé!'],
        ['大卫', '你是怕表演节目吧？', 'Nǐ shì pà biǎoyǎn jiémù ba?', 'Bạn sợ biểu diễn tiết mục à?'],
        ['玛丽', '有点儿。', 'Yǒudiǎnr.', 'Có chút chút.'],
      ],
      questions: [
        { q: '大卫整天在房间里干什么？', vi: 'Cả ngày Đại Vệ ở trong phòng làm gì?', options: ['准备联欢会的节目', '收拾行李', '上网看电影'], answer: 0, explain: 'Hành lý Đại Vệ đã thu dọn xong từ hôm qua (我昨天收拾了半天，早就准备好了); bây giờ bạn ấy đang chuẩn bị tiết mục: 正在准备节目呢。' },
        { q: '大卫打算在联欢会上唱什么歌？', vi: 'Đại Vệ định hát bài gì ở buổi liên hoan?', options: ['一首中文民歌', '一首英文歌', '一首流行歌曲'], answer: 0, explain: 'Đại Vệ không muốn hát bài tiếng Anh, cũng không hát ca khúc thịnh hành: 不，我想唱一首民歌。' },
        { q: 'Vì sao Mary không cùng Đại Vệ tham gia buổi liên hoan?', options: ['Bạn ấy hơi sợ biểu diễn tiết mục.', 'Bạn ấy phải thu dọn hành lý.', 'Bạn ấy không thích nghe dân ca.'], answer: 0, explain: 'Đại Vệ hỏi: 你是怕表演节目吧？ Mary trả lời: 有点儿。' },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 234–235 (bài này không có 专有名词).
  // 整天 sách không ghi từ loại; 半天 sách ghi “q.”, giữ như sách.
  // 熟悉: cột Hán Việt của sách in “thục tức” (悉 đọc là “tất”); ở đây sửa thành “thục tất”.
  vocab: [
    ['行李', 'xíngli', 'n.', 'hành lý', 'hành lý'],
    ['穿', 'chuān', 'v.', 'xuyên', 'mặc'],
    ['收拾', 'shōushi', 'v.', 'thu thập', 'thu dọn, chỉnh đốn'],
    ['半天', 'bàntiān', 'q.', 'bán thiên', 'nửa ngày, hồi lâu'],
    ['整天', 'zhěng tiān', '', 'chỉnh thiên', 'cả ngày'],
    ['联欢会', 'liánhuānhuì', 'n.', 'liên hoan hội', 'buổi liên hoan'],
    ['需要', 'xūyào', 'v.', 'nhu yếu', 'cần, yêu cầu'],
    ['英文', 'Yīngwén', 'n.', 'Anh văn', 'tiếng Anh'],
    ['首', 'shǒu', 'mw.', 'thủ', 'bài (lượng từ)'],
    ['流行', 'liúxíng', 'adj.', 'lưu hành', 'thịnh hành'],
    ['歌曲', 'gēqǔ', 'n.', 'ca khúc', 'bài hát'],
    ['民歌', 'míngē', 'n.', 'dân ca', 'dân ca'],
    ['好听', 'hǎotīng', 'adj.', 'hảo thính', 'nghe hay, hay'],
    ['发音', 'fāyīn', 'n.', 'phát âm', 'phát âm'],
    ['懂', 'dǒng', 'v.', 'đổng', 'hiểu'],
    ['熟悉', 'shúxi', 'adj.', 'thục tất', 'hiểu rõ, quen thuộc'],
    ['歌词', 'gēcí', 'n.', 'ca từ', 'lời bài hát'],
    ['标准', 'biāozhǔn', 'adj.', 'tiêu chuẩn', 'chuẩn, đúng'],
    ['面子', 'miànzi', 'n.', 'diện tử', 'mặt, thể diện'],
    ['下载', 'xiàzài', 'v.', 'hạ tải', 'tải xuống'],
    ['次', 'cì', 'mw.', 'thứ', 'lần, lượt (lượng từ)'],
    ['怕', 'pà', 'v.', 'phạ', 'sợ, e ngại'],
  ],
  names: [],
  // Chú thích theo đúng sách (trang 235–236). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn
  // (riêng ví dụ ① chú thích 1 là câu bài khóa, dùng bản dịch của sách).
  notes: [
    {
      zh: '那多没面子啊',
      title: 'Thế thì mất mặt quá',
      body: '“多 ... 啊” dùng để cảm thán.',
      ex: [
        ['我的发音太不标准的话，那多没面子啊！', 'Wǒ de fāyīn tài bù biāozhǔn dehuà, nà duō méi miànzi a!', 'Nếu tôi phát âm không chuẩn lắm, thế thì mất mặt quá!'],
        ['看，那儿的风景多漂亮啊！', 'Kàn, nàr de fēngjǐng duō piàoliang a!', 'Nhìn kìa, phong cảnh ở đó đẹp biết bao!'],
        ['快考试了，学生们多紧张啊！', 'Kuài kǎo shì le, xuéshengmen duō jǐnzhāng a!', 'Sắp thi rồi, các học sinh căng thẳng biết bao! (紧张 jǐnzhāng: căng thẳng)'],
      ],
      tip: '“多” ở đây là phó từ chỉ mức độ, đứng trước tính từ (hoặc cụm như “没面子”), tiếng Việt là “… biết bao, … quá”; cuối câu thường có “啊” và dấu “！”. Đừng nhầm với “多” trong câu hỏi “多大”, “多长时间” (bài 19, 23). “那” ở đầu vế sau nghĩa là “thế thì, vậy thì”.',
    },
    {
      zh: '（我）正在准备节目呢',
      title: '(Tôi) đang chuẩn bị tiết mục đây',
      body: '“正在 + VP (呢)” biểu thị trong khoảng thời gian nào đó đúng lúc có hành động nào đó đang diễn ra.',
      ex: [
        ['他来的时候，我正在听音乐呢！', 'Tā lái de shíhou, wǒ zhèngzài tīng yīnyuè ne!', 'Lúc anh ấy đến, tôi đang nghe nhạc!'],
        ['我看到他的时候，他正在跳舞呢！', 'Wǒ kàndào tā de shíhou, tā zhèngzài tiào wǔ ne!', 'Lúc tôi nhìn thấy anh ấy, anh ấy đang nhảy!'],
        ['我们正在包饺子，你也来吧！', 'Wǒmen zhèngzài bāo jiǎozi, nǐ yě lái ba!', 'Chúng tôi đang gói sủi cảo, bạn cũng đến đi!'],
      ],
      tip: 'Bài 12 đã học “S + 在 + VP（呢）” (đang). “正在” = “正” (đúng lúc) + “在” (đang), nhấn mạnh hành động đang diễn ra đúng vào thời điểm được nói tới, nên hay đi cùng “……的时候”: 他来的时候，我正在听音乐呢。 “正在” đứng trước động từ; cuối câu thường có “呢”, không dùng “了”.',
    },
  ],
  // Bài này không có điểm ngữ pháp mới; mục 语言点 chỉ có bảng tổng kết đơn nguyên.
  grammar: [],
  // 单元语言点小结 · Tổng kết điểm ngữ pháp (trang 236): [语言点, tên tiếng Việt, 例句, 课号]
  // Cột 语言点 chép đúng như bảng của sách (bỏ số thứ tự). Tên tiếng Việt lấy theo tiêu đề tiếng Việt của sách
  // ở mục 语言点 các bài 26–29 (trang 209–210, 216, 222, 228–229).
  // Riêng “还 / 再……就……了” (bài 28) sách không in tiêu đề tiếng Việt; tên ở đây do trang web đặt theo nghĩa
  // của mẫu câu (sách giải thích: biểu thị sắp phát sinh thay đổi).
  summary: [
    ['快 / 要 / 快要……了', 'Sắp... rồi', '快考试了。/ 新年也要来了。/ 快要放假了。', 26],
    ['只好', 'Đành phải', '我基础不好，只好更努力了。', 26],
    ['可能', 'Có thể, có lẽ', '还没决定，可能去东北。', 26],
    ['再', 'sau đó', '现在食堂人很多，你一会儿再去吧。', 26],
    ['极了', 'Cực kỳ', '听说哈尔滨冬天的风景美极了。', 27],
    ['想 / 要', 'Muốn / phải', '我想考研究生，所以得抓紧时间复习复习。', 27],
    ['动量词', 'Động lượng từ', '我得安排时间回家一趟。', 27],
    ['还 / 再……就……了', 'Còn / thêm… nữa là… rồi', '这个星期还有一门就完了。', 28],
    ['带“得”的状态补语', 'Bổ ngữ trạng thái “得”', '考试考得怎么样？/ 我看汉字看得很慢，写汉字也写得很慢。', 28],
    ['结果补语（1）', 'Bổ ngữ kết quả (1)', '今天全部考完了吧？/ 我们已经买好票了。/ （我）只买到三张二等座的票。', 29],
    ['会（2）', 'Sẽ / có thể', '也许会让你表演一个节目。', 29],
  ],
  // Bài này không có phần 朗读 từ / âm tiết (语音练习 chỉ có bài hát), nên không có `sounds`.
  // Bài này không có 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 236,
      parts: [
        // Bài hát 朋友 trang 236–237: lời bài hát là tác phẩm có bản quyền riêng (không thuộc giáo trình), nên trang web chỉ trích 2 câu đầu;
        // xem đủ 16 câu trong sách. Nghĩa tiếng Việt do trang web soạn.
        {
          zh: '朗读并学唱下面这首歌', vi: 'Đọc thành tiếng và học hát bài hát sau', kind: 'read',
          sentences: [
            ['这些年，一个人，', 'Zhèxiē nián, yí ge rén,', 'Những năm qua, một mình,'],
            ['风也过，雨也走。', 'Fēng yě guò, yǔ yě zǒu.', 'gió cũng đã qua, mưa cũng đã đi.'],
          ],
        },
      ],
      note: 'Tên bài hát in trong sách: “朋友” (Péngyou – Bạn bè), trang 236–237. Trang web chỉ trích 2 câu đầu vì lời bài hát có bản quyền riêng; hãy đọc đủ lời trong sách. Ghi chú thêm (ngoài sách): đây là bài hát nổi tiếng “朋友” của ca sĩ Châu Hoa Kiện (周华健); muốn học hát, bạn có thể tìm nghe bản gốc. Chú ý biến điệu của “一”: 一个人 yí ge rén (trước thanh 4 và trước 个 đọc thanh 2).',
    },
    { n: '二', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 237, sets: ['fill'] },
    {
      n: '三', zh: '仿写句子', vi: 'Viết lại câu theo mẫu', page: 237, sets: ['imitate'],
      example: '例：这本杂志有意思极了，我整整看了两个小时，看得眼睛疼。→ 考试难极了，我整整做了两个小时，做得头疼。',
      note: 'Trong sách, các từ in màu nhạt là khung cần giữ khi viết câu mới: (1) 快要……了, 应该; (2) 完, 让; (3) hai chữ 得; (4) 会; (5) 都……了, 得. Sách để trống để người học tự viết. Ở đây mỗi câu có một câu gợi ý theo đúng khung (nghĩa tiếng Việt ghi ở đề) để sắp xếp; bạn có thể tự đặt câu khác. Câu mẫu: 杂志 zázhì: tạp chí; 眼睛 yǎnjing: mắt; 疼 téng: đau; 难受 nánshòu: khó chịu; 吐 tù: nôn.',
    },
    {
      n: '四', zh: '用指定的词语或格式回答问题', vi: 'Dùng từ hoặc mẫu câu cho sẵn trả lời câu hỏi', page: 238, sets: ['answer'],
      note: 'Sách để trống để người học tự trả lời. Ở đây mỗi câu có một câu trả lời gợi ý để chọn câu đúng ngữ pháp; bạn có thể tự đặt câu khác với từ hoặc mẫu câu cho sẵn.',
    },
    { n: '五', page: 238, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 收拾 · 熟悉 · 标准 · 好听 · 有名 · 穿',
      type: 'fill',
      items: [
        { q: '这首歌曲叫什么名字？真___。', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '好听', vi: 'Bài hát này tên là gì thế? Hay thật.', explain: '“真 + tính từ”: 真好听 = nghe hay thật (bài khóa: 民歌很好听啊).' },
        { q: '你的发音很___，在哪儿学的？', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '标准', vi: 'Bạn phát âm rất chuẩn, học ở đâu thế?', explain: '“发音标准” = phát âm chuẩn (bài khóa: 我的发音太不标准的话……).' },
        { q: '这首民歌很___，大家都知道。', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '有名', vi: 'Bài dân ca này rất nổi tiếng, mọi người đều biết.', explain: 'Vế sau “大家都知道” (ai cũng biết) cho thấy cần từ “有名” (nổi tiếng); bài khóa: 如果是有名的民歌…….' },
        { q: '有些夏天的衣服不___了，我要……一下儿。', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '穿', vi: 'Có một số quần áo mùa hè không mặc nữa…', explain: '“不 + V + 了” (bài 22): không… nữa. 不穿了 = không mặc nữa.' },
        { q: '有些夏天的衣服不穿了，我要___一下儿。', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '收拾', vi: 'Có một số quần áo mùa hè không mặc nữa, tôi phải thu dọn một chút.', explain: '“收拾” = thu dọn, sắp xếp (bài khóa: 我昨天收拾了半天). “V + 一下儿”: làm một chút.' },
        { q: '来中国半年了，我已经___了校园。', options: ['收拾', '熟悉', '标准', '好听', '有名', '穿'], answer: '熟悉', vi: 'Đến Trung Quốc nửa năm rồi, tôi đã quen thuộc với khuôn viên trường.', explain: '“熟悉” = quen thuộc, hiểu rõ; có thể mang tân ngữ: 熟悉校园, 熟悉歌词 (bài khóa: 他们一定很熟悉歌词).' },
      ],
    },
    {
      id: 'imitate',
      title: 'Viết lại câu theo mẫu',
      type: 'order',
      items: [
        { prompt: '1. 快要考试了，我们都应该努力复习功课。→ ？（Sắp mưa rồi, chúng ta đều nên về nhà sớm một chút.）', tiles: ['快要', '下雨', '了', '我们', '都', '应该', '早一点儿', '回家'], answers: ['快要下雨了，我们都应该早一点儿回家'], end: '。', vi: 'Sắp mưa rồi, chúng ta đều nên về nhà sớm một chút.', explain: 'Giữ khung của câu mẫu: “快要……了” (sắp… rồi, bài 26) ở vế trước, “应该” (nên, bài 27) đứng trước động từ ở vế sau. Câu mẫu: 功课 gōngkè: bài vở.' },
        { prompt: '2. 速冻饺子吃完了，妈妈让我去买。→ ？（Sữa uống hết rồi, mẹ bảo tôi đi siêu thị mua.）', tiles: ['牛奶', '喝', '完', '了', '妈妈', '让', '我', '去超市', '买'], answers: ['牛奶喝完了，妈妈让我去超市买'], end: '。', vi: 'Sữa uống hết rồi, mẹ bảo tôi đi siêu thị mua.', explain: '“V + 完” (bổ ngữ kết quả, bài 29): làm xong, hết. “A 让 B + V” (bài 27): A bảo B làm gì.' },
        { prompt: '3. 我喝酒喝得太多了，难受得想吐。→ ？（Tôi chạy bộ chạy nhanh quá, mệt đến mức không muốn nói chuyện.）', tiles: ['我', '跑步', '跑', '得', '太快', '了', '累', '得', '不想', '说话'], answers: ['我跑步跑得太快了，累得不想说话'], end: '。', vi: 'Tôi chạy bộ chạy nhanh quá, mệt đến mức không muốn nói chuyện. (说话 shuō huà: nói chuyện)', explain: 'Câu mẫu có hai chữ “得”: “V + O + V + 得 + …” (bổ ngữ trạng thái, bài 28: 喝酒喝得太多了 → 跑步跑得太快了) và “tính từ + 得 + …” nói mức độ: … đến mức… (难受得想吐 → 累得不想说话).' },
        { prompt: '4. 明天他会来吗？→ ？（Cuối tuần Mary có đi tham gia buổi liên hoan không?）', tiles: ['周末', '玛丽', '会', '去', '参加', '联欢会', '吗'], answers: ['周末玛丽会去参加联欢会吗', '玛丽周末会去参加联欢会吗'], end: '？', vi: 'Cuối tuần Mary có đi tham gia buổi liên hoan không?', explain: '“会” (2) (bài 29): suy đoán việc sẽ xảy ra, đứng trước động từ; câu hỏi thêm “吗” ở cuối.' },
        { prompt: '5. 都十二点了，我得睡觉了。→ ？（Đã 8 giờ rồi, tôi phải đi học thôi.）', tiles: ['都', '八点', '了', '我', '得', '去', '上课', '了'], answers: ['都八点了，我得去上课了'], end: '。', vi: 'Đã 8 giờ rồi, tôi phải đi học thôi.', explain: '“都……了” = đã… rồi (nhấn mạnh đã muộn); “得” (děi) = phải, đứng trước động từ; “了” cuối câu cho biết tình hình đã đến lúc thay đổi.' },
      ],
    },
    {
      id: 'answer',
      title: 'Dùng từ hoặc mẫu câu cho sẵn trả lời câu hỏi',
      type: 'mcq',
      items: [
        { q: '1. A：你上午干什么了？\nB：______。（V + 了 + 一趟 + O）', options: ['我去了一趟图书馆', '我去一趟了图书馆', '我一趟去了图书馆'], answer: 0, say: '我去了一趟图书馆。', vi: 'Buổi sáng bạn làm gì? — Tôi đã đi thư viện một chuyến.', explain: '“了” đứng ngay sau động từ, động lượng từ “一趟” đứng sau “了”, trước tân ngữ: V + 了 + 一趟 + O (bài 27: 我们包了两次饺子).' },
        { q: '2. A：你为什么买这么多东西？\nB：______。（快要 / 要……了）', options: ['快要过春节了，我要回家', '要快过春节了，我要回家', '过春节快要了，我要回家'], answer: 0, say: '快要过春节了，我要回家。', vi: 'Sao bạn mua nhiều đồ thế? — Sắp đến Tết rồi, tôi sẽ về nhà. (过春节 guò Chūnjié: ăn Tết)', explain: '“快要” đứng trước động từ, “了” ở cuối vế câu: 快要……了 = sắp… rồi (bài 26: 快要放假了).' },
        { q: '3. A：你觉得他的英文怎么样？\nB：______。（……极了）', options: ['他的英文好极了', '他的英文极了好', '他的英文很好极了'], answer: 0, say: '他的英文好极了。', vi: 'Bạn thấy tiếng Anh của anh ấy thế nào? — Tiếng Anh của anh ấy cực kỳ tốt.', explain: '“adj. + 极了” (bài 27): “极了” đứng sau tính từ; trước tính từ không thêm “很”.' },
        { q: '4. A：你今天怎么迟到了？\nB：______。（只好）', options: ['我的自行车坏了，只好走路来', '我的自行车坏了，走路只好来', '只好我的自行车坏了，走路来'], answer: 0, say: '我的自行车坏了，只好走路来。', vi: 'Hôm nay sao bạn đến muộn? — Xe đạp của tôi hỏng rồi, đành phải đi bộ đến. (走路 zǒu lù: đi bộ)', explain: '“只好” đứng trước động từ ở vế sau, biểu thị không còn cách nào khác: đành phải (bài 26).' },
        { q: '5. A：你写完信了吗？\nB：______。（还 / 再……就……了）', options: ['还没有，再写十分钟就写完了', '还没有，就写十分钟再写完了', '还没有，再写十分钟写完就了'], answer: 0, say: '还没有，再写十分钟就写完了。', vi: 'Bạn viết xong thư chưa? — Chưa, viết thêm mười phút nữa là xong.', explain: '“再 + V + số lượng + 就 + … + 了”: chỉ cần thêm một chút nữa là có thay đổi (bài 28: 他再写一个贺卡就写完了).' },
        { q: '6. A：他唱中文歌唱得怎么样？\nB：______。（V + 得……）', options: ['他唱中文歌唱得很好', '他唱中文歌得很好', '他唱得中文歌很好'], answer: 0, say: '他唱中文歌唱得很好。', vi: 'Anh ấy hát bài hát tiếng Trung thế nào? — Anh ấy hát bài hát tiếng Trung rất hay.', explain: 'Có cả tân ngữ (中文歌) và bổ ngữ trạng thái thì phải lặp lại động từ: V + O + V + 得 + … (bài 28; bài khóa: 你唱歌唱得那么好). Cũng có thể nói ngắn: 他唱得很好。' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn câu đúng: 多……啊 · 正在……呢',
      type: 'mcq',
      items: [
        { q: 'Chọn câu đúng: “Nhìn kìa, phong cảnh ở đó đẹp biết bao!”', options: ['看，那儿的风景多漂亮啊！', '看，那儿的风景漂亮多啊！', '看，多那儿的风景漂亮啊！'], answer: 0, say: '看，那儿的风景多漂亮啊！', explain: '“多……啊”: “多” đứng ngay trước tính từ, “啊” ở cuối câu.' },
        { q: 'Chọn câu đúng: “Sắp thi rồi, các học sinh căng thẳng biết bao!”', options: ['快考试了，学生们多紧张啊！', '快考试了，学生们紧张多啊！', '快考试了，学生们多紧张吗？'], answer: 0, say: '快考试了，学生们多紧张啊！', explain: 'Câu cảm thán “多 + tính từ + 啊！” không phải câu hỏi, nên không dùng “吗”.' },
        { q: '我的发音太不标准的话，那___没面子啊！', options: ['多', '很多', '太多'], answer: 0, say: '我的发音太不标准的话，那多没面子啊！', vi: 'Nếu tôi phát âm không chuẩn lắm, thế thì mất mặt quá!', explain: 'Bài khóa: “多……啊” dùng để cảm thán.' },
        { q: '他来的时候，我正在听音乐___！', options: ['呢', '吗', '吧'], answer: 0, say: '他来的时候，我正在听音乐呢！', vi: 'Lúc anh ấy đến, tôi đang nghe nhạc!', explain: '“正在 + VP + 呢”: hành động đang diễn ra; “呢” ở cuối câu.' },
        { q: 'Chọn câu đúng: “Chúng tôi đang gói sủi cảo, bạn cũng đến đi!”', options: ['我们正在包饺子，你也来吧！', '我们包饺子正在，你也来吧！', '我们正在包饺子了，你也来吧！'], answer: 0, say: '我们正在包饺子，你也来吧！', explain: '“正在” đứng trước động từ; câu nói hành động đang diễn ra không dùng “了”.' },
        { q: 'A：我给你打电话的时候，你在干什么？\nB：我___看电视呢。', options: ['正在', '已经', '快要'], answer: 0, say: '我正在看电视呢。', vi: 'Lúc tôi gọi điện cho bạn, bạn đang làm gì? — Tôi đang xem ti vi.', explain: 'Hỏi việc đang làm vào lúc đó → “正在 + V + 呢”.' },
      ],
    },
    {
      id: 'review',
      title: 'Ôn tập ngữ pháp đơn nguyên 6 (bài 26–29)',
      type: 'mcq',
      items: [
        { q: '___考试了，我得努力学习了。', options: ['快', '再', '就'], answer: 0, say: '快考试了，我得努力学习了。', explain: '“快……了” biểu thị sự việc sắp xảy ra (bài 26).' },
        { q: 'Chọn câu đúng: “Sắp được nghỉ rồi, chúng tôi định đi du lịch.”', options: ['快要放假了，我们打算去旅行。', '要快放假了，我们打算去旅行。', '放假快要了，我们打算去旅行。'], answer: 0, say: '快要放假了，我们打算去旅行。', explain: '“快要” đứng trước động từ, “了” ở cuối vế câu (bài 26).' },
        { q: '下雨了，不能出去玩儿，我___在房间里看电视。', options: ['只好', '可能', '一定'], answer: 0, say: '下雨了，不能出去玩儿，我只好在房间里看电视。', explain: '“只好” biểu thị không còn cách nào khác: đành phải (bài 26).' },
        { q: '他今天没来上课，___病了。', options: ['可能', '只好', '再'], answer: 0, say: '他今天没来上课，可能病了。', explain: '“可能” biểu thị khả năng: có thể, có lẽ (bài 26).' },
        { q: '现在别吃，大家都来了___一起吃。', options: ['再', '又', '还'], answer: 0, say: '现在别吃，大家都来了再一起吃。', explain: '“再” biểu thị một hành động xảy ra sau một hành động khác (bài 26). “又” dùng cho việc lặp lại đã xảy ra.' },
        { q: '那里的风景漂亮______。', options: ['极了', '很', '太'], answer: 0, say: '那里的风景漂亮极了。', explain: '“adj. + 极了” biểu thị mức độ rất cao (bài 27); “很”, “太” phải đứng trước tính từ.' },
        { q: 'Chọn câu đúng:', options: ['我不想考研究生，可是我爸爸让我考。', '我不要考研究生，可是我爸爸让我考。', '我想不考研究生，可是我爸爸让我考。'], answer: 0, say: '我不想考研究生，可是我爸爸让我考。', vi: 'Tôi không muốn thi nghiên cứu sinh, nhưng bố tôi bảo tôi thi.', explain: '“要” (muốn, quyết tâm) thường không dùng thể phủ định “不要”; không muốn thì nói “不想” (bài 27).' },
        { q: 'Chọn câu đúng: “Chúng tôi đã gói sủi cảo hai lần.”', options: ['我们包了两次饺子。', '我们包了饺子次两。', '我们两次了包饺子。'], answer: 0, say: '我们包了两次饺子。', explain: 'Động lượng từ (次, 趟, 遍) đặt sau động từ: V + 了 + số + 次 + O (bài 27).' },
        { q: '北京大学就在前边，还有五分钟___到了。', options: ['就', '才', '再'], answer: 0, say: '北京大学就在前边，还有五分钟就到了。', explain: '“还 / 再……就……了” biểu thị sắp có thay đổi (bài 28).' },
        { q: 'A：你写汉字写得怎么样？\nB：______。', options: ['我写汉字写得很慢', '我写汉字得很慢', '我写得汉字很慢'], answer: 0, say: '我写汉字写得很慢。', explain: 'Có tân ngữ và bổ ngữ trạng thái thì phải lặp lại động từ: V + O + V + 得 + … (bài 28).' },
        { q: '有人在叫你，听___了吗？', options: ['到', '完', '好'], answer: 0, say: '有人在叫你，听到了吗？', explain: '“V + 到” biểu thị động tác có kết quả (bài 29): 听到 = nghe thấy.' },
        { q: 'Chọn câu phủ định đúng: “Chúng tôi vẫn chưa mua được vé.”', options: ['我们还没买好票。', '我们还没买好票了。', '我们不买好票了。'], answer: 0, say: '我们还没买好票。', explain: 'Câu khẳng định: 我们已经买好票了。 Phủ định của bổ ngữ kết quả: 没 + V + 好, bỏ “了” (bài 29).' },
        { q: '明天___下雨吗？', options: ['会', '可以', '得'], answer: 0, say: '明天会下雨吗？', explain: '“会” (2) dùng để suy đoán việc sẽ xảy ra (bài 29).' },
      ],
    },
  ],
  write: '准备穿唱歌懂空行次怕',
}
