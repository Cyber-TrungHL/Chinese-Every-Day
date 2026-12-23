// Bài 27 · 爸爸妈妈让我回家 · Bố mẹ bảo tôi về nhà

// 选词填空 trang 217–218: khung từ
const BANK = ['让', '一定', '应该', '能', '得']
const XY = ['想', '要']

export default {
  n: 27,
  goal: 'Nói về kế hoạch kỳ nghỉ (đi du lịch, ở lại trường ôn tập, về nhà ăn Tết); dùng “tính từ + 极了” để nói mức độ rất cao, phân biệt “想” (mong muốn, chưa chắc làm) với “要” (quyết làm), dùng “A 让 B + động từ” (bảo, để ai làm gì) và động lượng từ “趟 · 次 · 遍” để nói số lần của động tác.',
  // Bài khóa trang 213–214; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 250–251).
  // Bản dịch của sách gọi 大卫 là “David”; trong lời thoại không nhắc tên, câu hỏi mở rộng viết “Đại Vệ” cho thống nhất với các bài trước.
  // Phiên âm theo sách (trang 214). Sách in “Hā’ ěrbīn” (có khoảng trắng sau dấu cách âm); ở đây viết liền “Hā’ěrbīn” như bảng 专有名词.
  // Giữ như sách: “měijí le”, “bà mā” (爸妈), “zhège”, “kǎolǜ”.
  dialogs: [
    {
      scene: 'Sắp được nghỉ, Lý Quân và Đại Vệ ngồi nói chuyện về kế hoạch kỳ nghỉ: Đại Vệ muốn đi du lịch Cáp Nhĩ Tân, Lý Quân ở lại trường ôn thi nghiên cứu sinh.',
      lines: [
        ['李军', '快放假了，你有什么计划？', 'Kuài fàng jià le, nǐ yǒu shénme jìhuà?', 'Sắp được nghỉ rồi, bạn có kế hoạch gì chưa?'],
        ['大卫', '我打算去旅行。来中国快半年了，我一直待在北京，想去别的地方看看。', 'Wǒ dǎsuàn qù lǚxíng. Lái Zhōngguó kuài bàn nián le, wǒ yìzhí dāi zài Běijīng, xiǎng qù bié de dìfang kànkan.', 'Tôi dự định đi du lịch. Đến Trung Quốc sắp nửa năm rồi, tôi vẫn luôn ở Bắc Kinh, muốn đi nơi khác xem xem.'],
        ['李军', '你打算去哪儿旅行？', 'Nǐ dǎsuàn qù nǎr lǚxíng?', 'Bạn định đi du lịch ở đâu?'],
        ['大卫', '还没决定。我的朋友想去哈尔滨。', 'Hái méi juédìng. Wǒ de péngyou xiǎng qù Hā’ěrbīn.', 'Vẫn chưa quyết định. Bạn tôi muốn đi Cáp Nhĩ Tân.'],
        ['李军', '哈尔滨？那个地方冬天非常冷。', 'Hā’ěrbīn? Nàge dìfang dōngtiān fēicháng lěng.', 'Cáp Nhĩ Tân? Nơi đó mùa đông lạnh lắm.'],
        ['大卫', '不过听说哈尔滨冬天的风景美极了，我想去看看。你假期怎么过？', 'Búguò tīngshuō Hā’ěrbīn dōngtiān de fēngjǐng měijí le, wǒ xiǎng qù kànkan. Nǐ jiàqī zěnme guò?', 'Nhưng nghe nói phong cảnh Cáp Nhĩ Tân mùa đông đẹp vô cùng. Tôi muốn đi xem xem. Kỳ nghỉ bạn định thế nào?'],
        ['李军', '我打算在学校复习功课。', 'Wǒ dǎsuàn zài xuéxiào fùxí gōngkè.', 'Tôi định ở trường ôn luyện bài tập.'],
        ['大卫', '复习功课？你那么用功啊？', 'Fùxí gōngkè? Nǐ nàme yònggōng a?', 'Ôn luyện bài tập? Bạn chăm chỉ thế á?'],
        ['李军', '快要毕业了，我想考研究生，所以得抓紧时间复习复习。', 'Kuàiyào bì yè le, wǒ xiǎng kǎo yánjiūshēng, suǒyǐ děi zhuājǐn shíjiān fùxí fùxí.', 'Sắp tốt nghiệp rồi, tôi muốn thi nghiên cứu sinh, cho nên phải tranh thủ thời gian ôn tập.'],
        ['大卫', '是吗？你打算考哪个方面的研究生？', 'Shì ma? Nǐ dǎsuàn kǎo nǎge fāngmiàn de yánjiūshēng?', 'Thế à? Bạn định thi nghiên cứu sinh lĩnh vực nào?'],
        ['李军', '我对中国古代历史很感兴趣，想考张大朋教授的。', 'Wǒ duì Zhōngguó gǔdài lìshǐ hěn gǎn xìngqù, xiǎng kǎo Zhāng Dàpéng jiàoshòu de.', 'Tôi rất có hứng thú với lịch sử Trung Quốc cổ đại, muốn thi môn của giáo sư Trương Đại Bằng.'],
        ['大卫', '真棒！你一定能考上。那你春节不回家了？', 'Zhēn bàng! Nǐ yídìng néng kǎoshang. Nà nǐ Chūnjié bù huí jiā le?', 'Thật tuyệt! Bạn nhất định thi đỗ. Thế Tết Nguyên Đán bạn không về nhà à?'],
        ['李军', '大概要回家几天，爸爸妈妈也让我回家。我正在考虑这个问题呢。', 'Dàgài yào huí jiā jǐ tiān, bàba māma yě ràng wǒ huí jiā. Wǒ zhèngzài kǎolǜ zhège wèntí ne.', 'Chắc cũng sẽ về nhà mấy hôm, bố mẹ cũng bảo tôi về. Tôi đang suy nghĩ về vấn đề này.'],
        ['大卫', '回家看看也是应该的，你爸妈一定很想念你。', 'Huí jiā kànkan yě shì yīnggāi de, nǐ bà mā yídìng hěn xiǎngniàn nǐ.', 'Về thăm nhà cũng là điều nên làm, bố mẹ bạn nhất định rất nhớ bạn.'],
        ['李军', '是啊，我得安排时间回家一趟。', 'Shì a, wǒ děi ānpái shíjiān huí jiā yí tàng.', 'Đúng vậy, tôi phải sắp xếp thời gian về nhà một chuyến.'],
      ],
      questions: [
        { q: '大卫假期打算做什么？', vi: 'Kỳ nghỉ Đại Vệ định làm gì?', options: ['去旅行', '在学校复习功课', '回家过春节'], answer: 0, explain: 'Đại Vệ nói: 我打算去旅行。……想去别的地方看看。 Ở lại trường ôn tập là kế hoạch của Lý Quân.' },
        { q: '李军为什么假期要在学校复习功课？', vi: 'Vì sao kỳ nghỉ Lý Quân lại ở trường ôn tập?', options: ['快要毕业了，他想考研究生', '他的功课不太好', '他不想回家'], answer: 0, explain: 'Lý Quân nói: 快要毕业了，我想考研究生，所以得抓紧时间复习复习。' },
        { q: 'Tết Nguyên Đán Lý Quân có về nhà không?', options: ['Chắc sẽ về nhà mấy hôm; bố mẹ cũng bảo cậu ấy về.', 'Không về, ở lại trường ôn tập suốt kỳ nghỉ.', 'Đi Cáp Nhĩ Tân cùng Đại Vệ.'], answer: 0, explain: 'Lý Quân nói: 大概要回家几天，爸爸妈妈也让我回家。 Cuối bài: 我得安排时间回家一趟。' },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 214–215 (22 từ; “考” là từ con in dưới “考上”, giữ đúng thứ tự sách).
  // 极了, 毕业, 感兴趣, 考上 sách không ghi từ loại.
  // 抓紧: cột nghĩa tiếng Việt của sách in “nắm vững, nắm chắc”; ở đây thêm nghĩa trong bài (抓紧时间: tranh thủ thời gian), như bản dịch bài khóa và cột tiếng Anh (to take advantage of (time)).
  vocab: [
    ['计划', 'jìhuà', 'n.', 'kế hoạch', 'kế hoạch'],
    ['待', 'dāi', 'v.', 'đãi', 'ở lại, lưu lại'],
    ['地方', 'dìfang', 'n.', 'địa phương', 'nơi, chỗ, địa phương'],
    ['风景', 'fēngjǐng', 'n.', 'phong cảnh', 'phong cảnh'],
    ['美', 'měi', 'adj.', 'mĩ', 'đẹp'],
    ['极了', 'jí le', '', 'cực liễu', 'cực kỳ, rất'],
    ['复习', 'fùxí', 'v.', 'phục tập', 'ôn tập'],
    ['功课', 'gōngkè', 'n.', 'công khóa', 'bài tập'],
    ['毕业', 'bì yè', '', 'tất nghiệp', 'tốt nghiệp'],
    ['抓紧', 'zhuājǐn', 'v.', 'trảo khẩn', 'nắm vững, nắm chắc (抓紧时间: tranh thủ thời gian)'],
    ['方面', 'fāngmiàn', 'n.', 'phương diện', 'phương diện, mặt, lĩnh vực'],
    ['古代', 'gǔdài', 'n.', 'cổ đại', 'cổ đại'],
    ['历史', 'lìshǐ', 'n.', 'lịch sử', 'lịch sử'],
    ['感兴趣', 'gǎn xìngqù', '', 'cảm hứng thú', 'có hứng thú, say mê'],
    ['教授', 'jiàoshòu', 'n.', 'giáo thụ', 'giáo sư'],
    ['一定', 'yídìng', 'adv.', 'nhất định', 'nhất định'],
    ['考上', 'kǎoshang', '', 'khảo thượng', 'thi đỗ'],
    ['考', 'kǎo', 'v.', 'khảo', 'thi'],
    ['让', 'ràng', 'v.', 'nhượng', 'để cho, bảo, khiến'],
    ['问题', 'wèntí', 'n.', 'vấn đề', 'vấn đề, câu hỏi'],
    ['应该', 'yīnggāi', 'aux.', 'ứng cai', 'nên'],
    ['想念', 'xiǎngniàn', 'v.', 'tưởng niệm', 'nhớ'],
    ['趟', 'tàng', 'mw.', 'thảng', 'chuyến (lượng từ)'],
  ],
  names: [
    ['哈尔滨', 'Hā’ěrbīn', 'Cáp Nhĩ Tân (tên địa danh)'],
    ['张大朋', 'Zhāng Dàpéng', 'Trương Đại Bằng (tên người)'],
    ['春节', 'Chūnjié', 'Tết Nguyên Đán'],
  ],
  // Bài này không có 注释 (chú thích). Điểm ngữ pháp theo đúng sách (trang 216–217). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có phiên âm và bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [],
  grammar: [
    {
      zh: '极了',
      title: 'Cực kỳ',
      key: [['听说哈尔滨冬天的风景美极了。', 'Tīngshuō Hā’ěrbīn dōngtiān de fēngjǐng měijí le.', 'Nghe nói phong cảnh Cáp Nhĩ Tân mùa đông đẹp vô cùng.']],
      pattern: 'adj. + 极了',
      note: '“Tính từ + 极了” biểu thị mức độ rất cao.',
      ex: [
        ['那个地方冬天冷极了。', 'Nàge dìfang dōngtiān lěng jí le.', 'Nơi đó mùa đông lạnh cực kỳ.'],
        ['那里的风景漂亮极了。', 'Nàli de fēngjǐng piàoliang jí le.', 'Phong cảnh ở đó đẹp vô cùng.'],
        ['他的汉语好极了。', 'Tā de Hànyǔ hǎo jí le.', 'Tiếng Trung của anh ấy giỏi cực kỳ.'],
      ],
      tip: '“极了” đứng sau tính từ, ở cuối câu: 冷极了, 美极了. Đã có “极了” thì không thêm “很”, “非常”, “太” trước tính từ: không nói 很冷极了. So sánh các cách nói mức độ cao đã học: 非常冷 (bài khóa: 那个地方冬天非常冷), 太冷了 (bài 16), 冷死了 (bài 20), 冷极了 — “极了” và “死了” mang sắc thái khẩu ngữ, cảm xúc mạnh.',
    },
    {
      zh: '想 / 要',
      title: 'Muốn / phải',
      key: [['我想考研究生，所以得抓紧时间复习复习。', 'Wǒ xiǎng kǎo yánjiūshēng, suǒyǐ děi zhuājǐn shíjiān fùxí fùxí.', 'Tôi muốn thi nghiên cứu sinh, cho nên phải tranh thủ thời gian ôn tập.']],
      note: '“想” và “要” đều biểu thị ý nguyện chủ quan. “想” thường biểu thị ý nguyện nhưng hành động chưa chắc được thực hiện. “要” biểu thị quyết tâm hành động, thường không dùng thể phủ định.',
      // Ví dụ ①② sách in “想 / 要” (dùng từ nào cũng được): ở đây in câu với “想”, câu tương đương với “要” trong ngoặc (=).
      // Ví dụ ④⑤ sách in kèm “（× 不要）”, “（× 想）” sau câu; ở đây ghi lời nhắc đó ở cột tiếng Việt.
      ex: [
        { ab: [['', '我想学英语，也想学日语。', 'Wǒ xiǎng xué Yīngyǔ, yě xiǎng xué Rìyǔ.', 'Tôi muốn học tiếng Anh, cũng muốn học tiếng Nhật. (Sách in “想 / 要”: dùng từ nào cũng được.)', '我要学英语，也要学日语。']] },
        { ab: [['', '我想买一件衣服，你和我一起去吗？', 'Wǒ xiǎng mǎi yí jiàn yīfu, nǐ hé wǒ yìqǐ qù ma?', 'Tôi muốn mua một chiếc áo, bạn đi cùng tôi không? (Sách in “想 / 要”: dùng từ nào cũng được.)', '我要买一件衣服，你和我一起去吗？']] },
        ['放假了，可是我不想去旅行，我要复习功课。', 'Fàng jià le, kěshì wǒ bù xiǎng qù lǚxíng, wǒ yào fùxí gōngkè.', 'Được nghỉ rồi, nhưng tôi không muốn đi du lịch, tôi phải ôn bài.'],
        ['我不想考研究生，可是我爸爸让我考。', 'Wǒ bù xiǎng kǎo yánjiūshēng, kěshì wǒ bàba ràng wǒ kǎo.', 'Tôi không muốn thi nghiên cứu sinh, nhưng bố tôi bảo tôi thi. (× 不要: không nói “我不要考研究生”.)'],
        ['我一定要考研究生。', 'Wǒ yídìng yào kǎo yánjiūshēng.', 'Tôi nhất định phải thi nghiên cứu sinh. (× 想: không nói “我一定想考研究生”.)'],
      ],
      tip: '“想” nghiêng về mong muốn, dự tính (có thể chưa làm): 我想去哈尔滨; “要” là đã quyết, sẽ làm: 我要复习功课. Muốn nói “không muốn” thì dùng “不想” (ví dụ ④), vì “不要” lại có nghĩa là “đừng” (câu cầu khiến, bài 24: 不要睡懒觉！). Nói “nhất định phải” dùng “一定要” (ví dụ ⑤). Trước “想” có thể thêm “很”, “真” (我很想去), trước “要” thì không. Ngoài ra “想” còn có nghĩa là “nhớ” (想家; bài khóa có “想念”: 你爸妈一定很想念你).',
    },
    {
      zh: '动量词',
      title: 'Động lượng từ',
      key: [['我得安排时间回家一趟。', 'Wǒ děi ānpái shíjiān huí jiā yí tàng.', 'Tôi phải sắp xếp thời gian về nhà một chuyến.']],
      note: 'Động lượng từ như “趟”, “次”, “遍” đặt sau động từ, biểu thị số lần của động tác.',
      // Ví dụ ②③ sách chú thích ngay trong câu: 两次（cì, lần）, 三遍（biàn, lần）; ở đây chuyển chú thích sang cột tiếng Việt.
      ex: [
        ['我想去一趟。', 'Wǒ xiǎng qù yí tàng.', 'Tôi muốn đi một chuyến.'],
        ['我们包了两次饺子。', 'Wǒmen bāo le liǎng cì jiǎozi.', 'Chúng tôi đã gói sủi cảo hai lần. (次 cì: lần)'],
        ['这个字他写了三遍。', 'Zhège zì tā xiě le sān biàn.', 'Chữ này anh ấy đã viết ba lần. (遍 biàn: lần)'],
      ],
      tip: 'Lượng từ đã học ở bài 9 (一瓶水, 一件衣服) đứng trước danh từ để đếm sự vật; động lượng từ đứng sau động từ để đếm số lần làm: động từ (+ 了) + số từ + động lượng từ (+ tân ngữ): 包了两次饺子, 写了三遍. Tân ngữ chỉ nơi chốn đứng trước hay sau đều được: 回家一趟 = 回一趟家. “趟” dùng cho việc đi lại (một chuyến đi rồi về), “遍” nhấn mạnh làm trọn từ đầu đến cuối (读一遍, 写三遍), “次” dùng chung cho số lần.',
    },
  ],
  // Sách không có phần 朗读 từ / âm tiết ở bài này (语音练习 là hai bài thơ cổ). `sounds` lấy một số từ trong hai bài thơ
  // (trang 217), chỉ dùng cho phần luyện nghe mở rộng; phiên âm như sách in, nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['bái rì', '白日', 'mặt trời; ban ngày'], ['Huáng Hé', '黄河', 'sông Hoàng Hà'], ['rù hǎi', '入海', 'chảy ra biển'], ['qiān lǐ', '千里', 'nghìn dặm'],
      ['yì céng lóu', '一层楼', 'một tầng lầu'], ['yuán shàng cǎo', '原上草', 'cỏ trên đồng'], ['yěhuǒ', '野火', 'lửa đồng (lửa cháy trên đồng hoang)'], ['chūnfēng', '春风', 'gió xuân'],
    ],
  },
  // 替换练习 trang 217: câu mẫu 爸爸妈妈让我回家。 (phần in nhạt là phần thay thế), bảng 2 cột, giữ đúng thứ tự in.
  subs: [
    {
      lines: ['{0}让我{1}。'],
      rows: [['爸爸妈妈', '回家'], ['老师', '背生词'], ['妈妈', '去买速冻饺子'], ['玛丽', '帮她做作业'], ['大卫', '去唱歌'], ['医生', '打针']],
      note: '“A + 让 + B + động từ”: A bảo / để B làm gì. 背生词 bèi shēngcí: học thuộc từ mới · 速冻饺子 sùdòng jiǎozi: sủi cảo đông lạnh · 帮她做作业: giúp cô ấy làm bài tập · 打针 dǎ zhēn: tiêm.',
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 217,
      parts: [
        // 朗读下列古诗 trang 217: sách in hai bài (一)(二), phiên âm bên trái, chữ Hán bên phải, không dịch; nghĩa tiếng Việt do trang web soạn.
        {
          zh: '朗读下列古诗（一）', vi: 'Đọc thành tiếng các bài thơ sau (1)', kind: 'read',
          sentences: [
            ['白日依山尽，', 'Bái rì yī shān jìn,', 'Mặt trời tựa núi lặn dần,'],
            ['黄河入海流。', 'Huáng Hé rù hǎi liú.', 'Sông Hoàng Hà chảy ra biển.'],
            ['欲穷千里目，', 'Yù qióng qiān lǐ mù,', 'Muốn nhìn xa tận nghìn dặm,'],
            ['更上一层楼。', 'Gèng shàng yì céng lóu.', 'Hãy lên thêm một tầng lầu.'],
          ],
        },
        {
          zh: '朗读下列古诗（二）', vi: 'Đọc thành tiếng các bài thơ sau (2)', kind: 'read',
          sentences: [
            ['离离原上草，', 'Lí lí yuán shàng cǎo,', 'Cỏ trên đồng xanh tốt um tùm,'],
            ['一岁一枯荣。', 'Yí suì yì kū róng.', 'Mỗi năm một lần héo khô rồi lại tươi tốt.'],
            ['野火烧不尽，', 'Yěhuǒ shāo bu jìn,', 'Lửa đồng đốt cũng không hết,'],
            ['春风吹又生。', 'Chūnfēng chuī yòu shēng.', 'Gió xuân thổi tới lại mọc lên.'],
          ],
        },
      ],
      note: 'Ghi chú thêm (ngoài sách): (一) là bài “登鹳雀楼” (Đăng Quán Tước lâu – Lên lầu Quán Tước) của Vương Chi Hoán (王之涣) đời Đường, âm Hán Việt: “Bạch nhật y sơn tận, Hoàng Hà nhập hải lưu. Dục cùng thiên lý mục, cánh thượng nhất tầng lâu.” (二) là bốn câu đầu bài “赋得古原草送别” (Phú đắc cổ nguyên thảo tống biệt) của Bạch Cư Dị (白居易) đời Đường, âm Hán Việt: “Ly ly nguyên thượng thảo, nhất tuế nhất khô vinh. Dã hỏa thiêu bất tận, xuân phong xuy hựu sinh.” Khi đọc thơ năm chữ, ngắt nhịp 2/3: Bái rì / yī shān jìn. Chú ý biến điệu: 一层 đọc yì céng, 一岁一枯 đọc yí suì yì kū; “不” trong 烧不尽 đọc nhẹ (shāo bu jìn).',
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 217, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 217, sets: ['fill'] },
    {
      n: '四', zh: '辨析并选词填空', vi: 'Phân biệt và chọn từ điền vào chỗ trống', page: 218, sets: ['xiangyao'],
      note: 'Sách không in đáp án. Câu 6 có hai chỗ trống, ở đây tách thành hai câu. Câu nào dùng cả “想” lẫn “要” đều tự nhiên thì cả hai đáp án đều được chấm đúng; xem giải thích sau khi làm.',
    },
    { n: '五', zh: '用“极了”改写句子', vi: 'Dùng “极了” viết lại câu', page: 218, sets: ['jile'] },
    { n: '六', page: 218, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 让 · 一定 · 应该 · 能 · 得',
      type: 'fill',
      items: [
        { q: '我们是学生，___努力学习。', options: BANK, answer: '应该', also: ['得'], vi: 'Chúng ta là học sinh, nên chăm chỉ học tập. (努力 nǔlì: cố gắng, nỗ lực)', explain: '“应该” (nên): việc đúng ra phải làm, như bài khóa: 回家看看也是应该的。 Dùng “得” (děi: phải) cũng đúng; nhưng mỗi từ dùng một lần thì “得” dành cho câu 2.' },
        { q: '时间太晚了，我___睡觉了。', options: BANK, answer: '得', also: ['应该'], vi: 'Muộn quá rồi, tôi phải đi ngủ thôi.', explain: '“得” (děi): phải, như bài 25: 时间太晚了，我得走了。 Dùng “应该” cũng được; nhưng mỗi từ dùng một lần thì “应该” dành cho câu 1.' },
        { q: '你这么用功，___能考上。', options: BANK, answer: '一定', vi: 'Bạn chăm chỉ như vậy, nhất định thi đỗ.', explain: 'Bài khóa: 你一定能考上。 Phó từ “一定” đứng trước trợ động từ “能”.' },
        { q: '你身体不舒服，___参加比赛吗？', options: BANK, answer: '能', vi: 'Bạn không khỏe, có tham gia thi đấu được không? (比赛 bǐsài: cuộc thi đấu)', explain: '“能” biểu thị có điều kiện, có khả năng làm việc gì (bài 22): 能参加比赛吗？' },
        { q: '老师___你去一趟教学楼。', options: BANK, answer: '让', vi: 'Thầy giáo bảo bạn đến tòa nhà giảng đường một chuyến. (教学楼 jiàoxuélóu: tòa nhà giảng đường)', explain: '“A + 让 + B + động từ”: A bảo B làm gì, như tên bài: 爸爸妈妈让我回家。 “一趟” là động lượng từ.' },
      ],
    },
    {
      id: 'xiangyao',
      title: 'Phân biệt “想” và “要” rồi điền vào chỗ trống',
      type: 'fill',
      items: [
        { q: '老师，我___去您家玩儿，可以吗？', options: XY, answer: '想', vi: 'Thưa thầy, em muốn đến nhà thầy chơi, được không ạ?', explain: 'Mới là mong muốn, còn phải hỏi thầy có đồng ý không (可以吗？) → “想”.' },
        { q: '妈妈，我___回家吃饭，您给我做一点儿好吃的。', options: XY, answer: '要', also: ['想'], vi: 'Mẹ ơi, con sẽ về nhà ăn cơm, mẹ nấu cho con chút gì ngon nhé.', explain: 'Đã quyết định về và báo trước để mẹ nấu cơm → “要” (quyết tâm hành động). Nói “想” (con muốn về ăn cơm) cũng tự nhiên.' },
        { q: '你别走，我有事儿___告诉你。', options: XY, answer: '要', also: ['想'], vi: 'Bạn đừng đi, tôi có việc cần nói với bạn. (告诉 gàosu: nói cho biết)', explain: '“有事儿要告诉你”: chắc chắn sẽ nói, nên bảo người kia đừng đi. Nói “想告诉你” cũng được.' },
        { q: '我不___上课了，我们去玩儿玩儿吧。', options: XY, answer: '想', vi: 'Tôi không muốn học nữa, chúng ta đi chơi một chút đi.', explain: 'Thể phủ định dùng “不想”; “要” thường không dùng thể phủ định (ví dụ ④: × 不要). “不要” lại có nghĩa là “đừng” (bài 24).' },
        { q: '我___去哈尔滨，可是有时间的时候我没有钱，有了钱我又没有时间。', options: XY, answer: '想', vi: 'Tôi muốn đi Cáp Nhĩ Tân, nhưng lúc có thời gian thì tôi không có tiền, có tiền rồi tôi lại không có thời gian.', explain: 'Chỉ là mong muốn, chưa thực hiện được → “想”.' },
        { q: '我___学习英语，我一定……去美国。', options: XY, answer: '要', also: ['想'], vi: 'Tôi muốn học tiếng Anh, tôi nhất định phải đi Mỹ.', explain: 'Vế sau là “一定要去美国” (đã quyết), nên việc học tiếng Anh cũng là quyết tâm → “要”. Dùng “想” cũng được.' },
        { q: '我要学习英语，我一定___去美国。', options: XY, answer: '要', vi: 'Tôi muốn học tiếng Anh, tôi nhất định phải đi Mỹ.', explain: '“一定要” = nhất định phải; không nói “一定想” (ví dụ ⑤: × 想).' },
      ],
    },
    {
      id: 'jile',
      title: 'Dùng “极了” viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 大卫喝醉酒了，头很疼。', prefix: '大卫喝醉酒了，', tiles: ['头', '疼', '极了'], answers: ['头疼极了'], end: '。', vi: 'Đại Vệ say rượu rồi, đầu đau kinh khủng.', explain: '“Tính từ + 极了” thay cho “很 + tính từ”; bỏ “很”: 头很疼 → 头疼极了.' },
        { prompt: '2. 她的房间很大。', tiles: ['她的', '房间', '大', '极了'], answers: ['她的房间大极了'], end: '。', vi: 'Phòng của cô ấy rộng cực kỳ.', explain: 'Không nói “很大极了”: đã có “极了” thì bỏ “很”.' },
        { prompt: '3. 哈尔滨的冬天很冷。', tiles: ['哈尔滨的', '冬天', '冷', '极了'], answers: ['哈尔滨的冬天冷极了'], end: '。', vi: 'Mùa đông ở Cáp Nhĩ Tân lạnh cực kỳ.', explain: 'Giống ví dụ ①: 那个地方冬天冷极了。' },
        { prompt: '4. 那个地方很远。', tiles: ['那个', '地方', '远', '极了'], answers: ['那个地方远极了'], end: '。', vi: 'Nơi đó xa cực kỳ.' },
        { prompt: '5. 玛丽的汉语很好。', tiles: ['玛丽的', '汉语', '好', '极了'], answers: ['玛丽的汉语好极了'], end: '。', vi: 'Tiếng Trung của Mary giỏi cực kỳ.', explain: 'Giống ví dụ ③: 他的汉语好极了。' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: 极了 · 想 / 要 · 让 · động lượng từ',
      type: 'mcq',
      items: [
        { q: '听说哈尔滨冬天的风景美___。', options: ['极了', '很', '非常'], answer: 0, say: '听说哈尔滨冬天的风景美极了。', vi: 'Nghe nói phong cảnh Cáp Nhĩ Tân mùa đông đẹp vô cùng.', explain: '“极了” đứng sau tính từ; “很”, “非常” phải đứng trước tính từ (很美, 非常美).' },
        { q: 'Chọn câu đúng: “Nơi đó mùa đông lạnh cực kỳ.”', options: ['那个地方冬天冷极了。', '那个地方冬天很冷极了。', '那个地方冬天极了冷。'], answer: 0, say: '那个地方冬天冷极了。', explain: 'Tính từ + 极了; không dùng thêm “很”.' },
        { q: '我___考研究生，可是我爸爸让我考。', options: ['不想', '不要', '没想'], answer: 0, say: '我不想考研究生，可是我爸爸让我考。', vi: 'Tôi không muốn thi nghiên cứu sinh, nhưng bố tôi bảo tôi thi.', explain: 'Phủ định của ý muốn dùng “不想”; “要” thường không dùng thể phủ định (ví dụ ④).' },
        { q: '我一定___考研究生。', options: ['要', '想', '了'], answer: 0, say: '我一定要考研究生。', vi: 'Tôi nhất định phải thi nghiên cứu sinh.', explain: '“一定要”: quyết tâm hành động; không nói “一定想” (ví dụ ⑤).' },
        { q: '放假了，可是我不想去旅行，我___复习功课。', options: ['要', '不要', '没'], answer: 0, say: '放假了，可是我不想去旅行，我要复习功课。', vi: 'Được nghỉ rồi, nhưng tôi không muốn đi du lịch, tôi phải ôn bài.', explain: '“要” biểu thị quyết tâm hành động.' },
        { q: '大概要回家几天，爸爸妈妈也___我回家。', options: ['让', '对', '给'], answer: 0, say: '大概要回家几天，爸爸妈妈也让我回家。', vi: 'Chắc sẽ về nhà mấy hôm, bố mẹ cũng bảo tôi về.', explain: '“A + 让 + B + động từ”: A bảo B làm gì.' },
        { q: '我___中国古代历史很感兴趣。', options: ['对', '在', '给'], answer: 0, say: '我对中国古代历史很感兴趣。', vi: 'Tôi rất có hứng thú với lịch sử Trung Quốc cổ đại.', explain: '“对 + điều gì + 感兴趣”: có hứng thú với điều gì.' },
        { q: '我得安排时间回家一___。', options: ['趟', '本', '件'], answer: 0, say: '我得安排时间回家一趟。', vi: 'Tôi phải sắp xếp thời gian về nhà một chuyến.', explain: '“趟” là động lượng từ dùng cho việc đi lại; “本”, “件” là lượng từ của danh từ (一本书, 一件衣服).' },
        { q: '我们包了两___饺子。', options: ['次', '本', '件'], answer: 0, say: '我们包了两次饺子。', vi: 'Chúng tôi đã gói sủi cảo hai lần.', explain: '“次”: lần (số lần của động tác). Động lượng từ đứng sau động từ, trước tân ngữ.' },
        { q: '这个字他写了三___。', options: ['遍', '本', '件'], answer: 0, say: '这个字他写了三遍。', vi: 'Chữ này anh ấy đã viết ba lần.', explain: '“遍”: lần (làm trọn từ đầu đến cuối).' },
        { q: '你这么用功，___能考上。', options: ['一定', '让', '对'], answer: 0, say: '你这么用功，一定能考上。', vi: 'Bạn chăm chỉ như vậy, nhất định thi đỗ.', explain: '“一定” là phó từ: nhất định, chắc chắn.' },
        { q: '回家看看也是___的，你爸妈一定很想念你。', options: ['应该', '让', '能'], answer: 0, say: '回家看看也是应该的，你爸妈一定很想念你。', vi: 'Về thăm nhà cũng là điều nên làm, bố mẹ bạn nhất định rất nhớ bạn.', explain: '“是应该的”: là điều nên làm.' },
      ],
    },
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: kế hoạch kỳ nghỉ',
      type: 'order',
      items: [
        { prompt: 'Nghe nói phong cảnh Cáp Nhĩ Tân mùa đông đẹp vô cùng.', tiles: ['听说', '哈尔滨', '冬天的', '风景', '美', '极了'], answers: ['听说哈尔滨冬天的风景美极了'], end: '。', vi: 'Nghe nói phong cảnh Cáp Nhĩ Tân mùa đông đẹp vô cùng.' },
        { prompt: 'Sắp tốt nghiệp rồi, tôi muốn thi nghiên cứu sinh.', tiles: ['快要', '毕业', '了', '我', '想', '考', '研究生'], answers: ['快要毕业了，我想考研究生'], end: '。', vi: 'Sắp tốt nghiệp rồi, tôi muốn thi nghiên cứu sinh.' },
        { prompt: 'Tôi rất có hứng thú với lịch sử Trung Quốc cổ đại.', tiles: ['我', '对', '中国', '古代', '历史', '很', '感兴趣'], answers: ['我对中国古代历史很感兴趣'], end: '。', vi: 'Tôi rất có hứng thú với lịch sử Trung Quốc cổ đại.' },
        { prompt: 'Bạn nhất định thi đỗ.', tiles: ['你', '一定', '能', '考上'], answers: ['你一定能考上'], end: '。', vi: 'Bạn nhất định thi đỗ.' },
        { prompt: 'Bố mẹ cũng bảo tôi về nhà.', tiles: ['爸爸妈妈', '也', '让', '我', '回家'], answers: ['爸爸妈妈也让我回家'], end: '。', vi: 'Bố mẹ cũng bảo tôi về nhà.' },
        { prompt: 'Tôi phải sắp xếp thời gian về nhà một chuyến.', tiles: ['我', '得', '安排', '时间', '回家', '一趟'], answers: ['我得安排时间回家一趟'], end: '。', vi: 'Tôi phải sắp xếp thời gian về nhà một chuyến.' },
      ],
    },
  ],
  write: '有听说过吗回让正应安',
}
