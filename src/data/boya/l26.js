// Bài 26 · 快考试了 · Sắp thi rồi

// 选词填空 trang 211
const BANK = ['用功', '旅行', '考虑', '排队', '刚才', '更']

export default {
  n: 26,
  goal: 'Nói về việc sắp xảy ra bằng “快 / 要 / 快要……了” (sắp thi, sắp được nghỉ, sắp đến Giáng Sinh); dùng “只好” để nói đành phải làm gì vì không còn cách nào khác, “可能” để phỏng đoán chưa chắc chắn, “thời gian + 再 + V” để nói để lát nữa / làm xong việc khác rồi mới làm; rủ bạn đi du lịch trong kỳ nghỉ.',
  // Bài khóa trang 206–207; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 250).
  // Bản dịch của sách chia bài khóa thành 2 đoạn (ngăn bằng “----------”), ở đây là 2 hội thoại.
  // Hội thoại 1: bản dịch của sách gộp câu của Mary “你们打算去哪儿？” vào cuối câu của Đại Vệ (“… Bạn định đi đâu?”);
  // ở đây tách lại đúng người nói và dịch “你们” là “các bạn”.
  // Hội thoại 1: bản dịch của sách in “có thể đi Bắc Kinh” (lỗi; 东北 là Đông Bắc) và “Có thể là tuần sau” (下个周末 là cuối tuần sau); ở đây sửa lại.
  // Hội thoại 2, câu 2: bản dịch của sách in “phải viết thiệp chúc mừng”; ở đây dịch “寄贺卡” là “gửi thiệp chúc mừng” vì “寄” (gửi) là từ mới của bài.
  // Phiên âm giữ đúng như sách in: “Bù hǎoyìsi”, “jiàqī”, “Xiě le nàme duō a!”.
  dialogs: [
    {
      scene: 'Đại Vệ gọi điện cho Mary mà Mary không nghe máy; gặp nhau, Mary kể đã ôn bài cả buổi sáng ở thư viện vì sắp thi, Đại Vệ rủ Mary kỳ nghỉ đi du lịch cùng.',
      lines: [
        ['大卫', '今天你去哪儿了？我打你的手机，可是你没接。', 'Jīntiān nǐ qù nǎr le? Wǒ dǎ nǐ de shǒujī, kěshì nǐ méi jiē.', 'Hôm nay bạn đi đâu rồi? Tôi gọi điện thoại di động của bạn, nhưng bạn không nghe máy.'],
        ['玛丽', '不好意思，手机没电了。我去图书馆了，在那儿看了一个上午书。', 'Bù hǎoyìsi, shǒujī méi diàn le. Wǒ qù túshūguǎn le, zài nàr kàn le yí ge shàngwǔ shū.', 'Thật ngại quá, điện thoại hết pin rồi. Tôi đi thư viện, ở đó đọc sách cả buổi sáng.'],
        ['大卫', '你真用功！', 'Nǐ zhēn yònggōng!', 'Bạn thật chăm chỉ.'],
        ['玛丽', '快考试了，我基础不好，只好更努力了。有事儿吗？', 'Kuài kǎo shì le, wǒ jīchǔ bù hǎo, zhǐhǎo gèng nǔlì le. Yǒu shìr ma?', 'Sắp thi rồi, nền tảng của tôi không tốt, đành phải nỗ lực hơn. Có việc gì à?'],
        ['大卫', '快要放假了，我们打算假期去旅行，你想和我们一起去吗？', 'Kuàiyào fàng jià le, wǒmen dǎsuàn jiàqī qù lǚxíng, nǐ xiǎng hé wǒmen yìqǐ qù ma?', 'Sắp được nghỉ rồi, chúng tôi dự định thời gian nghỉ đi du lịch, bạn muốn đi cùng chúng tôi không?'],
        ['玛丽', '你们打算去哪儿？', 'Nǐmen dǎsuàn qù nǎr?', 'Các bạn định đi đâu?'],
        ['大卫', '还没决定，可能去东北。', 'Hái méi juédìng, kěnéng qù Dōngběi.', 'Vẫn chưa quyết định, có thể đi Đông Bắc.'],
        ['玛丽', '大概什么时候出发？', 'Dàgài shénme shíhou chūfā?', 'Khoảng bao giờ đi?'],
        ['大卫', '可能下个周末。', 'Kěnéng xià ge zhōumò.', 'Có thể là cuối tuần sau.'],
        ['玛丽', '好，我考虑考虑。', 'Hǎo, wǒ kǎolǜ kǎolǜ.', 'Được, tôi suy nghĩ đã.'],
      ],
      questions: [
        { q: '玛丽为什么没接大卫的电话？', vi: 'Vì sao Mary không nghe điện thoại của Đại Vệ?', options: ['她的手机没电了', '她在上课', '她在睡觉'], answer: 0, explain: 'Mary nói: 不好意思，手机没电了。' },
        { q: '玛丽今天上午在哪儿？做什么了？', vi: 'Sáng nay Mary ở đâu, đã làm gì?', options: ['在图书馆看书', '在宿舍睡觉', '在食堂吃饭'], answer: 0, explain: 'Mary nói: 我去图书馆了，在那儿看了一个上午书。Sắp thi rồi nên Mary phải cố gắng hơn.' },
        { q: 'Kỳ nghỉ này Đại Vệ và các bạn định đi đâu, bao giờ xuất phát?', options: ['Có thể đi Đông Bắc, có thể là cuối tuần sau.', 'Đi Bắc Kinh, ngày mai xuất phát.', 'Đã quyết định đi Đông Bắc, cuối tuần này xuất phát.'], answer: 0, explain: 'Đại Vệ nói: 还没决定，可能去东北。… 可能下个周末。 “可能” cho biết việc này chưa chắc chắn.' },
      ],
    },
    {
      scene: 'Nakamura đang viết bưu thiếp, thiệp chúc mừng Giáng Sinh và năm mới gửi bạn bè; Mary khuyên lát nữa hãy đi nhà ăn vì bây giờ đang đông.',
      lines: [
        ['玛丽', '中村，你在干什么呢？', 'Zhōngcūn, nǐ zài gàn shénme ne?', 'Nakamura, bạn đang làm gì thế?'],
        ['中村', '给朋友写明信片呢。圣诞节快到了，新年也要来了，得给朋友们寄贺卡了。', 'Gěi péngyou xiě míngxìnpiàn ne. Shèngdàn Jié kuài dào le, xīnnián yě yào lái le, děi gěi péngyoumen jì hèkǎ le.', 'Tôi viết bưu thiếp cho bạn bè. Sắp đến Giáng Sinh rồi, năm mới cũng sắp đến, phải gửi thiệp chúc mừng cho bạn bè.'],
        ['玛丽', '写了那么多啊！', 'Xiě le nàme duō a!', 'Viết nhiều như vậy ư!'],
        ['中村', '没办法，亲戚朋友多，我整整写了一个小时呢。肚子饿了，我要去吃饭了。', 'Méi bànfǎ, qīnqi péngyou duō, wǒ zhěngzhěng xiě le yí ge xiǎoshí ne. Dùzi è le, wǒ yào qù chī fàn le.', 'Hết cách rồi, người thân bạn bè nhiều, tôi viết cả tiếng đồng hồ rồi. Đói bụng quá, tôi phải đi ăn đã.'],
        ['玛丽', '现在食堂人很多，你一会儿再去吧。', 'Xiànzài shítáng rén hěn duō, nǐ yíhuìr zài qù ba.', 'Nhà ăn giờ đang rất đông, lát nữa bạn hãy đi.'],
        ['中村', '是吗？你怎么知道？', 'Shì ma? Nǐ zěnme zhīdào?', 'Vậy à? Sao bạn biết?'],
        ['玛丽', '我刚才去食堂吃饺子，差不多排了十分钟的队。', 'Wǒ gāngcái qù shítáng chī jiǎozi, chàbuduō pái le shí fēnzhōng de duì.', 'Tôi vừa đi nhà ăn ăn sủi cảo, xếp hàng tầm khoảng 10 phút.'],
        ['中村', '那好，我一会儿再去。', 'Nà hǎo, wǒ yíhuìr zài qù.', 'Vậy được, lát tôi đi sau.'],
      ],
      questions: [
        { q: '中村在干什么？', vi: 'Nakamura đang làm gì?', options: ['给朋友写明信片', '在食堂吃饺子', '在图书馆看书'], answer: 0, explain: 'Sắp đến Giáng Sinh và năm mới nên Nakamura viết bưu thiếp, gửi thiệp chúc mừng cho bạn bè.' },
        { q: '中村为什么写了那么多？', vi: 'Vì sao Nakamura viết nhiều như vậy?', options: ['亲戚朋友多', '她快考试了', '她喜欢写汉字'], answer: 0, explain: 'Nakamura nói: 没办法，亲戚朋友多，我整整写了一个小时呢。' },
        { q: 'Vì sao Mary khuyên Nakamura lát nữa hãy đi ăn?', options: ['Vì nhà ăn bây giờ rất đông, Mary vừa phải xếp hàng khoảng 10 phút.', 'Vì nhà ăn hết sủi cảo rồi.', 'Vì nhà ăn chưa mở cửa.'], answer: 0, explain: 'Mary nói: 现在食堂人很多，你一会儿再去吧。…… 我刚才去食堂吃饺子，差不多排了十分钟的队。' },
      ],
    },
  ],
  // Từ mới trang 208–209 (26 từ, không có từ con) và 专有名词 trang 209. 放假, 排队 sách không ghi từ loại.
  // 接: cột nghĩa tiếng Việt của sách in “đón, nhận”, còn cột tiếng Anh là “to answer the phone, to receive”;
  // ở đây thêm nghĩa dùng trong bài (你没接: bạn không nghe máy) trong ngoặc.
  vocab: [
    ['接', 'jiē', 'v.', 'tiếp', 'đón, nhận (trong bài: nghe máy — 你没接)'],
    ['电', 'diàn', 'n.', 'điện', 'điện'],
    ['用功', 'yònggōng', 'adj.', 'dụng công', 'chăm chỉ, chịu khó'],
    ['快', 'kuài', 'adv.', 'khoái', 'sắp'],
    ['基础', 'jīchǔ', 'n.', 'cơ sở', 'cơ sở, nền tảng'],
    ['只好', 'zhǐhǎo', 'adv.', 'chỉ hảo', 'đành phải'],
    ['更', 'gèng', 'adv.', 'canh', 'càng, hơn nữa'],
    ['努力', 'nǔlì', 'adj.', 'nỗ lực', 'nỗ lực, cố gắng'],
    ['快要', 'kuàiyào', 'adv.', 'khoái yếu', 'sắp'],
    ['放假', 'fàng jià', '', 'phóng giả', 'nghỉ, nghỉ phép'],
    ['假期', 'jiàqī', 'n.', 'giả kỳ', 'kỳ nghỉ'],
    ['旅行', 'lǚxíng', 'v.', 'lữ hành', 'du lịch'],
    ['决定', 'juédìng', 'v.', 'quyết định', 'quyết định'],
    ['可能', 'kěnéng', 'aux.', 'khả năng', 'có thể, khả năng'],
    ['出发', 'chūfā', 'v.', 'xuất phát', 'xuất phát'],
    ['考虑', 'kǎolǜ', 'v.', 'khảo lự', 'suy nghĩ'],
    ['明信片', 'míngxìnpiàn', 'n.', 'minh tín phiến', 'bưu thiếp'],
    ['新年', 'xīnnián', 'n.', 'tân niên', 'năm mới'],
    ['寄', 'jì', 'v.', 'ký', 'gửi'],
    ['贺卡', 'hèkǎ', 'n.', 'hạ ca', 'thiệp chúc mừng'],
    ['办法', 'bànfǎ', 'n.', 'biện pháp', 'biện pháp'],
    ['亲戚', 'qīnqi', 'n.', 'thân thích', 'người thân'],
    ['整整', 'zhěngzhěng', 'adv.', 'chỉnh chỉnh', 'trọn, tròn'],
    ['再', 'zài', 'adv.', 'tái', 'lại (sau đó)'],
    ['刚才', 'gāngcái', 'n.', 'cương tài', 'vừa mới, ban nãy'],
    ['排队', 'pái duì', '', 'bài đội', 'xếp hàng'],
  ],
  names: [
    ['东北', 'Dōngběi', 'Đông Bắc (Trung Quốc)'],
    ['圣诞节', 'Shèngdàn Jié', 'Lễ Giáng Sinh'],
  ],
  // Bài này không có 注释 (chú thích). Điểm ngữ pháp theo đúng sách (trang 209–210). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn
  // (câu ● trích bài khóa dùng bản dịch cuối sách).
  notes: [],
  grammar: [
    {
      zh: '快 / 要 / 快要……了',
      title: 'Sắp... rồi',
      key: [
        ['快考试了。', 'Kuài kǎo shì le.', 'Sắp thi rồi.'],
        ['新年也要来了。', 'Xīnnián yě yào lái le.', 'Năm mới cũng sắp đến.'],
        ['快要放假了。', 'Kuàiyào fàng jià le.', 'Sắp được nghỉ rồi.'],
      ],
      note: 'Cả 3 cấu trúc này đều dùng để chỉ sự kiện hoặc động tác sắp xảy ra.',
      ex: [
        ['快考试了，我得努力学习了。', 'Kuài kǎo shì le, wǒ děi nǔlì xuéxí le.', 'Sắp thi rồi, tôi phải chăm chỉ học hành thôi.'],
        ['新年要到了，我要给朋友寄贺卡了。', 'Xīnnián yào dào le, wǒ yào gěi péngyou jì hèkǎ le.', 'Sắp đến năm mới rồi, tôi phải gửi thiệp chúc mừng cho bạn bè.'],
        ['快要放假了，我们打算去旅行。', 'Kuàiyào fàng jià le, wǒmen dǎsuàn qù lǚxíng.', 'Sắp được nghỉ rồi, chúng tôi định đi du lịch.'],
      ],
      tip: 'Cả ba mẫu đều nghĩa là “sắp… rồi”, và cuối câu phải có “了”: nói 快考试了, không nói 快考试. Ở giữa thường là động từ hoặc cụm động từ (快考试了, 要来了, 快要放假了); “快” còn đứng được ngay trước từ chỉ thời gian, số lượng: 快十二点了 (sắp 12 giờ rồi), 来中国快半年了 (đến Trung Quốc sắp được nửa năm rồi). Khi phía trước có từ chỉ thời gian cụ thể (明天, 下个月…) thì dùng “要……了” hoặc “就要……了”, không dùng “快……了”, “快要……了”: 明天就要考试了 (không nói 明天快要考试了). Đừng nhầm “快” (sắp) ở đây với tính từ “快” (nhanh) trong 快一点儿; “要” ở đây cũng không có nghĩa là “muốn”.',
    },
    {
      zh: '只好',
      title: 'Đành phải',
      key: [['我基础不好，只好更努力了。', 'Wǒ jīchǔ bù hǎo, zhǐhǎo gèng nǔlì le.', 'Nền tảng của tôi không tốt, đành phải nỗ lực hơn.']],
      note: 'Biểu thị không có cách nào khác.',
      ex: [
        ['下雨了，不能出去玩儿，我只好在房间里看电视。', 'Xià yǔ le, bù néng chūqu wánr, wǒ zhǐhǎo zài fángjiān li kàn diànshì.', 'Trời mưa rồi, không ra ngoài chơi được, tôi đành ở trong phòng xem ti vi.'],
        ['没有饺子了，我只好吃面条儿。', 'Méiyǒu jiǎozi le, wǒ zhǐhǎo chī miàntiáor.', 'Hết sủi cảo rồi, tôi đành ăn mì.'],
        ['我感冒了，头疼，发烧，只好请假了。', 'Wǒ gǎnmào le, tóu téng, fā shāo, zhǐhǎo qǐng jià le.', 'Tôi bị cảm, đau đầu, sốt, đành phải xin nghỉ.'],
      ],
      tip: '“只好” là phó từ, đứng sau chủ ngữ, trước động từ: 我只好吃面条儿 (chủ ngữ có thể lược đi: 只好请假了). Vế trước thường nêu hoàn cảnh, lý do (下雨了, 没有饺子了, 我感冒了); vế sau dùng “只好” nói việc buộc phải làm dù không muốn — tiếng Việt là “đành (phải)”. So với “得” (děi, phải — bài 18), “只好” nhấn mạnh hơn ý không còn cách nào khác.',
    },
    {
      zh: '可能',
      title: 'Có thể, có lẽ',
      key: [['还没决定，可能去东北。', 'Hái méi juédìng, kěnéng qù Dōngběi.', 'Vẫn chưa quyết định, có thể đi Đông Bắc.']],
      note: 'Biểu thị khả năng có thể xảy ra.',
      ex: [
        ['我们可能下个周末出发。', 'Wǒmen kěnéng xià ge zhōumò chūfā.', 'Có lẽ cuối tuần sau chúng tôi xuất phát.'],
        ['他可能病了，所以没来上课。', 'Tā kěnéng bìng le, suǒyǐ méi lái shàng kè.', 'Có lẽ anh ấy bị ốm, cho nên không đến lớp.'],
        ['周末可能下雨，我们别出去了吧。', 'Zhōumò kěnéng xià yǔ, wǒmen bié chūqu le ba.', 'Cuối tuần có thể trời mưa, chúng ta đừng ra ngoài nữa nhé.'],
      ],
      tip: '“可能” (có lẽ, có thể) dùng để phỏng đoán, chưa chắc chắn. Thường đứng sau chủ ngữ, trước động từ (他可能病了); cũng có thể đứng đầu câu (可能他病了). Phủ định là “可能不 / 可能没”: 他可能不来了 (có lẽ anh ấy không đến nữa). Khi trả lời ngắn có thể chỉ nói “可能 + từ chỉ thời gian / địa điểm”, như bài khóa: 可能下个周末。 Phân biệt với “能” (bài 22): “能” là có năng lực, có điều kiện làm được (大卫病了，不能上课), còn “可能” là đoán việc có thể xảy ra.',
    },
    {
      zh: '再',
      title: 'sau đó',
      key: [['现在食堂人很多，你一会儿再去吧。', 'Xiànzài shítáng rén hěn duō, nǐ yíhuìr zài qù ba.', 'Nhà ăn giờ đang rất đông, lát nữa bạn hãy đi.']],
      pattern: '时间 + 再 + V',
      note: '“Thời gian + 再 + động từ” biểu thị một hành động xảy ra sau một hành động khác.',
      ex: [
        ['我现在还不去，半个小时以后再去。', 'Wǒ xiànzài hái bú qù, bàn ge xiǎoshí yǐhòu zài qù.', 'Bây giờ tôi chưa đi, nửa tiếng nữa rồi hãy đi.'],
        ['现在别吃，大家都来了再一起吃。', 'Xiànzài bié chī, dàjiā dōu lái le zài yìqǐ chī.', 'Bây giờ đừng ăn, mọi người đến đủ rồi hãy cùng ăn.'],
        ['现在不能睡觉，做完作业再睡。', 'Xiànzài bù néng shuì jiào, zuòwán zuòyè zài shuì.', 'Bây giờ chưa được ngủ, làm xong bài tập rồi hãy ngủ. (做完 zuòwán: làm xong)'],
      ],
      tip: '“再” ở đây không có nghĩa là “lại, lần nữa” mà là “rồi mới / hãy”: đợi đến lúc đó, hoặc làm xong việc kia, mới làm việc này. “再” đứng ngay trước động từ, sau từ chỉ thời gian (一会儿再去, 半个小时以后再去) hoặc sau vế nói việc phải làm trước (做完作业再睡). Mẫu này nói về việc chưa xảy ra; đừng nhầm với “又” (bài 21) dùng cho việc lặp lại đã xảy ra (他今天又迟到了).',
    },
  ],
  // Sách không có phần 朗读 từ / âm tiết ở bài này. `sounds` lấy một số từ trong hai bài thơ (trang 211),
  // chỉ dùng cho phần luyện nghe mở rộng; phiên âm như sách in trong bài thơ, nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['chùchù', '处处', 'khắp nơi'], ['tí niǎo', '啼鸟', 'chim hót'], ['fēngyǔ', '风雨', 'gió mưa'], ['duōshǎo', '多少', 'bao nhiêu'],
      ['míng yuè', '明月', 'trăng sáng'], ['jǔ tóu', '举头', 'ngẩng đầu'], ['dī tóu', '低头', 'cúi đầu'], ['gùxiāng', '故乡', 'quê hương, quê nhà'],
    ],
  },
  // 替换练习 trang 211: phần in màu (放假 / 假期去旅行) là phần thay thế; giữ đúng thứ tự in.
  subs: [
    {
      lines: ['快要{0}了，我们打算{1}。'],
      rows: [['放假', '假期去旅行'], ['考试', '在宿舍学习'], ['到冬天', '去商店买衣服'], ['到周末', '去跳舞'], ['吃饭', '去食堂吃面条儿']],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 211,
      parts: [
        // 朗读下列古诗 trang 211: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn (dịch sát nghĩa).
        {
          zh: '朗读下列古诗（一）', vi: 'Đọc thành tiếng các bài thơ sau (1)', kind: 'read',
          sentences: [
            ['春眠不觉晓，', 'Chūn mián bù jué xiǎo,', 'Giấc xuân say, không biết trời đã sáng,'],
            ['处处闻啼鸟。', 'Chùchù wén tí niǎo.', 'khắp nơi nghe tiếng chim hót.'],
            ['夜来风雨声，', 'Yè lái fēngyǔ shēng,', 'Đêm qua có tiếng gió mưa,'],
            ['花落知多少。', 'Huā luò zhī duōshǎo.', 'chẳng biết hoa rụng bao nhiêu.'],
          ],
        },
        {
          zh: '朗读下列古诗（二）', vi: 'Đọc thành tiếng các bài thơ sau (2)', kind: 'read',
          sentences: [
            ['床前明月光，', 'Chuáng qián míng yuè guāng,', 'Trước giường ánh trăng sáng,'],
            ['疑是地上霜。', 'Yí shì dì shàng shuāng.', 'ngỡ là sương trên mặt đất.'],
            ['举头望明月，', 'Jǔ tóu wàng míng yuè,', 'Ngẩng đầu ngắm trăng sáng,'],
            ['低头思故乡。', 'Dī tóu sī gùxiāng.', 'cúi đầu nhớ quê nhà.'],
          ],
        },
      ],
      note: 'Sách in hai bài thơ dưới cùng một tiêu đề “朗读下列古诗”, đánh số (一), (二). Ghi chú thêm (ngoài sách): (一) là bài 《春晓》 (Xuân hiểu – Sáng xuân) của Mạnh Hạo Nhiên, (二) là bài 《静夜思》 (Tĩnh dạ tứ – Nỗi nhớ trong đêm thanh) của Lý Bạch, hai bài thơ Đường quen thuộc với mọi người Trung Quốc; mỗi bài 4 câu, mỗi câu 5 chữ. Khi đọc, ngắt nhịp 2 – 3: 春眠 / 不觉晓, 床前 / 明月光.',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 211, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 211, sets: ['fill'] },
    {
      n: '四', zh: '用“只好”改写句子', vi: 'Dùng “只好” viết lại câu', page: 212, sets: ['zhihao'],
      note: 'Sách để trống một dòng dưới mỗi câu để viết lại. Ở đây vế đầu (hoàn cảnh, lý do) được in sẵn, bạn chỉ cần sắp xếp vế sau có dùng “只好”.',
    },
    { n: '五', zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', page: 212, kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 用功 · 旅行 · 考虑 · 排队 · 刚才 · 更',
      type: 'fill',
      items: [
        { group: '1', q: '___说话的那个人是谁？', options: BANK, answer: '刚才', vi: 'Người vừa nói chuyện lúc nãy là ai?', explain: '“刚才” (vừa mới, ban nãy) là danh từ chỉ thời gian: 刚才说话的那个人 = người vừa nói lúc nãy. Bài khóa: 我刚才去食堂吃饺子。' },
        { group: '2', q: '我正在___这个问题。', options: BANK, answer: '考虑', vi: 'Tôi đang suy nghĩ về vấn đề này.', explain: '“正在 + V” = đang làm gì (bài 12). 考虑这个问题: cân nhắc, suy nghĩ về vấn đề này.' },
        { group: '3', q: '夏天去东北___的人很多，冬天的时候人……多。', options: BANK, answer: '旅行', vi: 'Mùa hè có rất nhiều người đi du lịch Đông Bắc…', explain: '“去 + nơi chốn + 旅行” = đi du lịch ở đâu; 去东北旅行的人 = những người đi du lịch Đông Bắc.' },
        { group: '3', q: '夏天去东北旅行的人很多，冬天的时候人___多。', options: BANK, answer: '更', vi: 'Mùa hè có rất nhiều người đi du lịch Đông Bắc, mùa đông người còn đông hơn.', explain: '“更” (càng, hơn nữa) đứng trước tính từ để so sánh với điều vừa nói: 更多 = còn nhiều hơn. Bài khóa: 只好更努力了。' },
        { group: '4', q: '请___上公共汽车。', options: BANK, answer: '排队', vi: 'Xin hãy xếp hàng lên xe buýt.', explain: '“请 + V”: lời đề nghị lịch sự. 排队上车 = xếp hàng lên xe (hai động từ nối tiếp, bài 13).' },
        { group: '5', q: '玛丽是一个很___的学生，她每天都去图书馆学习。', options: BANK, answer: '用功', vi: 'Mary là một học sinh rất chăm chỉ, ngày nào cô ấy cũng đến thư viện học.', explain: '“用功” là tính từ: 很用功 = rất chăm chỉ. Bài khóa: 你真用功！' },
      ],
    },
    {
      id: 'zhihao',
      title: 'Dùng “只好” viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 没有公共汽车，也没有出租汽车，我走路（zǒu lù, đi bộ）回学校。', prefix: '没有公共汽车，也没有出租汽车，', tiles: ['我', '只好', '走路', '回', '学校'], answers: ['我只好走路回学校'], end: '。', vi: 'Không có xe buýt, cũng không có taxi, tôi đành đi bộ về trường.', explain: '“只好” đứng sau chủ ngữ “我”, trước động từ “走路”.' },
        { prompt: '2. 没有时间了，我不吃早饭了。', prefix: '没有时间了，', tiles: ['我', '只好', '不', '吃', '早饭', '了'], answers: ['我只好不吃早饭了'], end: '。', vi: 'Không còn thời gian nữa, tôi đành không ăn sáng.', explain: '“只好” đứng trước cả phần phủ định “不吃早饭了”. Vế đầu “没有时间了” là mẫu “没 + NP + 了” (bài 25).' },
        { prompt: '3. 没有衣服了，我去商店买新的。', prefix: '没有衣服了，', tiles: ['我', '只好', '去', '商店', '买', '新的'], answers: ['我只好去商店买新的'], end: '。', vi: 'Hết quần áo rồi, tôi đành đi cửa hàng mua cái mới.', explain: '“只好” đứng trước cụm động từ “去商店买新的”. “新的” là cụm chữ “的” (bài 14): cái mới.' },
        { prompt: '4. 太困了，我喝了一杯咖啡。', prefix: '太困了，', tiles: ['我', '只好', '喝了', '一杯', '咖啡'], answers: ['我只好喝了一杯咖啡'], end: '。', vi: 'Buồn ngủ quá, tôi đành uống một cốc cà phê. (困 kùn: buồn ngủ)', explain: '“只好” đứng trước động từ “喝”; “了” vẫn đứng ngay sau động từ (V + 了 + số lượng từ + NP, bài 21).' },
        { prompt: '5. 要考试了，我要背很多生词。', prefix: '要考试了，', tiles: ['我', '只好', '背', '很多', '生词'], answers: ['我只好背很多生词'], end: '。', vi: 'Sắp thi rồi, tôi đành phải học thuộc rất nhiều từ mới. (背 bèi: học thuộc)', explain: '“只好” thay cho “要” (phải) của câu gốc, không cần nói “只好要背”. Vế đầu “要考试了” là mẫu “要……了” (sắp… rồi) của bài này.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: 快 / 要 / 快要……了 · 只好 · 可能 · 再',
      type: 'mcq',
      items: [
        { q: '___考试了，我得努力学习了。', options: ['快', '再', '只好'], answer: 0, say: '快考试了，我得努力学习了。', vi: 'Sắp thi rồi, tôi phải chăm chỉ học hành thôi.', explain: '“快……了”: sắp… rồi.' },
        { q: '圣诞节快到___，新年也要来了。', options: ['了', '吗', '呢'], answer: 0, say: '圣诞节快到了，新年也要来了。', vi: 'Sắp đến Giáng Sinh rồi, năm mới cũng sắp đến.', explain: '“快……了”, “要……了” cuối câu phải có “了”.' },
        { q: 'Chọn câu đúng: “Ngày mai thi rồi.”', options: ['明天就要考试了。', '明天快要考试了。', '明天快考试了。'], answer: 0, say: '明天就要考试了。', explain: 'Khi có từ chỉ thời gian cụ thể (明天) thì dùng “(就)要……了”, không dùng “快……了”, “快要……了”.' },
        { q: 'A：你来中国多长时间了？\nB：___半年了。', options: ['快', '再', '只好'], answer: 0, say: '快半年了。', vi: 'Bạn đến Trung Quốc bao lâu rồi? — Sắp được nửa năm rồi.', explain: '“快” đứng được ngay trước từ chỉ thời gian, số lượng: 快半年了, 快十二点了.' },
        { q: '没有饺子了，我___吃面条儿。', options: ['只好', '可能', '再'], answer: 0, say: '没有饺子了，我只好吃面条儿。', vi: 'Hết sủi cảo rồi, tôi đành ăn mì.', explain: '“只好”: không có cách nào khác, đành phải.' },
        { q: 'Chọn câu đúng: “Tôi bị cảm, đành phải xin nghỉ.”', options: ['我感冒了，只好请假了。', '我感冒了，请假只好了。', '我只好感冒了，请假了。'], answer: 0, say: '我感冒了，只好请假了。', explain: '“只好” đứng trước động từ chỉ việc buộc phải làm (请假); vế trước nêu lý do (感冒了).' },
        { q: 'A：你们打算去哪儿旅行？\nB：还没决定，___去东北。', options: ['可能', '只好', '再'], answer: 0, say: '还没决定，可能去东北。', vi: 'Các bạn định đi du lịch ở đâu? — Vẫn chưa quyết định, có thể đi Đông Bắc.', explain: 'Chưa quyết định nên chỉ là phỏng đoán → “可能”.' },
        { q: '他___病了，所以没来上课。', options: ['可能', '再', '快'], answer: 0, say: '他可能病了，所以没来上课。', vi: 'Có lẽ anh ấy bị ốm, cho nên không đến lớp.', explain: '“可能” biểu thị khả năng, phỏng đoán chưa chắc chắn.' },
        { q: '现在食堂人很多，你一会儿___去吧。', options: ['再', '又', '快'], answer: 0, say: '现在食堂人很多，你一会儿再去吧。', vi: 'Nhà ăn giờ đang rất đông, lát nữa bạn hãy đi.', explain: '“Thời gian + 再 + V”: để lúc đó rồi mới làm. “又” dùng cho việc lặp lại đã xảy ra (bài 21).' },
        { q: '现在不能睡觉，做完作业___睡。', options: ['再', '又', '可能'], answer: 0, say: '现在不能睡觉，做完作业再睡。', vi: 'Bây giờ chưa được ngủ, làm xong bài tập rồi hãy ngủ.', explain: '“再” đứng sau vế nói việc phải làm trước (做完作业), trước động từ (睡).' },
        { q: 'Chọn câu đúng: “Bây giờ tôi chưa đi, nửa tiếng nữa rồi hãy đi.”', options: ['我现在还不去，半个小时以后再去。', '我现在还不去，半个小时以后去再。', '我现在还不去，再半个小时以后又去。'], answer: 0, say: '我现在还不去，半个小时以后再去。', explain: '“再” đứng ngay trước động từ, sau từ chỉ thời gian: 半个小时以后再去.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: câu trong bài khóa',
      type: 'order',
      items: [
        { prompt: 'Sắp thi rồi, nền tảng của tôi không tốt, đành phải nỗ lực hơn.', tiles: ['快', '考试了', '我', '基础', '不好', '只好', '更', '努力了'], answers: ['快考试了，我基础不好，只好更努力了'], end: '。', vi: 'Sắp thi rồi, nền tảng của tôi không tốt, đành phải nỗ lực hơn.' },
        { prompt: 'Tôi đi thư viện, ở đó đọc sách cả buổi sáng.', tiles: ['我', '去', '图书馆了', '在那儿', '看了', '一个上午', '书'], answers: ['我去图书馆了，在那儿看了一个上午书'], end: '。', vi: 'Tôi đi thư viện, ở đó đọc sách cả buổi sáng.', explain: 'V + 了 + từ chỉ thời gian + NP (bài 23): 看了一个上午书.' },
        { prompt: 'Sắp được nghỉ rồi, chúng tôi dự định kỳ nghỉ đi du lịch.', tiles: ['快要', '放假', '了', '我们', '打算', '假期', '去', '旅行'], answers: ['快要放假了，我们打算假期去旅行'], end: '。', vi: 'Sắp được nghỉ rồi, chúng tôi dự định kỳ nghỉ đi du lịch.' },
        { prompt: 'Vẫn chưa quyết định, có thể đi Đông Bắc.', tiles: ['还', '没', '决定', '可能', '去', '东北'], answers: ['还没决定，可能去东北'], end: '。', vi: 'Vẫn chưa quyết định, có thể đi Đông Bắc.' },
        { prompt: 'Sắp đến Giáng Sinh rồi, năm mới cũng sắp đến.', tiles: ['圣诞节', '快', '到了', '新年', '也', '要', '来了'], answers: ['圣诞节快到了，新年也要来了'], end: '。', vi: 'Sắp đến Giáng Sinh rồi, năm mới cũng sắp đến.' },
        { prompt: 'Tôi viết tròn một tiếng đồng hồ rồi đấy.', tiles: ['我', '整整', '写了', '一个', '小时', '呢'], answers: ['我整整写了一个小时呢'], end: '。', vi: 'Tôi viết tròn một tiếng đồng hồ rồi đấy.', explain: '“整整” (trọn, tròn) đứng trước động từ, nhấn mạnh thời gian dài.' },
        { prompt: 'Nhà ăn giờ đang rất đông, lát nữa bạn hãy đi.', tiles: ['现在', '食堂', '人', '很多', '你', '一会儿', '再', '去吧'], answers: ['现在食堂人很多，你一会儿再去吧'], end: '。', vi: 'Nhà ăn giờ đang rất đông, lát nữa bạn hãy đi.' },
        { prompt: 'Tôi vừa đi nhà ăn ăn sủi cảo, xếp hàng khoảng 10 phút.', tiles: ['我', '刚才', '去食堂', '吃饺子', '差不多', '排了', '十分钟的', '队'], answers: ['我刚才去食堂吃饺子，差不多排了十分钟的队'], end: '。', vi: 'Tôi vừa đi nhà ăn ăn sủi cảo, xếp hàng khoảng 10 phút.', explain: '排队 là động từ li hợp: thời lượng chen vào giữa — 排了十分钟的队.' },
      ],
    },
  ],
  write: '书考试更放想写快来再',
}
