// Bài 29 · 我们已经买好票了 · Chúng tôi đã mua được vé rồi

const BANK = ['糟糕', '谦虚', '另外', '终于', '补', '开玩笑']
const MODAL = ['会', '可以', '应该', '可能', '能']

export default {
  n: 29,
  goal: 'Hỏi và kể chuyện thi cử (thi xong chưa, thi thế nào), chuyện mua vé tàu cao tốc đi du lịch, nhận lời mời dự liên hoan; dùng bổ ngữ kết quả “完 / 好 / 到” (考完, 买好, 买到) và phủ định “没 + động từ + 完 / 好 / 到”; dùng “会” (2) để phán đoán việc sắp xảy ra (也许会……, 明天会下雪吗？).',
  // Bài khóa trang 226–227; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 252).
  // Bản dịch của sách gọi 大卫 là “David”; ở đây viết “Đại Vệ” cho thống nhất với các bài trước.
  // Câu 10: phiên âm sách in “Hā’ ěrbīn” (có khoảng trắng sau dấu nháy); ở đây viết liền “Hā’ěrbīn”.
  dialogs: [
    {
      scene: 'Thi xong, Lý Quân hỏi Đại Vệ thi thế nào và chuyện đi du lịch Cáp Nhĩ Tân; Lý Quân mời Đại Vệ dự buổi liên hoan của khoa vào thứ bảy.',
      lines: [
        ['李军', '大卫，今天全部考完了吧？', 'Dàwèi, jīntiān quánbù kǎowán le ba?', 'Đại Vệ, hôm nay thi xong hết rồi chứ?'],
        ['大卫', '考了三天，终于考完了。', 'Kǎo le sān tiān, zhōngyú kǎowán le.', 'Thi 3 ngày rồi, cuối cùng cũng thi xong rồi.'],
        ['李军', '考得怎么样？', 'Kǎo de zěnmeyàng?', 'Thi cử thế nào?'],
        ['大卫', '别提了，考得糟糕极了，特别是声调和汉字，错得比较多。', 'Biétí le, kǎo de zāogāo jí le, tèbié shì shēngdiào hé Hànzì, cuò de bǐjiào duō.', 'Đừng nhắc đến nữa, tôi thi chán cực kỳ, đặc biệt là thanh điệu và chữ Hán, sai tương đối nhiều.'],
        ['李军', '你太谦虚了吧？平时我看你说得挺不错的。', 'Nǐ tài qiānxū le ba? Píngshí wǒ kàn nǐ shuō de tǐng búcuò de.', 'Bạn khiêm tốn quá à? Bình thường tôi thấy bạn nói rất tốt mà.'],
        ['大卫', '你不是拿我开玩笑吧？', 'Nǐ bú shì ná wǒ kāi wánxiào ba?', 'Bạn không phải lấy tôi làm trò đùa đấy chứ?'],
        ['李军', '不会。你什么时候去旅行？', 'Bú huì. Nǐ shénme shíhou qù lǚxíng?', 'Không hề, khi nào bạn đi du lịch?'],
        ['大卫', '星期日出发。', 'Xīngqīrì chūfā.', 'Chủ nhật xuất phát.'],
        ['李军', '决定去哪儿了吗？', 'Juédìng qù nǎr le ma?', 'Quyết định đi đâu rồi chứ?'],
        ['大卫', '决定了，去哈尔滨。', 'Juédìng le, qù Hā’ěrbīn.', 'Quyết định rồi, đi Cáp Nhĩ Tân.'],
        ['李军', '你们怎么去？坐高铁去吗？', 'Nǐmen zěnme qù? Zuò gāotiě qù ma?', 'Các bạn định đi thế nào? Đi tàu cao tốc à?'],
        ['大卫', '对，我们已经买好票了，不过只买到三张二等座的票，另外一张是一等座的票。', 'Duì, wǒmen yǐjīng mǎihǎo piào le, búguò zhǐ mǎidào sān zhāng èrděngzuò de piào, lìngwài yì zhāng shì yīděngzuò de piào.', 'Đúng, chúng tôi đã mua được vé rồi, nhưng chỉ mua được ba vé hạng hai, một vé hạng nhất.'],
        ['李军', '对了，这个星期六我们系里有一个联欢晚会，你能来吗？', 'Duì le, zhège xīngqīliù wǒmen xì li yǒu yí ge liánhuān wǎnhuì, nǐ néng lái ma?', 'Đúng rồi, thứ bảy tuần này khoa chúng tôi có buổi liên hoan, bạn có thể đến không?'],
        ['大卫', '我们星期日下午出发，应该没问题。去参加中国学生的晚会，要准备什么东西？', 'Wǒmen xīngqīrì xiàwǔ chūfā, yīnggāi méi wèntí. Qù cānjiā Zhōngguó xuésheng de wǎnhuì, yào zhǔnbèi shénme dōngxi?', 'Chúng tôi chiều chủ nhật xuất phát, nên không vấn đề gì. Đi tham gia buổi liên hoan của học sinh Trung Quốc, cần chuẩn bị thứ gì?'],
        ['李军', '不用准备。不过，也许会让你表演一个节目。', 'Búyòng zhǔnbèi. Búguò, yěxǔ huì ràng nǐ biǎoyǎn yí ge jiémù.', 'Không cần chuẩn bị gì. Nhưng có lẽ sẽ để bạn biểu diễn một tiết mục.'],
        ['大卫', '这个……', 'Zhège……', 'Cái này...'],
      ],
      questions: [
        { q: '大卫考得怎么样？', vi: 'Đại Vệ thi thế nào?', options: ['他说考得很糟糕，声调和汉字错得比较多。', '他说考得挺不错的。', '他还没考完。'], answer: 0, explain: 'Đại Vệ nói: 别提了，考得糟糕极了，特别是声调和汉字，错得比较多。 Còn Lý Quân thì cho rằng Đại Vệ khiêm tốn quá.' },
        { q: 'Đại Vệ và các bạn mua được những vé tàu cao tốc nào?', options: ['Ba vé hạng hai và một vé hạng nhất.', 'Bốn vé hạng hai.', 'Ba vé hạng nhất và một vé hạng hai.'], answer: 0, explain: 'Đại Vệ nói: 只买到三张二等座的票，另外一张是一等座的票。' },
        { q: '这个星期六大卫能去参加联欢晚会吗？', vi: 'Thứ bảy tuần này Đại Vệ có thể đi dự buổi liên hoan không?', options: ['能，他们星期日下午才出发。', '不能，他星期六出发去哈尔滨。', '不能，他要准备考试。'], answer: 0, explain: 'Đại Vệ nói: 我们星期日下午出发，应该没问题。' },
      ],
    },
  ],
  // Từ mới trang 227–228 (20 từ; “提” in dưới “别提”, “玩笑” in dưới “开玩笑”, giữ đúng thứ tự sách). Bài này không có 专有名词 và không có 注释.
  // 开玩笑 sách không ghi từ loại. 这个: cột Hán Việt sách in “giá cá”, giữ như sách; cột nghĩa tiếng Việt sách in “cái này, điều này”,
  // cột tiếng Anh ghi là từ đệm khi ngập ngừng (well..., uh...) — ở đây thêm trong ngoặc cách dùng trong bài khóa.
  vocab: [
    ['全部', 'quánbù', 'n.', 'toàn bộ', 'toàn bộ, tất cả'],
    ['终于', 'zhōngyú', 'adv.', 'chung vu', 'cuối cùng'],
    ['别提', 'biétí', 'v.', 'biệt đề', 'miễn bàn, đừng nhắc tới'],
    ['提', 'tí', 'v.', 'đề', 'xách, nhắc, cầm'],
    ['糟糕', 'zāogāo', 'adj.', 'tao cao', 'hỏng, gay go'],
    ['声调', 'shēngdiào', 'n.', 'thanh điệu', 'thanh điệu'],
    ['错', 'cuò', 'adj.', 'thác', 'sai, nhầm'],
    ['谦虚', 'qiānxū', 'adj.', 'khiêm tốn', 'khiêm tốn'],
    ['拿', 'ná', 'v.', 'nã', 'cầm, nắm'],
    ['开玩笑', 'kāi wánxiào', '', 'khai ngoạn tiếu', 'nói đùa, trêu đùa'],
    ['玩笑', 'wánxiào', 'n.', 'ngoạn tiếu', 'vui đùa, trò đùa'],
    ['高铁', 'gāotiě', 'n.', 'cao thiết', 'đường sắt cao tốc'],
    ['票', 'piào', 'n.', 'phiếu', 'vé, phiếu'],
    ['张', 'zhāng', 'mw.', 'trương', 'tờ, tấm (lượng từ)'],
    ['二等座', 'èrděngzuò', 'n.', 'nhị đẳng tọa', 'vé hạng hai'],
    ['另外', 'lìngwài', 'pron./adv.', 'lánh ngoại', 'ngoài ra'],
    ['一等座', 'yīděngzuò', 'n.', 'nhất đẳng tọa', 'vé hạng nhất'],
    ['联欢', 'liánhuān', 'v.', 'liên hoan', 'liên hoan'],
    ['晚会', 'wǎnhuì', 'n.', 'vãn hội', 'buổi dạ hội'],
    ['表演', 'biǎoyǎn', 'v.', 'biểu diễn', 'biểu diễn'],
    ['节目', 'jiémù', 'n.', 'tiết mục', 'tiết mục'],
    ['这个', 'zhège', 'pron.', 'giá cá', 'cái này, điều này (trong bài: “这个……” — từ đệm khi ngập ngừng, chưa biết nói sao)'],
  ],
  names: [],
  // Điểm ngữ pháp theo đúng sách (trang 228–230). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '结果补语（1）',
      title: 'Bổ ngữ kết quả (1)',
      // Sách chia điểm này thành 3 mục ●, mỗi mục có một câu trích bài khóa, lời giải thích và một bảng 2 cột 肯定式 (khẳng định) · 否定式 (phủ định).
      // Ở đây 3 câu trích bài khóa đặt chung ở đầu; mỗi mục là một phần (1)(2)(3); mỗi hàng của bảng là một ví dụ gồm câu khẳng định và câu phủ định (hai câu trong một hàng là hai câu riêng, không phải câu biến đổi).
      key: [
        ['今天全部考完了吧？', 'Jīntiān quánbù kǎowán le ba?', 'Hôm nay thi xong hết rồi chứ?'],
        ['我们已经买好票了。', 'Wǒmen yǐjīng mǎihǎo piào le.', 'Chúng tôi đã mua được vé rồi.'],
        ['（我）只买到三张二等座的票。', '(Wǒ) zhǐ mǎidào sān zhāng èrděngzuò de piào.', '(Tôi) chỉ mua được ba vé hạng hai.'],
      ],
      pattern: 'V + 完 / 好 / 到　·　Phủ định: 没 + V + 完 / 好 / 到',
      parts: [
        {
          zh: '“V + 完”表示动作结束，否定式是：没 + V + 完。',
          vi: '“Động từ + 完” biểu thị động tác đã kết thúc, hình thức phủ định là: 没 + động từ + 完',
          ex: [
            { ab: [['Khẳng định', '我们已经考完了。', 'Wǒmen yǐjīng kǎowán le.', 'Chúng tôi đã thi xong rồi.'], ['Phủ định', '他们还没考完。', 'Tāmen hái méi kǎowán.', 'Họ vẫn chưa thi xong.']] },
            { ab: [['Khẳng định', '我做完作业了。', 'Wǒ zuòwán zuòyè le.', 'Tôi làm xong bài tập rồi.'], ['Phủ định', '没做完作业，他不能去睡觉。', 'Méi zuòwán zuòyè, tā bù néng qù shuì jiào.', 'Chưa làm xong bài tập thì anh ấy không được đi ngủ.']] },
            { ab: [['Khẳng định', '我吃完饭就去上课。', 'Wǒ chīwán fàn jiù qù shàng kè.', 'Tôi ăn cơm xong là đi học ngay.'], ['Phủ định', '我还没吃完，可是没时间了，我不吃了。', 'Wǒ hái méi chīwán, kěshì méi shíjiān le, wǒ bù chī le.', 'Tôi vẫn chưa ăn xong, nhưng hết thời gian rồi, tôi không ăn nữa.']] },
            { ab: [['Khẳng định', '玛丽喝完咖啡了。', 'Mǎlì hēwán kāfēi le.', 'Mary uống xong cà phê rồi.'], ['Phủ định', '玛丽没喝完咖啡就走了。', 'Mǎlì méi hēwán kāfēi jiù zǒu le.', 'Mary chưa uống hết cà phê đã đi rồi.']] },
          ],
        },
        {
          zh: '“V + 好”表示动作行为结束或达到完善的地步，否定式是：没 + V + 好。',
          vi: '“Động từ + 好” biểu thị hành vi, động tác đã kết thúc hoặc đạt đến mức hoàn thiện, hình thức phủ định là: 没 + động từ + 好',
          ex: [
            { ab: [['Khẳng định', '大家准备好了吗？我们开始听写。', 'Dàjiā zhǔnbèi hǎo le ma? Wǒmen kāishǐ tīngxiě.', 'Mọi người chuẩn bị xong chưa? Chúng ta bắt đầu nghe viết.'], ['Phủ định', '老师等一下儿，我还没准备好。', 'Lǎoshī děng yíxiàr, wǒ hái méi zhǔnbèi hǎo.', 'Thầy đợi một chút, em vẫn chưa chuẩn bị xong.']] },
            { ab: [['Khẳng định', '谢谢，我吃好了。', 'Xièxie, wǒ chīhǎo le.', 'Cảm ơn, tôi ăn no rồi (ăn xong rồi).'], ['Phủ định', '吃得太快了，我没吃好。', 'Chī de tài kuài le, wǒ méi chīhǎo.', 'Ăn nhanh quá, tôi ăn chưa được no nê.']] },
            { ab: [['Khẳng định', '你的作业做好了吧？给老师吧。', 'Nǐ de zuòyè zuòhǎo le ba? Gěi lǎoshī ba.', 'Bài tập của em làm xong rồi chứ? Đưa cho thầy đi.'], ['Phủ định', '今天的作业还没做好。', 'Jīntiān de zuòyè hái méi zuòhǎo.', 'Bài tập hôm nay vẫn chưa làm xong.']] },
            { ab: [['Khẳng định', '我复习好了，没问题。', 'Wǒ fùxí hǎo le, méi wèntí.', 'Tôi ôn tập xong rồi, không vấn đề gì.'], ['Phủ định', '明天就考试了，我还没复习好。', 'Míngtiān jiù kǎo shì le, wǒ hái méi fùxí hǎo.', 'Ngày mai thi rồi, tôi vẫn chưa ôn tập xong.']] },
          ],
        },
        {
          zh: '“V + 到”表示动作行为有结果，否定式是：没 + V + 到。',
          vi: '“Động từ + 到” biểu thị hành vi, động tác đã có kết quả, hình thức phủ định là: 没 + động từ + 到',
          ex: [
            { ab: [['Khẳng định', '我收到了一封信。', 'Wǒ shōudào le yì fēng xìn.', 'Tôi nhận được một bức thư. (封 fēng: lượng từ của thư)'], ['Phủ định', '我没收到你的信，你寄了吗？', 'Wǒ méi shōudào nǐ de xìn, nǐ jì le ma?', 'Tôi không nhận được thư của bạn, bạn gửi chưa? (寄 jì: gửi)']] },
            { ab: [['Khẳng định', '我买到了一本好书。', 'Wǒ mǎidào le yì běn hǎo shū.', 'Tôi mua được một quyển sách hay.'], ['Phủ định', '那本书卖完了，我没买到。', 'Nà běn shū màiwán le, wǒ méi mǎidào.', 'Quyển sách đó bán hết rồi, tôi không mua được.']] },
            { ab: [['Khẳng định', '有人在叫你，听到了吗？', 'Yǒu rén zài jiào nǐ, tīngdào le ma?', 'Có người đang gọi bạn, nghe thấy không?'], ['Phủ định', '我没听到，他说什么了？', 'Wǒ méi tīngdào, tā shuō shénme le?', 'Tôi không nghe thấy, anh ấy nói gì vậy?']] },
            { ab: [['Khẳng định', '我在楼下看到了一条狗。', 'Wǒ zài lóu xià kàndào le yì tiáo gǒu.', 'Tôi nhìn thấy một con chó ở dưới nhà. (楼下 lóu xià: dưới tầng, dưới nhà; 条 tiáo: con; 狗 gǒu: chó)'], ['Phủ định', '是吗？我刚回来没看到。', 'Shì ma? Wǒ gāng huílai méi kàndào.', 'Vậy à? Tôi vừa về, không nhìn thấy.']] },
          ],
        },
      ],
      tip: 'Bổ ngữ kết quả đứng ngay sau động từ, cho biết kết quả của động tác: 考完 (thi xong), 买好 (mua xong, đã mua sẵn), 买到 (mua được). “了” và tân ngữ đứng sau bổ ngữ: 买好票了, 收到了一封信 (không nói 买票好了). Phủ định việc đã xảy ra dùng “没（有）” và bỏ “了”: 没考完, 还没准备好, 没买到. Phân biệt: “完” nhấn mạnh làm hết, xong; “好” nhấn mạnh làm xong và đạt yêu cầu, sẵn sàng (准备好了); “到” nhấn mạnh đạt được mục đích (买到 = mua được, 找到 = tìm thấy, 听到 = nghe thấy, 看到 = nhìn thấy, 收到 = nhận được).',
    },
    {
      zh: '会（2）',
      title: 'Sẽ / có thể',
      key: [['也许会让你表演一个节目。', 'Yěxǔ huì ràng nǐ biǎoyǎn yí ge jiémù.', 'Có lẽ sẽ để bạn biểu diễn một tiết mục.']],
      note: 'Được dùng để phán đoán những sự việc sắp xảy ra.',
      ex: [
        ['我有一本给留学生编的汉字故事书，借给你看看吧，也许会有帮助。', 'Wǒ yǒu yì běn gěi liúxuéshēng biān de Hànzì gùshi shū, jiè gěi nǐ kànkan ba, yěxǔ huì yǒu bāngzhù.', 'Tôi có một quyển sách truyện chữ Hán biên soạn cho du học sinh, cho bạn mượn xem nhé, có lẽ sẽ có ích. (编 biān: biên soạn; 故事 gùshi: câu chuyện; 帮助 bāngzhù: giúp đỡ)'],
        ['明天会下雪吗？', 'Míngtiān huì xià xuě ma?', 'Ngày mai liệu có tuyết rơi không?'],
        ['这么晚了，他可能不会来了。', 'Zhème wǎn le, tā kěnéng bú huì lái le.', 'Muộn thế này rồi, có lẽ anh ấy sẽ không đến nữa.'],
      ],
      tip: '“会” (2) đứng trước động từ, nói khả năng một việc sẽ xảy ra (phán đoán, dự đoán), thường dịch là “sẽ”, “có thể sẽ”; hay đi cùng “也许”, “可能” (có lẽ): 也许会有帮助, 可能不会来了. Phủ định: 不会 + động từ (sẽ không…), đọc “bú huì”. Khác với “会” (1) ở bài 17 chỉ năng lực học mà có: 我会说汉语 (tôi biết nói tiếng Trung). Câu trả lời “不会。” của Lý Quân (你不是拿我开玩笑吧？— 不会。) cũng là phán đoán: không có chuyện đó đâu.',
    },
  ],
  // Bài này không có phần 朗读 âm tiết (语音练习 chỉ có 朗读下列古诗), nên không có `sounds`.
  // 替换练习 trang 230–231
  subs: [
    {
      lines: ['我们已经{0}好{1}了。'],
      rows: [['买', '票'], ['准备', '节目'], ['买', '礼物'], ['做', '晚饭'], ['写', '信']],
      note: 'Sách chú thích: 信 (xìn): thư.',
    },
    {
      lines: ['{0}都{1}完了。'],
      rows: [['今天', '考'], ['作业', '写'], ['面包', '吃'], ['衣服', '洗'], ['书', '看']],
      note: 'Câu mẫu: 今天都考完了 (hôm nay thi xong hết rồi). Khi thay, chỗ đầu câu là đồ vật được nói tới: 作业都写完了 (bài tập viết xong hết rồi), 面包都吃完了 (bánh mì ăn hết rồi). 面包 miànbāo: bánh mì; 洗 xǐ: giặt.',
    },
    {
      lines: ['我只{0}到三{1}。'],
      rows: [['买', '张二等座的票'], ['找', '本书'], ['看', '辆自行车'], ['收', '张贺卡']],
      note: '找到: tìm được, tìm thấy; 看到: nhìn thấy; 收到: nhận được. 辆 liàng: chiếc (xe); 贺卡 hèkǎ: thiệp chúc mừng.',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 230,
      // 朗读下列古诗 trang 230: sách in phiên âm và chữ Hán, không dịch, không ghi tên bài thơ; nghĩa tiếng Việt do trang web soạn.
      parts: [
        {
          zh: '朗读下列古诗（一）', vi: 'Đọc thành tiếng các bài thơ sau (1)', kind: 'read',
          sentences: [
            ['向晚意不适，', 'Xiàng wǎn yì bú shì,', 'Chiều xuống, lòng chẳng vui,'],
            ['驱车登古原。', 'Qū chē dēng gǔ yuán.', 'đánh xe lên cánh đồng cổ trên cao.'],
            ['夕阳无限好，', 'Xīyáng wúxiàn hǎo,', 'Nắng chiều đẹp vô hạn,'],
            ['只是近黄昏。', 'Zhǐshì jìn huánghūn.', 'chỉ tiếc đã gần hoàng hôn.'],
          ],
        },
        {
          zh: '朗读下列古诗（二）', vi: 'Đọc thành tiếng các bài thơ sau (2)', kind: 'read',
          sentences: [
            ['江南好，', 'Jiāngnán hǎo,', 'Giang Nam đẹp,'],
            ['风景旧曾谙。', 'Fēngjǐng jiù céng ān.', 'phong cảnh xưa kia ta từng quen thuộc.'],
            ['日出江花红胜火，', 'Rì chū jiāng huā hóng shèng huǒ,', 'Mặt trời lên, hoa bên sông đỏ hơn lửa,'],
            ['春来江水绿如蓝，', 'Chūn lái jiāngshuǐ lǜ rú lán,', 'xuân về, nước sông xanh biếc như chàm,'],
            ['能不忆江南？', 'Néng bú yì Jiāngnán?', 'sao có thể không nhớ Giang Nam?'],
          ],
        },
      ],
      note: 'Ghi chú thêm (ngoài sách): bài (一) là “登乐游原” (Đăng Lạc Du nguyên) của Lý Thương Ẩn (李商隐), bài (二) là “忆江南” (Ức Giang Nam) của Bạch Cư Dị (白居易), đều là thơ đời Đường. Chú ý biến điệu của “不” trước thanh 4: 不适 bú shì, 不忆 bú yì.',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 230, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 231, sets: ['fill'] },
    {
      n: '四', zh: '辨析并选词填空', vi: 'Phân biệt và chọn từ điền vào chỗ trống', page: 231, sets: ['modal'],
      note: 'Sách không in đáp án. Câu nào có nhiều từ điền được thì các đáp án khác cũng được chấm đúng (xem giải thích sau khi làm).',
    },
    {
      n: '五', zh: '回答下列问题', vi: 'Trả lời câu hỏi', page: 231, kind: 'speak',
      note: 'Sách để ô trống cho người học tự viết câu trả lời (câu 6–8 in ở trang 232). 明信片 míngxìnpiàn: bưu thiếp; 词典 cídiǎn: từ điển; 贺卡 hèkǎ: thiệp chúc mừng.',
      tip: 'Trả lời bằng câu đầy đủ, dùng bổ ngữ kết quả 完 / 好 / 到 giống câu hỏi. Khẳng định: động từ + 完 / 好 / 到 (+ tân ngữ) + 了; phủ định: 没（有）/ 还没 + động từ + 完 / 好 / 到 (không có “了”). Sau đó mở câu gợi ý để so.',
      prompts: [
        ['你吃完饭了吗？', 'Nǐ chīwán fàn le ma?', 'Bạn ăn cơm xong chưa?'],
        ['你做完作业了吗？', 'Nǐ zuòwán zuòyè le ma?', 'Bạn làm xong bài tập chưa?'],
        ['你什么时候考完试？', 'Nǐ shénme shíhou kǎowán shì?', 'Khi nào bạn thi xong?'],
        ['你写好明信片了吗？', 'Nǐ xiěhǎo míngxìnpiàn le ma?', 'Bạn viết xong bưu thiếp chưa?'],
        ['你买好礼物了吗？', 'Nǐ mǎihǎo lǐwù le ma?', 'Bạn mua quà xong chưa?'],
        ['你买到词典了吗？', 'Nǐ mǎidào cídiǎn le ma?', 'Bạn mua được từ điển chưa?'],
        ['你找到他的家了吗？', 'Nǐ zhǎodào tā de jiā le ma?', 'Bạn tìm được nhà anh ấy chưa?'],
        ['你看到朋友的贺卡了吗？', 'Nǐ kàndào péngyou de hèkǎ le ma?', 'Bạn đã nhìn thấy thiệp chúc mừng của bạn bè chưa?'],
      ],
      model: [
        ['我已经吃完饭了。', 'Wǒ yǐjīng chīwán fàn le.', 'Tôi đã ăn cơm xong rồi.'],
        ['我还没做完作业呢，今天的作业太多了。', 'Wǒ hái méi zuòwán zuòyè ne, jīntiān de zuòyè tài duō le.', 'Tôi vẫn chưa làm xong bài tập, bài tập hôm nay nhiều quá.'],
        ['我下个星期五考完试。', 'Wǒ xià ge xīngqīwǔ kǎowán shì.', 'Thứ sáu tuần sau tôi thi xong.'],
        ['我写好明信片了，一共写了五张。', 'Wǒ xiěhǎo míngxìnpiàn le, yígòng xiě le wǔ zhāng.', 'Tôi viết xong bưu thiếp rồi, tổng cộng viết năm tấm.'],
        ['还没买好呢，我不知道买什么好。', 'Hái méi mǎihǎo ne, wǒ bù zhīdào mǎi shénme hǎo.', 'Vẫn chưa mua xong, tôi không biết nên mua gì.'],
        ['没买到，书店的词典都卖完了。', 'Méi mǎidào, shūdiàn de cídiǎn dōu màiwán le.', 'Không mua được, từ điển ở hiệu sách bán hết cả rồi.'],
        ['找到了，他家就在学校旁边。', 'Zhǎodào le, tā jiā jiù zài xuéxiào pángbiān.', 'Tìm được rồi, nhà anh ấy ở ngay cạnh trường.'],
        ['看到了，我很喜欢那张贺卡。', 'Kàndào le, wǒ hěn xǐhuan nà zhāng hèkǎ.', 'Nhìn thấy rồi, tôi rất thích tấm thiệp đó.'],
      ],
    },
    { n: '六', page: 232, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 糟糕 · 谦虚 · 另外 · 终于 · 补 · 开玩笑',
      type: 'fill',
      items: [
        { q: '他是一个很___的人。', options: BANK, answer: '谦虚', vi: 'Anh ấy là một người rất khiêm tốn.', explain: '“很 + tính từ + 的 + 人”. Bài khóa: 你太谦虚了吧？' },
        { q: '___，我忘了今天有考试。', options: BANK, answer: '糟糕', vi: 'Hỏng rồi, tôi quên mất hôm nay có bài thi. (忘 wàng: quên)', explain: '“糟糕” đứng một mình ở đầu câu là lời cảm thán khi gặp chuyện không hay: Hỏng rồi! Gay rồi!' },
        { q: '他买了一件衣服，___还买了一束花儿。', options: BANK, answer: '另外', vi: 'Anh ấy mua một bộ quần áo, ngoài ra còn mua một bó hoa. (束 shù: bó)', explain: '“另外” (ngoài ra) nối thêm một việc nữa, hay đi với “还”.' },
        { q: '昨天我病了，没来上课，我得___课。', options: BANK, answer: '补', vi: 'Hôm qua tôi ốm, không đến lớp, tôi phải học bù.', explain: '补课 bǔ kè: học bù, dạy bù. “得” ở đây đọc là děi: phải (bài 18).' },
        { q: '他是很有意思的人，常常和同学们___。', options: BANK, answer: '开玩笑', vi: 'Anh ấy là người rất thú vị, thường nói đùa với các bạn cùng lớp.', explain: '“和 + ai + 开玩笑”: đùa với ai. Bài khóa: 你不是拿我开玩笑吧？ (拿 + ai + 开玩笑: lấy ai ra làm trò đùa).' },
        { q: '看了两个星期，___看完了这本书。', options: BANK, answer: '终于', vi: 'Đọc hai tuần, cuối cùng cũng đọc xong quyển sách này.', explain: '“终于” (cuối cùng thì) đứng trước động từ, nói việc phải mất nhiều thời gian, công sức mới đạt được. Bài khóa: 考了三天，终于考完了。' },
      ],
    },
    {
      id: 'modal',
      title: 'Phân biệt và chọn từ điền vào chỗ trống: 会 · 可以 · 应该 · 可能 · 能',
      type: 'fill',
      items: [
        { q: '不回家的话，你___给妈妈打个电话。', options: MODAL, answer: '应该', also: ['可以'], vi: 'Nếu không về nhà thì bạn nên gọi điện cho mẹ.', explain: '“应该” (nên): khuyên làm việc hợp lẽ. Dùng “可以” (có thể gọi điện) cũng được, nhưng “应该” hợp ý câu hơn.' },
        { q: '他___病了，所以没有来上课。', options: MODAL, answer: '可能', vi: 'Có lẽ anh ấy bị ốm rồi, nên không đến lớp.', explain: '“可能” (có lẽ) nói phỏng đoán về việc đã xảy ra (他病了). “会” (2) phán đoán việc sắp xảy ra, không nói “他会病了”.' },
        { q: '有八百块钱的话，你___干什么？', options: MODAL, answer: '会', also: ['能', '可以'], vi: 'Nếu có 800 đồng thì bạn sẽ làm gì?', explain: '“会” (2): phán đoán việc sẽ xảy ra trong một điều kiện giả định (有……的话). Dùng “能” / “可以” (có thể làm gì với 800 đồng) cũng được.' },
        { q: '周末有时间的话，你___来我家玩儿。', options: MODAL, answer: '可以', vi: 'Cuối tuần nếu có thời gian thì bạn có thể đến nhà tôi chơi.', explain: '“可以” dùng để mời, cho phép: bạn cứ đến chơi.' },
        { q: '今天___下雪，你多穿一点儿衣服吧。', options: MODAL, answer: '会', also: ['可能'], vi: 'Hôm nay sẽ có tuyết rơi, bạn mặc thêm chút quần áo đi.', explain: '“会” (2) phán đoán việc sắp xảy ra, như ví dụ ②: 明天会下雪吗？ Dùng “可能” (có lẽ có tuyết) cũng được.' },
        { q: '别担心，我认识那个地方，___自己去。', options: MODAL, answer: '能', also: ['可以'], vi: 'Đừng lo, tôi biết chỗ đó, tôi có thể tự đi. (担心 dānxīn: lo lắng)', explain: '“能”: có khả năng làm được vì có điều kiện (biết đường). Dùng “可以” cũng được.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'result',
      title: 'Chọn đáp án đúng: bổ ngữ kết quả 完 · 好 · 到 và “会” (2)',
      type: 'mcq',
      items: [
        { q: '这本书我已经看___了，借给你吧。', options: ['完', '到', '会'], answer: 0, say: '这本书我已经看完了，借给你吧。', vi: 'Quyển sách này tôi đã đọc xong rồi, cho bạn mượn nhé.', explain: '“V + 完”: động tác đã kết thúc (đọc hết quyển sách).' },
        { q: '我找___我的词典了，就在床下。', options: ['到', '完', '会'], answer: 0, say: '我找到我的词典了，就在床下。', vi: 'Tôi tìm thấy từ điển của tôi rồi, ở ngay dưới giường.', explain: '“找到”: tìm thấy (có kết quả). “找完” không có nghĩa là đã tìm thấy.' },
        { q: '饭做___了，大家来吃吧！', options: ['好', '到', '会'], answer: 0, say: '饭做好了，大家来吃吧！', vi: 'Cơm nấu xong rồi, mọi người đến ăn đi!', explain: '“V + 好”: làm xong và sẵn sàng (cơm đã nấu xong, ăn được rồi).' },
        { q: '我们已经买___票了。', options: ['好', '会', '得'], answer: 0, say: '我们已经买好票了。', vi: 'Chúng tôi đã mua được vé rồi.', explain: 'Câu bài khóa: “买好票” — mua xong vé, việc chuẩn bị đã đâu vào đấy.' },
        { q: '我___你的信，你寄了吗？', options: ['没收到', '不收到', '没收到了'], answer: 0, say: '我没收到你的信，你寄了吗？', vi: 'Tôi không nhận được thư của bạn, bạn gửi chưa?', explain: 'Phủ định của bổ ngữ kết quả: 没 + V + 到, không dùng “不” và bỏ “了”.' },
        { q: '明天就考试了，我还没复习___。', options: ['好', '到了', '完了'], answer: 0, say: '明天就考试了，我还没复习好。', vi: 'Ngày mai thi rồi, tôi vẫn chưa ôn tập xong.', explain: '“还没 + V + 好”: vẫn chưa… xong; câu phủ định không có “了”.' },
        { q: 'A：有人在叫你，听到了吗？\nB：我___，他说什么了？', options: ['没听到', '不听到', '听不了'], answer: 0, say: '我没听到，他说什么了？', vi: 'Tôi không nghe thấy, anh ấy nói gì vậy?', explain: 'Phủ định: 没 + 听到.' },
        { q: '明天___下雪吗？', options: ['会', '是', '在'], answer: 0, say: '明天会下雪吗？', vi: 'Ngày mai liệu có tuyết rơi không?', explain: '“会” (2): phán đoán việc sắp xảy ra.' },
        { q: '这么晚了，他可能不___来了。', options: ['会', '是', '在'], answer: 0, say: '这么晚了，他可能不会来了。', vi: 'Muộn thế này rồi, có lẽ anh ấy sẽ không đến nữa.', explain: '“不会 + V”: (phán đoán) sẽ không…; hay đi với “可能”, “也许”.' },
        { q: '不用准备。不过，也许___让你表演一个节目。', options: ['会', '在', '得'], answer: 0, say: '不用准备。不过，也许会让你表演一个节目。', vi: 'Không cần chuẩn bị gì. Nhưng có lẽ sẽ để bạn biểu diễn một tiết mục.', explain: '“也许会……”: có lẽ sẽ… (phán đoán).' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: bổ ngữ kết quả và “会” (2)',
      type: 'order',
      items: [
        { prompt: 'Chúng tôi đã mua được vé rồi.', tiles: ['我们', '已经', '买', '好', '票', '了'], answers: ['我们已经买好票了'], end: '。', vi: 'Chúng tôi đã mua được vé rồi.', explain: 'Bổ ngữ kết quả “好” đứng ngay sau động từ, trước tân ngữ: 买好票.' },
        { prompt: 'Tôi chỉ mua được ba vé hạng hai.', tiles: ['我', '只', '买到', '三张', '二等座的', '票'], answers: ['我只买到三张二等座的票'], end: '。', vi: 'Tôi chỉ mua được ba vé hạng hai.' },
        { prompt: 'Họ vẫn chưa thi xong.', tiles: ['他们', '还', '没', '考完'], answers: ['他们还没考完'], end: '。', vi: 'Họ vẫn chưa thi xong.', explain: 'Phủ định: 还没 + V + 完, không có “了”.' },
        { prompt: 'Tôi nhìn thấy một con chó ở dưới nhà.', tiles: ['我', '在楼下', '看到了', '一条', '狗'], answers: ['我在楼下看到了一条狗'], end: '。', vi: 'Tôi nhìn thấy một con chó ở dưới nhà.' },
        { prompt: 'Có lẽ sẽ để bạn biểu diễn một tiết mục.', tiles: ['也许', '会', '让你', '表演', '一个', '节目'], answers: ['也许会让你表演一个节目'], end: '。', vi: 'Có lẽ sẽ để bạn biểu diễn một tiết mục.' },
        { prompt: 'Muộn thế này rồi, có lẽ anh ấy sẽ không đến nữa.', prefix: '这么晚了，', tiles: ['他', '可能', '不会', '来', '了'], answers: ['他可能不会来了'], end: '。', vi: 'Muộn thế này rồi, có lẽ anh ấy sẽ không đến nữa.' },
      ],
    },
  ],
  write: '完和错笑高票张买可以',
}
