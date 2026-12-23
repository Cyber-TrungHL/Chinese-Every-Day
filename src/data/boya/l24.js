// Bài 24 · 你吃了早饭来找我 · Bạn ăn sáng xong thì đến tìm tôi
export default {
  n: 24,
  goal: 'Rủ bạn đi chơi và hẹn giờ, chỗ gặp nhau; dùng câu cầu khiến (…吧！, phủ định “别 / 不要”), câu phản vấn “V + 什么” (我去干什么？), “V₁ + 了 + NP + V₂” để nói làm xong việc này rồi làm việc kia, và đặt trạng ngữ thời gian trước trạng ngữ địa điểm.',
  // Bài khóa trang 191–192; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 249).
  // Câu 2: bản dịch cuối sách ghi “bạn ăn sáng chưa?”, nhưng “吃饭” là ăn cơm nói chung (trong bài là buổi trưa: Lý Quân vừa đánh bóng về, tối các bạn nữ mới đi hát karaoke); ở đây sửa thành “ăn cơm”.
  // Câu 3: bản dịch cuối sách bỏ qua “几两” (vài lạng); ở đây thêm “vài lạng” vì “两” là từ mới của bài.
  // Câu 15: bản dịch cuối sách gọi 小明 là “Minh”; ở đây viết “Tiểu Minh” cho thống nhất với 小美 → Tiểu Mỹ.
  // Câu 6: sách in phiên âm “yǐjīng” cho 已经; giữ như sách.
  dialogs: [
    {
      scene: 'Lý Quân gọi điện cho Trương Hồng: hôm nay là sinh nhật Tiểu Mỹ, hai người hẹn ngày mai đi xem triển lãm.',
      lines: [
        ['李军', '喂，张红，是我。', 'Wèi, Zhāng Hóng, shì wǒ.', 'Alo, Trương Hồng, là tôi.'],
        ['张红', '李军，你吃饭了吗？', 'Lǐ Jūn, nǐ chī fàn le ma?', 'Lý Quân, bạn ăn cơm chưa?'],
        ['李军', '还没呢。刚打球回来，我想去食堂吃几两饺子，你去吗？', 'Hái méi ne. Gāng dǎ qiú huílai, wǒ xiǎng qù shítáng chī jǐ liǎng jiǎozi, nǐ qù ma?', 'Vẫn chưa. Vừa đánh bóng về, tôi muốn đến nhà ăn ăn vài lạng sủi cảo, bạn đi không?'],
        ['张红', '不去了。今天是小美二十三岁生日，我们宿舍聚会。', 'Bú qù le. Jīntiān shì Xiǎoměi èrshísān suì shēngrì, wǒmen sùshè jùhuì.', 'Không đi đâu, hôm nay sinh nhật Tiểu Mỹ 23 tuổi, chúng tôi tụ tập ở ký túc xá.'],
        ['李军', '是吗？那祝她生日快乐。', 'Shì ma? Nà zhù tā shēngrì kuàilè.', 'Vậy à, vậy chúc cô ấy sinh nhật vui vẻ.'],
        ['张红', '今天我们做了很多好吃的。我已经吃了一碗面条儿，还喝了一杯葡萄酒，现在吹蜡烛呢。你也来吧！', 'Jīntiān wǒmen zuò le hěn duō hǎochī de. Wǒ yǐjīng chī le yì wǎn miàntiáor, hái hē le yì bēi pútaojiǔ, xiànzài chuī làzhú ne. Nǐ yě lái ba!', 'Hôm nay chúng tôi làm nhiều đồ ngon lắm. Tôi đã ăn một bát mỳ, còn uống một cốc rượu nho, bây giờ thổi nến. Bạn cũng tới đi!'],
        ['李军', '你们女生一起玩儿，我去干什么？晚上你们还有别的安排吗？', 'Nǐmen nǚshēng yìqǐ wánr, wǒ qù gàn shénme? Wǎnshang nǐmen hái yǒu bié de ānpái ma?', 'Con gái các bạn chơi cùng nhau, tôi đến làm gì? Buổi tối bạn còn có kế hoạch gì khác không?'],
        ['张红', '我们打算一起去唱卡拉OK。', 'Wǒmen dǎsuàn yìqǐ qù chàng Kǎlā OK.', 'Chúng tôi định cùng nhau đi hát karaoke.'],
        ['李军', '好好儿玩儿，但是早一点儿回来，别太晚了。', 'Hǎohāor wánr, dànshì zǎo yìdiǎnr huílai, bié tài wǎn le.', 'Chơi vui nhé, nhưng về sớm một chút, đừng quá muộn.'],
        ['张红', '放心吧！对了，明天又是周末了，我们去哪儿玩儿？', 'Fàng xīn ba! Duì le, míngtiān yòu shì zhōumò le, wǒmen qù nǎr wánr?', 'Yên tâm đi! Đúng rồi, ngày mai lại là cuối tuần rồi, chúng ta đi đâu chơi?'],
        ['李军', '听说美术馆的展览很不错，去看展览怎么样？', 'Tīngshuō měishùguǎn de zhǎnlǎn hěn búcuò, qù kàn zhǎnlǎn zěnmeyàng?', 'Nghe nói triển lãm ở Bảo tàng mỹ thuật rất tuyệt, đi xem triển lãm, thế nào?'],
        ['张红', '好啊，没意见。你吃了早饭来找我，好吗？', 'Hǎo a, méi yìjiàn. Nǐ chī le zǎofàn lái zhǎo wǒ, hǎo ma?', 'Được thôi, không ý kiến. Bạn ăn sáng xong tới tìm tôi, được không?'],
        ['李军', '好，明天八点半在你们宿舍门口见面，行吗？', 'Hǎo, míngtiān bā diǎn bàn zài nǐmen sùshè ménkǒu jiàn miàn, xíng ma?', 'Được, 8h30 ngày mai gặp nhau ở cổng ký túc xá của các bạn. Được không?'],
        ['张红', '行。那今晚你干什么？', 'Xíng. Nà jīn wǎn nǐ gàn shénme?', 'Được, thế tối nay bạn làm gì?'],
        ['李军', '小明的电脑坏了，我去看一下儿。明天见！', 'Xiǎomíng de diànnǎo huài le, wǒ qù kàn yíxiàr. Míngtiān jiàn!', 'Máy tính của Tiểu Minh hỏng rồi, tôi đi xem một chút. Ngày mai gặp nhé.'],
        ['张红', '明天见！', 'Míngtiān jiàn!', 'Ngày mai gặp.'],
      ],
      questions: [
        { q: '今天张红她们宿舍为什么聚会？', vi: 'Hôm nay vì sao phòng ký túc xá của Trương Hồng tụ tập?', options: ['今天是小美的生日', '明天是周末', '李军刚打球回来'], answer: 0, explain: 'Trương Hồng nói: 今天是小美二十三岁生日，我们宿舍聚会。' },
        { q: 'Vì sao Lý Quân không đến dự sinh nhật Tiểu Mỹ?', options: ['Vì đó là buổi tụ tập của các bạn nữ, Lý Quân thấy mình đến không hợp.', 'Vì Lý Quân phải đi hát karaoke.', 'Vì Lý Quân đi xem triển lãm.'], answer: 0, explain: 'Câu phản vấn “你们女生一起玩儿，我去干什么？” nghĩa là “我不去”.' },
        { q: '明天他们几点在哪儿见面？', vi: 'Ngày mai họ gặp nhau lúc mấy giờ, ở đâu?', options: ['八点半在张红的宿舍门口', '八点在美术馆门口', '八点半在食堂门口'], answer: 0, explain: 'Lý Quân nói: 明天八点半在你们宿舍门口见面，行吗？' },
      ],
    },
  ],
  // Từ mới trang 192–193; “意见” là từ con in dưới “没意见”, giữ đúng thứ tự sách.
  // 两: cột nghĩa tiếng Việt của sách in “hai (đơn vị trọng lượng)”; ở đây ghi rõ thêm đó là “lạng” (1 两 = 50 g), như 几两饺子 trong bài khóa.
  // 碗: sách ghi từ loại n.; trong bài dùng như lượng từ (一碗面条儿: một bát mỳ).
  vocab: [
    ['打', 'dǎ', 'v.', 'đả', 'đánh, chơi'],
    ['球', 'qiú', 'n.', 'cầu', 'quả bóng'],
    ['食堂', 'shítáng', 'n.', 'thực đường', 'nhà ăn'],
    ['两', 'liǎng', 'mw.', 'lưỡng', 'hai (đơn vị trọng lượng) — tức “lạng”: 1 两 = 50 g'],
    ['聚会', 'jùhuì', 'v.', 'tụ hội', 'tụ tập'],
    ['祝', 'zhù', 'v.', 'chúc', 'chúc'],
    ['快乐', 'kuàilè', 'adj.', 'khoái lạc', 'vui vẻ'],
    ['碗', 'wǎn', 'n.', 'uyển', 'cái bát'],
    ['葡萄酒', 'pútaojiǔ', 'n.', 'bồ đào tửu', 'rượu nho'],
    ['吹', 'chuī', 'v.', 'xuy', 'thổi'],
    ['蜡烛', 'làzhú', 'n.', 'lạp chúc', 'cây nến'],
    ['女生', 'nǚshēng', 'n.', 'nữ sinh', 'học sinh nữ'],
    ['卡拉OK', 'kǎlā OK', '', 'ca lạp ok', 'karaoke'],
    ['但是', 'dànshì', 'conj.', 'đãn thị', 'nhưng, nhưng mà'],
    ['晚', 'wǎn', 'adj.', 'vãn', 'muộn, tối'],
    ['放心', 'fàng xīn', '', 'phóng tâm', 'yên tâm'],
    ['美术馆', 'měishùguǎn', 'n.', 'mĩ thuật quán', 'viện bảo tàng mỹ thuật'],
    ['展览', 'zhǎnlǎn', 'v.', 'triển lãm', 'triển lãm'],
    ['没意见', 'méi yìjiàn', '', 'một ý kiến', 'không ý kiến'],
    ['意见', 'yìjiàn', 'n.', 'ý kiến', 'ý kiến'],
    ['早饭', 'zǎofàn', 'n.', 'tảo phạn', 'bữa sáng'],
    ['找', 'zhǎo', 'v.', 'trảo', 'tìm, kiếm'],
    ['门口', 'ménkǒu', 'n.', 'môn khẩu', 'cổng, lối vào'],
    ['见面', 'jiàn miàn', '', 'kiến diện', 'gặp mặt'],
    ['电脑', 'diànnǎo', 'n.', 'điện não', 'máy tính'],
  ],
  names: [['小美', 'Xiǎoměi', 'Tiểu Mỹ (tên người Trung Quốc)']],
  // Bài này không có 注释. Điểm ngữ pháp theo đúng sách (trang 194–195). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '祈使句',
      title: 'Câu cầu khiến',
      key: [['你也来吧！', 'Nǐ yě lái ba!', 'Bạn cũng tới đi!']],
      parts: [
        {
          zh: '主语是第二人称或第一人称复数，可用来表达命令、请求、建议等。',
          vi: 'Chủ ngữ là ngôi thứ hai hoặc ngôi thứ nhất số nhiều, có thể dùng để biểu thị mệnh lệnh, thỉnh cầu, kiến nghị...',
          ex: [
            ['你放心吧！', 'Nǐ fàng xīn ba!', 'Bạn yên tâm đi!'],
            ['我们一起去吧！', 'Wǒmen yìqǐ qù ba!', 'Chúng ta cùng đi nhé!'],
            ['你们好好儿玩儿！', 'Nǐmen hǎohāor wánr!', 'Các bạn chơi vui nhé!'],
          ],
        },
        {
          zh: '否定式常用“不要”或“别”，并省略主语。',
          vi: 'Hình thức phủ định thường dùng “不要” hoặc “别”, đồng thời lược bỏ chủ ngữ.',
          ex: [
            ['早睡早起身体好，不要睡懒觉！', 'Zǎo shuì zǎo qǐ shēntǐ hǎo, búyào shuì lǎnjiào!', 'Ngủ sớm dậy sớm thì khỏe, đừng ngủ nướng!'],
            ['明天早点儿起床，别迟到！', 'Míngtiān zǎo diǎnr qǐ chuáng, bié chídào!', 'Ngày mai dậy sớm một chút, đừng đến muộn! (迟到 chídào: đến muộn)'],
            ['你已经喝了两瓶了，别喝了！', 'Nǐ yǐjīng hē le liǎng píng le, bié hē le!', 'Bạn đã uống hai chai rồi, đừng uống nữa!'],
          ],
        },
      ],
      tip: '“吧” ở cuối câu làm lời mời, lời đề nghị nhẹ nhàng hơn (你也来吧！, 我们一起去吧！). “别” và “不要” đều nghĩa là “đừng”, “别” hay dùng hơn trong khẩu ngữ. Câu cấm, khuyên ngăn không dùng “不” hay “没”: nói 别迟到！, không nói 不迟到！. Thêm “了” ở cuối (别喝了！, 别太晚了) mang ý “thôi, đừng… nữa / đừng… quá”.',
    },
    {
      zh: '反问句（2）：……干什么',
      title: 'Câu phản vấn (2)',
      key: [['你们女生一起玩儿，我去干什么？', 'Nǐmen nǚshēng yìqǐ wánr, wǒ qù gàn shénme?', 'Con gái các bạn chơi cùng nhau, tôi đến làm gì?']],
      note: '“我去干什么” tức là “我不去”. “Động từ + 什么” trong câu phản vấn nhấn mạnh ngữ khí phủ định.',
      ex: [
        ['你又看不懂，你看什么？', 'Nǐ yòu kàn bu dǒng, nǐ kàn shénme?', 'Bạn có đọc hiểu đâu, bạn xem làm gì? (看不懂 kàn bu dǒng: xem không hiểu)'],
        ['你不会打球，你去干什么？', 'Nǐ bú huì dǎ qiú, nǐ qù gàn shénme?', 'Bạn không biết chơi bóng, bạn đi làm gì?'],
        ['这是我的一点儿心意，谢什么？', 'Zhè shì wǒ de yìdiǎnr xīnyì, xiè shénme?', 'Đây là chút lòng thành của tôi, cảm ơn gì chứ?'],
      ],
      tip: 'Câu phản vấn có hình thức câu hỏi nhưng không cần trả lời: “V + 什么？” nghĩa là “không cần / không nên V”: 谢什么？ = 不用谢; 你看什么？ = 别看了. Vế trước thường nêu lý do (你不会打球，…). Tiếng Việt hay nói “… làm gì?”, “… gì chứ?”. Ở bài 18 đã học câu phản vấn “不是……吗” nhấn mạnh khẳng định; “V + 什么” thì nhấn mạnh phủ định.',
    },
    {
      zh: '了（6）：V₁ + 了 + NP + V₂（+ NP）',
      // Sách chỉ in tiêu đề tiếng Trung cho điểm này; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (6): Động từ 1 + 了 + cụm danh từ + Động từ 2 (+ cụm danh từ)',
      key: [['你吃了早饭来找我，好吗？', 'Nǐ chī le zǎofàn lái zhǎo wǒ, hǎo ma?', 'Bạn ăn sáng xong tới tìm tôi, được không?']],
      pattern: 'V₁ + 了 + NP + V₂（+ NP）',
      note: '“了” đặt sau động từ thứ nhất trong câu để biểu thị một hành động phát sinh trước một hành động khác. Hình thức câu là: V₁ + 了 + NP + V₂ + (NP).',
      ex: [
        ['我喝了咖啡去上课。', 'Wǒ hē le kāfēi qù shàng kè.', 'Tôi uống cà phê xong rồi đi học.'],
        ['我换了钱去买礼物。', 'Wǒ huàn le qián qù mǎi lǐwù.', 'Tôi đổi tiền xong rồi đi mua quà.'],
        ['李军吃了晚饭去听讲座。', 'Lǐ Jūn chī le wǎnfàn qù tīng jiǎngzuò.', 'Lý Quân ăn tối xong rồi đi nghe tọa đàm. (讲座 jiǎngzuò: buổi tọa đàm, bài giảng chuyên đề)'],
      ],
      tip: 'Tiếng Việt thường dịch là “… xong (rồi) thì / rồi …”. “了” đứng ngay sau động từ thứ nhất, trước tân ngữ: 吃了早饭, 换了钱. Câu này có thể nói về việc sắp làm, không nhất thiết là quá khứ: 你吃了早饭来找我 là việc của sáng mai.',
    },
    {
      zh: '时间状语、地点状语的语序',
      title: 'Trật tự từ của trạng ngữ thời gian, địa điểm',
      key: [['（我们）明天八点半在你们宿舍门口见面。', '(Wǒmen) míngtiān bā diǎn bàn zài nǐmen sùshè ménkǒu jiàn miàn.', '(Chúng ta) 8h30 ngày mai gặp nhau ở cổng ký túc xá của các bạn.']],
      pattern: 'S + 时间 + 在 + 地方 + V　/　时间 + S + 在 + 地方 + V',
      ex: [
        ['我晚上七点在电影院门口等你。', 'Wǒ wǎnshang qī diǎn zài diànyǐngyuàn ménkǒu děng nǐ.', '7 giờ tối tôi đợi bạn ở cửa rạp chiếu phim.'],
        ['今天下课以后我在图书馆学习。', 'Jīntiān xià kè yǐhòu wǒ zài túshūguǎn xuéxí.', 'Hôm nay tan học xong tôi học ở thư viện.'],
        ['他每天早上在学校食堂吃早饭。', 'Tā měi tiān zǎoshang zài xuéxiào shítáng chī zǎofàn.', 'Sáng nào anh ấy cũng ăn sáng ở nhà ăn của trường.'],
      ],
      tip: '时间 = thời gian, 地方 = địa điểm. Thứ tự là: thời gian → 在 + địa điểm → động từ (明天八点半 + 在你们宿舍门口 + 见面). Từ chỉ thời gian đứng trước hoặc sau chủ ngữ đều được (我晚上七点… / 晚上七点我…), còn “在 + địa điểm” đứng ngay trước động từ (bài 16). Ngược với tiếng Việt: không nói 我等你在电影院门口晚上七点.',
    },
  ],
  // 朗读下列音节 trang 195: 8 từ, giữ đúng thứ tự in. Nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['zhǎnlǎn', '展览', 'triển lãm'], ['yǔsǎn', '雨伞', 'cái ô, cái dù'], ['dǎ jiǎ', '打假', 'chống hàng giả'], ['zǒuhǎo', '走好', 'đi cẩn thận nhé (lời tiễn khách)'],
      ['kěnqiú', '恳求', 'khẩn cầu, nài xin'], ['gǒnggù', '巩固', 'củng cố'], ['fěnhóng', '粉红', 'màu hồng phấn'], ['ěxin', '恶心', 'buồn nôn; ghê tởm'],
    ],
  },
  // 替换练习 trang 196
  subs: [
    { lines: ['你{0}了{1}。'], rows: [['吃', '早饭来找我'], ['做', '作业出去玩儿'], ['吃', '药去睡觉'], ['买', '礼物去朋友家'], ['借', '书回宿舍']] },
    { lines: ['你不会{0}，你{1}什么？'], rows: [['汉语', '看'], ['包饺子', '包'], ['唱歌', '唱'], ['跳舞', '跳'], ['游泳', '游']] },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 195,
      parts: [
        { zh: '朗读下列音节', vi: 'Đọc thành tiếng âm tiết dưới đây', kind: 'read' },
        // 绕口令 trang 196: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
        {
          zh: '绕口令', vi: 'Bài vè', kind: 'read',
          sentences: [
            ['小兔跑得慢，', 'Xiǎo tù pǎo de màn,', 'Thỏ nhỏ chạy chậm,'],
            ['大兔跑得快。', 'Dà tù pǎo de kuài.', 'Thỏ lớn chạy nhanh.'],
            ['小兔比大兔跑得慢，', 'Xiǎo tù bǐ dà tù pǎo de màn,', 'Thỏ nhỏ chạy chậm hơn thỏ lớn,'],
            ['大兔比小兔跑得快。', 'Dà tù bǐ xiǎo tù pǎo de kuài.', 'Thỏ lớn chạy nhanh hơn thỏ nhỏ.'],
          ],
        },
      ],
      note: 'Ghi chú thêm (ngoài sách): các từ luyện đọc đều có âm tiết đầu thanh 3. Thanh 3 đứng trước thanh 3 đọc thành thanh 2: zhǎnlǎn đọc là zhánlǎn, yǔsǎn → yúsǎn, dǎ jiǎ → dá jiǎ, zǒuhǎo → zóuhǎo. Thanh 3 đứng trước thanh 1, 2, 4 hoặc thanh nhẹ chỉ đọc nửa thanh 3 (xuống thấp, không lên lại): kěnqiú, gǒnggù, fěnhóng, ěxin.',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 196, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 196, sets: ['fill'] },
    {
      n: '四', zh: '用“不要”或“别”改写句子', vi: 'Dùng “不要” hoặc “别” viết lại câu', page: 196, sets: ['bie'],
      note: 'Sách không in đáp án. Mỗi câu ở đây dùng một trong hai từ “不要” / “别” (dùng từ còn lại cũng đúng, xem giải thích sau khi làm).',
    },
    { n: '五', page: 197, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 找 · 祝 · 吹 · 打 · 上网 · 放心 · 见面 · 聚会 · 聊天儿',
      type: 'fill',
      items: [
        { q: '小美，___你生日快乐！……蜡烛吧。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '祝', vi: 'Tiểu Mỹ, chúc bạn sinh nhật vui vẻ! …', explain: '“祝 + người + lời chúc”, như bài khóa: 那祝她生日快乐。' },
        { q: '小美，祝你生日快乐！___蜡烛吧。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '吹', vi: 'Tiểu Mỹ, chúc bạn sinh nhật vui vẻ! Thổi nến đi.', explain: '吹蜡烛: thổi nến (bài khóa: 现在吹蜡烛呢).' },
        { q: '路上车很多，孩子一个人去学校，妈妈有点儿不___。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '放心', vi: 'Trên đường nhiều xe, con đi học một mình, mẹ hơi không yên tâm.', explain: '“有点儿 + 不放心”: hơi không yên tâm (điều không như ý).' },
        { q: '你帮我___一个中国朋友，好吗？', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '找', vi: 'Bạn giúp tôi tìm một người bạn Trung Quốc, được không? (帮 bāng: giúp)' },
        { q: '明天晚上七点，我们在酒吧门口___，好吗？', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '见面', vi: '7 giờ tối mai, chúng ta gặp nhau ở cửa quán bar, được không?', explain: 'Thời gian → 在 + địa điểm → động từ, như bài khóa: 明天八点半在你们宿舍门口见面。' },
        { q: '我们宿舍能___，我可以跟美国的朋友聊天儿。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '上网', vi: 'Ký túc xá chúng tôi lên mạng được, tôi có thể trò chuyện với bạn bè ở Mỹ.' },
        { q: '上个周末，我和朋友们___了，大家一起唱歌、跳舞，很高兴。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '聚会', vi: 'Cuối tuần trước, tôi và các bạn tụ tập, mọi người cùng hát, nhảy, rất vui.', explain: '“聚会” ở đây là động từ: tụ tập (bài khóa: 我们宿舍聚会).' },
        { q: '他常常和中国朋友用汉语___。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '聊天儿', vi: 'Anh ấy thường trò chuyện với bạn bè Trung Quốc bằng tiếng Trung.' },
        { q: '下午你有空儿吗？咱们一起去___球吧。', options: ['找', '祝', '吹', '打', '上网', '放心', '见面', '聚会', '聊天儿'], answer: '打', vi: 'Chiều nay bạn rảnh không? Chúng ta cùng đi chơi bóng nhé.', explain: '打球: chơi bóng (bài khóa: 刚打球回来).' },
      ],
    },
    {
      id: 'bie',
      title: 'Dùng “不要” hoặc “别” viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 你去吧。', tiles: ['别', '去', '了'], answers: ['别去了'], end: '！', vi: 'Đừng đi nữa!', explain: 'Câu cầu khiến phủ định dùng “别” / “不要” và thường lược bỏ chủ ngữ. “不要去！”, “你别去了！” cũng đúng; “了” ở cuối mang ý “thôi, đừng… nữa” (như ví dụ ⑥: 别喝了！).' },
        { prompt: '2. 现在可以休息。', tiles: ['现在', '不要', '休息'], answers: ['现在不要休息'], end: '！', vi: 'Bây giờ đừng nghỉ!', explain: '“现在别休息！” cũng đúng. Từ chỉ thời gian (现在) đứng trước “不要 / 别”.' },
        { prompt: '3. 星期天我打算睡懒觉。', tiles: ['星期天', '不要', '睡', '懒觉'], answers: ['星期天不要睡懒觉'], end: '！', vi: 'Chủ nhật đừng ngủ nướng!', explain: 'Giống ví dụ ④: 不要睡懒觉！ Nói “星期天别睡懒觉了！” cũng đúng.' },
        { prompt: '4. 我吃冰激凌。', tiles: ['别', '吃', '冰激凌'], answers: ['别吃冰激凌'], end: '！', vi: 'Đừng ăn kem! (冰激凌 bīngjīlíng: kem)', explain: '“不要吃冰激凌！” cũng đúng.' },
        { prompt: '5. 我要喝白酒。', tiles: ['别', '喝', '白酒', '了'], answers: ['别喝白酒了'], end: '！', vi: 'Đừng uống rượu trắng nữa!', explain: '“不要喝白酒！” cũng đúng. Bỏ “要” của câu gốc: không nói “别要喝”.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: câu cầu khiến · câu phản vấn · 了 (6) · trật tự trạng ngữ',
      type: 'mcq',
      items: [
        { q: '明天八点有课，___迟到！', options: ['别', '不', '没'], answer: 0, say: '明天八点有课，别迟到！', vi: 'Ngày mai 8 giờ có tiết học, đừng đến muộn!', explain: 'Câu cầu khiến phủ định dùng “别” hoặc “不要”, không dùng “不”, “没”.' },
        { q: '你已经喝了两瓶了，___喝了！', options: ['别', '没', '不是'], answer: 0, say: '你已经喝了两瓶了，别喝了！', vi: 'Bạn đã uống hai chai rồi, đừng uống nữa!', explain: '“别……了”: thôi, đừng… nữa.' },
        { q: '你们好好儿玩儿，但是早一点儿回来，___太晚了。', options: ['别', '没', '不会'], answer: 0, say: '你们好好儿玩儿，但是早一点儿回来，别太晚了。', vi: 'Các bạn chơi vui nhé, nhưng về sớm một chút, đừng quá muộn.' },
        { q: 'A：谢谢你的礼物！\nB：这是我的一点儿心意，___？', options: ['谢什么', '什么谢', '谢谢吗'], answer: 0, say: '这是我的一点儿心意，谢什么？', vi: 'Đây là chút lòng thành của tôi, cảm ơn gì chứ?', explain: 'Câu phản vấn “谢什么？” = “不用谢”.' },
        { q: '“你们女生一起玩儿，我去干什么？”的意思是：______', options: ['我不去。', '我也想去。', '你们去干什么？'], answer: 0, say: '我不去。', vi: 'Ý của Lý Quân là: Tôi không đi.', explain: '“V + 什么” trong câu phản vấn nhấn mạnh ngữ khí phủ định: 我去干什么 = 我不去.' },
        { q: 'A：我不会游泳。\nB：你不会游泳，你去___？', options: ['干什么', '什么干', '干什么吗'], answer: 0, say: '你不会游泳，你去干什么？', vi: 'Bạn không biết bơi thì bạn đi làm gì?', explain: 'Câu phản vấn: ý là “你别去了”.' },
        { q: 'A：我们晚上去唱卡拉OK，你也来吧！\nB：好，我___来找你们。', options: ['吃了晚饭', '吃晚饭了了', '了吃晚饭'], answer: 0, say: '好，我吃了晚饭来找你们。', vi: 'Được, tôi ăn tối xong sẽ đến tìm các bạn.', explain: 'V₁ + 了 + NP + V₂: “了” đứng ngay sau động từ thứ nhất (吃了晚饭), rồi mới đến hành động thứ hai (来找你们).' },
        { q: '我换___钱去买礼物。', options: ['了', '的', '吗'], answer: 0, say: '我换了钱去买礼物。', vi: 'Tôi đổi tiền xong rồi đi mua quà.', explain: '“了” sau động từ thứ nhất: đổi tiền xong mới đi mua quà.' },
        { q: '我们___，好吗？', options: ['明天八点半在宿舍门口见面', '在宿舍门口明天八点半见面', '明天八点半见面在宿舍门口'], answer: 0, say: '我们明天八点半在宿舍门口见面，好吗？', vi: 'Chúng ta 8 giờ rưỡi sáng mai gặp nhau ở cổng ký túc xá nhé?', explain: 'Thời gian → 在 + địa điểm → động từ.' },
        { q: '他每天___。', options: ['早上在学校食堂吃早饭', '在学校食堂早上吃早饭', '吃早饭在学校食堂早上'], answer: 0, say: '他每天早上在学校食堂吃早饭。', vi: 'Sáng nào anh ấy cũng ăn sáng ở nhà ăn của trường.', explain: 'Trạng ngữ thời gian (每天早上) đứng trước trạng ngữ địa điểm (在学校食堂); cả hai đứng trước động từ.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: hẹn gặp, rủ rê',
      type: 'order',
      items: [
        { prompt: 'Bạn ăn sáng xong tới tìm tôi, được không?', tiles: ['你', '吃了', '早饭', '来', '找我', '好吗'], answers: ['你吃了早饭来找我，好吗'], end: '？', vi: 'Bạn ăn sáng xong tới tìm tôi, được không?' },
        { prompt: '8 giờ rưỡi sáng mai gặp nhau ở cổng ký túc xá của các bạn.', tiles: ['明天', '八点半', '在', '你们宿舍', '门口', '见面'], answers: ['明天八点半在你们宿舍门口见面'], end: '。', vi: '8 giờ rưỡi sáng mai gặp nhau ở cổng ký túc xá của các bạn.' },
        { prompt: '7 giờ tối tôi đợi bạn ở cửa rạp chiếu phim.', tiles: ['我', '晚上七点', '在', '电影院', '门口', '等你'], answers: ['我晚上七点在电影院门口等你', '晚上七点我在电影院门口等你'], end: '。', vi: '7 giờ tối tôi đợi bạn ở cửa rạp chiếu phim.' },
        { prompt: 'Lý Quân ăn tối xong rồi đi nghe tọa đàm.', tiles: ['李军', '吃了', '晚饭', '去', '听', '讲座'], answers: ['李军吃了晚饭去听讲座'], end: '。', vi: 'Lý Quân ăn tối xong rồi đi nghe tọa đàm.' },
        { prompt: 'Con gái các bạn chơi cùng nhau, tôi đến làm gì?', tiles: ['你们', '女生', '一起', '玩儿', '我', '去', '干什么'], answers: ['你们女生一起玩儿，我去干什么'], end: '？', vi: 'Con gái các bạn chơi cùng nhau, tôi đến làm gì?' },
        { prompt: 'Chơi vui nhé, nhưng về sớm một chút, đừng quá muộn.', tiles: ['好好儿', '玩儿', '但是', '早一点儿', '回来', '别', '太晚了'], answers: ['好好儿玩儿，但是早一点儿回来，别太晚了'], end: '。', vi: 'Chơi vui nhé, nhưng về sớm một chút, đừng quá muộn.' },
      ],
    },
  ],
  write: '打小玩但放早找见面行',
}
