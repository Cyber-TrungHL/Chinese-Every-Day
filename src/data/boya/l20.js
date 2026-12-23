// Bài 20 · 看病人 · Thăm bệnh nhân (ôn tập đơn nguyên 4)
export default {
  n: 20,
  goal: 'Thăm hỏi người ốm, kể mình làm gì ở bệnh viện hay ở trường; nói sự thay đổi nhỏ với “tính từ + 一点儿了”, nhấn mạnh mức độ với “tính từ + 死了”, nói nguyên nhân với “因为（……所以……）”. Ôn toàn bộ ngữ pháp bài 16–19.',
  // Bài khóa trang 165–166; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 247).
  // Câu 9: bản dịch của sách in “trưa này”; ở đây sửa thành “trưa nay”. Câu 10: sách in “Mc Donald’s”, ở đây viết “McDonald’s” như ở mục Danh từ riêng.
  // Phiên âm câu 9 sách dùng dấu “、” giữa các món ăn; ở đây dùng dấu phẩy như các bài trước.
  dialogs: [
    {
      scene: 'Mary bị ốm phải nằm viện; Đại Vệ đến bệnh viện thăm bạn.',
      lines: [
        ['大卫', '玛丽，怎么样？现在好一点儿了吗？', 'Mǎlì, zěnmeyàng? Xiànzài hǎo yìdiǎnr le ma?', 'Mary, thế nào rồi? Bây giờ đỡ hơn chút nào chưa?'],
        ['玛丽', '好一点儿了。谢谢你来看我。', 'Hǎo yìdiǎnr le. Xièxie nǐ lái kàn wǒ.', 'Đỡ hơn rồi. Cảm ơn bạn đến thăm tôi.'],
        ['大卫', '别客气。不上课，也没有作业，挺舒服的吧？', 'Bié kèqi. Bú shàng kè, yě méiyǒu zuòyè, tǐng shūfu de ba?', 'Đừng khách sáo. Không đi học, cũng không có bài tập, thoải mái lắm phải không?'],
        ['玛丽', '不舒服。因为一个人吃，一个人睡，一个人玩儿，挺无聊的。', 'Bù shūfu. Yīnwèi yí ge rén chī, yí ge rén shuì, yí ge rén wánr, tǐng wúliáo de.', 'Không thoải mái, bởi vì ăn một mình, ngủ một mình, chơi một mình, vô vị lắm.'],
        ['大卫', '你在医院都干什么呢？', 'Nǐ zài yīyuàn dōu gàn shénme ne?', 'Bạn làm gì ở bệnh viện?'],
        ['玛丽', '看看书，听听音乐，打电话跟朋友聊聊天儿，睡睡觉，做做梦……', 'Kànkan shū, tīngting yīnyuè, dǎ diànhuà gēn péngyou liáoliao tiānr, shuìshui jiào, zuòzuo mèng……', 'Đọc sách, nghe nhạc, gọi điện thoại nói chuyện với bạn bè, ngủ, nằm mơ...'],
        ['大卫', '你太幸福了！我每天在学校背生词啦，听写啦，做作业啦，考试啦……累死了。', 'Nǐ tài xìngfú le! Wǒ měi tiān zài xuéxiào bèi shēngcí la, tīngxiě la, zuò zuòyè la, kǎo shì la……lèisǐ le.', 'Bạn thật quá hạnh phúc rồi. Tôi mỗi ngày ở trường học từ mới này, nghe viết này, làm bài tập này, thi này... mệt chết đi.'],
        ['玛丽', '那咱们换换，怎么样？你来医院住，我去上课。', 'Nà zánmen huànhuan, zěnmeyàng? Nǐ lái yīyuàn zhù, wǒ qù shàng kè.', 'Thế chúng ta đổi nhau, thế nào? Bạn đến nằm viện, tôi đi học.'],
        ['大卫', '好啊，不过你得问问医生行不行。如果医生同意的话，咱们就换。对了，你中午想吃什么？米饭、炒菜、面条儿，还是饺子？', 'Hǎo a, búguò nǐ děi wènwen yīshēng xíng bu xíng. Rúguǒ yīshēng tóngyì dehuà, zánmen jiù huàn. Duì le, nǐ zhōngwǔ xiǎng chī shénme? Mǐfàn, chǎo cài, miàntiáor, háishi jiǎozi?', 'Được thôi, nhưng bạn phải đi hỏi bác sỹ xem được không. Nếu như bác sỹ đồng ý, thì chúng ta đổi. Đúng rồi, trưa nay bạn muốn ăn gì? Cơm, món xào, mì, hay là sủi cảo?'],
        ['玛丽', '麦当劳！我想吃鸡肉汉堡。', 'Màidāngláo! Wǒ xiǎng chī jīròu hànbǎo.', 'McDonald’s! Tôi muốn ăn hamburger thịt gà.'],
        ['大卫', '你不是病人吗？身体不好，还得吃药……吃面条儿吧！', 'Nǐ bú shì bìngrén ma? Shēntǐ bù hǎo, hái děi chī yào…… Chī miàntiáor ba!', 'Bạn không phải là bệnh nhân à? Sức khỏe không tốt, còn phải uống thuốc... Ăn mì đi!'],
      ],
      questions: [
        { q: '玛丽现在怎么样？', vi: 'Bây giờ Mary thế nào?', options: ['好一点儿了', '还没有好，很累', '已经好了，明天去上课'], answer: 0 },
        { q: 'Vì sao Mary thấy ở bệnh viện không thoải mái?', options: ['Vì ăn một mình, ngủ một mình, chơi một mình, rất buồn chán.', 'Vì ở bệnh viện có rất nhiều bài tập.', 'Vì bác sĩ không cho bạn ấy nghe nhạc.'], answer: 0 },
        { q: '玛丽中午想吃什么？', vi: 'Buổi trưa Mary muốn ăn gì?', options: ['面条儿', '饺子', '麦当劳的鸡肉汉堡'], answer: 2, explain: 'Mary muốn ăn hamburger gà của McDonald’s, nhưng Đại Vệ nói Mary là người bệnh, còn phải uống thuốc, nên ăn mì.' },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 166–167.
  // 别 in thành mục phụ dưới 别客气. 别客气, 聊天儿, 做梦, 考试 sách không ghi từ loại; 对了 sách ghi “v.”, giữ như sách.
  // 考试: cột Hán Việt của sách in “khảo thức” (lỗi in, 试 đọc là “thí”); ở đây sửa thành “khảo thí”.
  vocab: [
    ['看', 'kàn', 'v.', 'khán', 'nhìn, xem, thăm'],
    ['别客气', 'bié kèqi', '', 'biệt khách khí', 'đừng khách sáo'],
    ['别', 'bié', 'adv.', 'biệt', 'đừng'],
    ['因为', 'yīnwèi', 'conj.', 'nhân vi', 'bởi vì'],
    ['无聊', 'wúliáo', 'adj.', 'vô liêu', 'buồn, vô vị'],
    ['医院', 'yīyuàn', 'n.', 'y viện', 'bệnh viện'],
    ['聊天儿', 'liáotiānr', '', 'liêu thiên nhi', 'nói chuyện, trò chuyện'],
    ['做梦', 'zuò mèng', '', 'tố mộng', 'nằm mơ'],
    ['幸福', 'xìngfú', 'adj.', 'hạnh phúc', 'hạnh phúc'],
    ['背', 'bèi', 'v.', 'bối, bội', 'thuộc lòng'],
    ['生词', 'shēngcí', 'n.', 'sinh từ', 'từ mới'],
    ['考试', 'kǎo shì', '', 'khảo thí', 'thi'],
    ['累', 'lèi', 'adj.', 'lụy', 'mệt'],
    ['死', 'sǐ', 'v./adj.', 'tử', 'chết, mất'],
    ['住', 'zhù', 'v.', 'trú', 'sống, cư trú'],
    ['问', 'wèn', 'v.', 'vấn', 'hỏi'],
    ['医生', 'yīshēng', 'n.', 'y sinh', 'bác sĩ'],
    ['同意', 'tóngyì', 'v.', 'đồng ý', 'đồng ý'],
    ['对了', 'duì le', 'v.', 'đối liễu', 'đúng rồi'],
    ['炒', 'chǎo', 'v.', 'sao', 'xào'],
    ['菜', 'cài', 'n.', 'thái', 'rau, món ăn'],
    ['面条儿', 'miàntiáor', 'n.', 'diện điều nhi', 'mì sợi'],
    ['鸡肉', 'jīròu', 'n.', 'kê nhục', 'thịt gà'],
    ['汉堡', 'hànbǎo', 'n.', 'hán bảo', 'bánh hamburger, bánh mì kẹp'],
    ['病人', 'bìngrén', 'n.', 'bệnh nhân', 'bệnh nhân'],
    ['身体', 'shēntǐ', 'n.', 'thân thể', 'sức khỏe, thân thể'],
    ['药', 'yào', 'n.', 'dược', 'thuốc'],
  ],
  names: [
    ['麦当劳', 'Màidāngláo', 'McDonald’s (thương hiệu đồ ăn nhanh)'],
  ],
  // Chú thích & tổng kết ngữ pháp theo đúng sách (trang 168–169). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ ①② sách không dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn.
  notes: [
    {
      zh: '好一点儿了',
      title: 'Tốt hơn chút rồi',
      // Phần tiếng Trung của sách ghi “adj. + 一点儿了”; phần tiếng Việt ghi “tính từ + 一点儿”. Giữ đúng câu tiếng Việt của sách.
      body: '“tính từ + 一点儿” biểu thị thay đổi nhỏ.',
      ex: [
        ['我现在舒服一点儿了。', 'Wǒ xiànzài shūfu yìdiǎnr le.', 'Bây giờ tôi dễ chịu hơn một chút rồi.'],
        ['他的房间干净一点儿了。', 'Tā de fángjiān gānjìng yìdiǎnr le.', 'Phòng của anh ấy sạch sẽ hơn một chút rồi.'],
      ],
      tip: 'Phần tiếng Trung của sách ghi đủ là “adj. + 一点儿了”: chữ “了” cuối câu cho biết tình hình đã đổi khác so với trước (trước ốm, bây giờ đỡ hơn). Sau tính từ đã có “一点儿” thì không thêm “很” (không nói 很好一点儿了). Đừng nhầm với “有点儿 + tính từ” ở bài 14: 有点儿累 = hơi mệt; 好一点儿了 = đỡ hơn một chút rồi.',
    },
    {
      zh: '累死了',
      title: 'Mệt chết mất',
      body: '“tính từ + 死了” biểu thị ở mức độ cao.',
      ex: [
        ['人太多，挤死了。', 'Rén tài duō, jǐsǐ le.', 'Đông người quá, chen chúc chết mất.'],
        ['今天零下十度，冷死了。', 'Jīntiān língxià shí dù, lěngsǐ le.', 'Hôm nay âm 10 độ, lạnh chết mất.'],
      ],
      tip: '“死了” ở đây chỉ nhấn mạnh mức độ rất cao (… chết mất, … chết đi được), không có nghĩa là chết thật. Đây là cách nói khẩu ngữ, hay dùng để than: 累死了, 热死了, 饿死了 (đói chết mất); cũng dùng được với điều vui: 高兴死了 (vui chết đi được).',
    },
    {
      zh: '因为',
      // Sách không in tiêu đề tiếng Việt riêng (chỉ in lại “因为”); title lấy theo nghĩa ở bảng từ mới.
      title: 'Bởi vì',
      body: '“因为” biểu thị nguyên nhân trong câu phức nhân - quả, có thể dùng độc lập, cũng có thể kết hợp cùng với “所以”.',
      ex: [
        ['因为明天上午有课，所以我要早一点儿起床。', 'Yīnwèi míngtiān shàngwǔ yǒu kè, suǒyǐ wǒ yào zǎo yìdiǎnr qǐ chuáng.', 'Vì sáng mai có tiết học nên tôi phải dậy sớm hơn một chút.'],
        { ab: [
          ['A', '你好像很喜欢吃面食。', 'Nǐ hǎoxiàng hěn xǐhuan chī miànshí.', 'Hình như bạn rất thích ăn đồ làm từ bột mì.'],
          ['B', '对，因为我是北方人。', 'Duì, yīnwèi wǒ shì běifāngrén.', 'Đúng vậy, vì tôi là người miền Bắc.'],
        ] },
      ],
      tip: 'Trong bài khóa “因为” dùng một mình: 不舒服。因为一个人吃，一个人睡，一个人玩儿，挺无聊的。 Vế có “因为” (nguyên nhân) thường đứng trước, vế có “所以” (kết quả) đứng sau; tiếng Trung dùng được cả hai từ trong cùng một câu: 因为……，所以…… = vì… nên….',
    },
  ],
  grammar: [],
  // 单元语言点小结 · Tổng kết điểm ngữ pháp (trang 168–169): [语言点, tên tiếng Việt, 例句, 课号]
  // Tên tiếng Việt lấy theo tiêu đề tiếng Việt của sách ở mục 语言点 các bài 16–19.
  // Riêng “了（1）” (bài 19) sách không in tiêu đề tiếng Việt; ở đây ghi lại công thức.
  summary: [
    ['太……了', 'quá... / ... lắm', '明天又是周末，太高兴了！', 16],
    ['动词重叠', 'Động từ lặp lại', '周末可以好好儿玩儿玩儿，你不喜欢吗？', 16],
    ['地点状语', 'Trạng ngữ chỉ địa điểm', '在宿舍里看看电视，上上网，洗洗衣服，做做作业，睡睡懒觉……', 16],
    ['（是）A 还是 B', 'A hay là B', '你们一般坐公共汽车还是打车？', 17],
    ['就是', 'Chính là', '我最喜欢吃的就是饺子。', 17],
    ['会（1）', 'Biết (1)', '你们会包吗？', 17],
    ['列举：A 啦，B 啦，C 啦……', 'Liệt kê', '以前，过生日啦，过节啦，来客人啦，常常包饺子。', 18],
    ['得（děi）', 'Phải', '做馅儿就得花很多时间呢。', 18],
    ['反问句（1）：不是……吗', 'Câu phản vấn (1)', '超市不是有速冻饺子吗？', 18],
    ['如果……（的话），就……', 'Nếu... thì', '如果想吃的话，就去买一袋。', 18],
    ['了（1）：V（+ NP）+ 了', '“了” (1): Động từ (+ cụm danh từ) + 了', '现在已经习惯了。/ 你这么早就来（教室）了。', 19],
    ['“就”和“才”', '“就” và “才”', '你这么早就来了？/ 有时候夜里两点才睡。', 19],
    ['还', 'vẫn', '不好意思，这还没习惯。', 19],
    ['年龄表达法', 'Cách biểu đạt tuổi tác', '那时候您多大年纪？', 19],
  ],
  // 语音练习 trang 169: sách xếp thành 5 nhóm đối lập vận mẫu, mỗi nhóm 6 từ in thành 2 dòng:
  // an—ang · en—eng · in—ing · uan—üan · un—ün (giữ đúng thứ tự in, đọc từng dòng từ trái sang phải).
  // Sách không in nhãn “朗读” ở bài này. Nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['ānxiáng', '安详', 'điềm tĩnh, thanh thản'], ['bàngwǎn', '傍晚', 'chập tối, lúc chiều tối'], ['chǎnliàng', '产量', 'sản lượng'],
      ['fánmáng', '繁忙', 'bận rộn'], ['jiāngshān', '江山', 'giang sơn, non sông'], ['tǎndàng', '坦荡', 'thẳng thắn, rộng rãi'],
      ['běnnéng', '本能', 'bản năng'], ['chéngběn', '成本', 'giá thành, chi phí'], ['chéngfèn', '成分', 'thành phần'],
      ['děngfēn', '等分', 'chia đều'], ['zhēnzhèng', '真正', 'chân chính, thực sự'], ['zhēnchéng', '真诚', 'chân thành'],
      ['xīnqíng', '心情', 'tâm trạng'], ['jìnxíng', '进行', 'tiến hành'], ['jīnxīng', '金星', 'sao Kim'],
      ['pǐnxìng', '品性', 'phẩm chất, tính nết'], ['qīngpín', '清贫', 'thanh bần, nghèo khó'], ['yīnyǐng', '阴影', 'bóng râm, bóng tối'],
      ['huányuán', '还原', 'hoàn nguyên, khôi phục'], ['zhuǎn yuàn', '转院', 'chuyển viện'], ['wánquán', '完全', 'hoàn toàn'],
      ['xuánzhuǎn', '旋转', 'xoay tròn'], ['yuánhuán', '圆环', 'vòng tròn'], ['juān kuǎn', '捐款', 'quyên góp tiền'],
      ['wēnxùn', '温驯', 'hiền lành, dễ bảo (con vật)'], ['chūnyùn', '春运', 'mùa cao điểm đi lại dịp Tết'], ['xúnwèn', '询问', 'hỏi han, dò hỏi'],
      ['zūnxún', '遵循', 'tuân theo'], ['qúnhūn', '群婚', 'quần hôn (hôn nhân tập thể)'], ['túnjūn', '屯军', 'đóng quân'],
    ],
  },
  // Bài này không có 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 169,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        // 绕口令 trang 170: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
        {
          zh: '绕口令', vi: 'Bài vè', kind: 'read',
          sentences: [
            ['四是四，十是十，', 'Sì shì sì, shí shì shí,', 'Bốn là bốn, mười là mười,'],
            ['十四是十四，四十是四十。', 'Shísì shì shísì, sìshí shì sìshí.', 'Mười bốn là mười bốn, bốn mươi là bốn mươi.'],
            ['谁说四十是十四，', 'Shéi shuō sìshí shì shísì,', 'Ai nói bốn mươi là mười bốn,'],
            ['就罚谁四十。', 'Jiù fá shéi sìshí.', 'thì phạt người đó bốn mươi.'],
            ['谁说十四是四十，', 'Shéi shuō shísì shì sìshí,', 'Ai nói mười bốn là bốn mươi,'],
            ['就罚谁十四。', 'Jiù fá shéi shísì.', 'thì phạt người đó mười bốn.'],
          ],
        },
      ],
    },
    { n: '二', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 170, sets: ['fill1', 'fill2'] },
    { n: '三', zh: '用指定的词语改写句子', vi: 'Dùng từ cho sẵn viết lại câu', page: 170, sets: ['rewrite'] },
    {
      n: '四', zh: '用所给的词语完成句子', vi: 'Dùng từ cho sẵn hoàn thành câu', page: 171, sets: ['complete'],
      note: 'Sách để trống để người học tự viết. Ở đây mỗi câu có một cách hoàn thành gợi ý để chọn câu đúng ngữ pháp; bạn có thể tự đặt câu khác với từ cho sẵn.',
    },
    { n: '五', page: 171, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 幸福 · 无聊 · 累 · 舒服 · 做梦',
      type: 'fill',
      items: [
        { q: '我觉得最___的就是睡懒觉。', options: ['幸福', '无聊', '累', '舒服', '做梦'], answer: '幸福', also: ['舒服'], vi: 'Tôi thấy điều hạnh phúc nhất chính là ngủ nướng.', explain: '“最舒服的就是睡懒觉” (dễ chịu nhất là ngủ nướng) cũng đúng; nhưng mỗi từ chỉ dùng một lần thì “舒服” dành cho câu 5.' },
        { q: '每个人睡觉的时候都会___。', options: ['幸福', '无聊', '累', '舒服', '做梦'], answer: '做梦', vi: 'Ai ngủ cũng đều có lúc nằm mơ.' },
        { q: '我周末和朋友去游泳了，___死了。', options: ['幸福', '无聊', '累', '舒服', '做梦'], answer: '累', vi: 'Cuối tuần tôi đi bơi với bạn, mệt chết đi được.', explain: '“tính từ + 死了” biểu thị mức độ rất cao, như bài khóa: 累死了.' },
        { q: '他觉得这个电影没有意思，有点儿___。', options: ['幸福', '无聊', '累', '舒服', '做梦'], answer: '无聊', vi: 'Anh ấy thấy bộ phim này không hay, hơi chán.', explain: '“没有意思” (không thú vị) đi với “无聊” (buồn chán, vô vị).' },
        { q: '今天身体有点儿不___，没上课。', options: ['幸福', '无聊', '累', '舒服', '做梦'], answer: '舒服', vi: 'Hôm nay trong người hơi không khỏe, nên không đi học.', explain: '“不舒服” nói về sức khỏe nghĩa là “không khỏe, khó chịu trong người”.' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 问 · 看 · 换 · 背 · 住 · 炒',
      type: 'fill',
      items: [
        { q: '你等我一下儿，我去___一下儿衣服。', options: ['问', '看', '换', '背', '住', '炒'], answer: '换', vi: 'Bạn đợi tôi một chút, tôi đi thay quần áo đã.' },
        { q: '玛丽现在___在医院，我们下午去……她吧。', options: ['问', '看', '换', '背', '住', '炒'], answer: '住', vi: 'Bây giờ Mary đang nằm viện…', explain: '“住在医院” = nằm viện (ở trong bệnh viện).' },
        { q: '玛丽现在住在医院，我们下午去___她吧。', options: ['问', '看', '换', '背', '住', '炒'], answer: '看', vi: 'Bây giờ Mary đang nằm viện, chiều nay chúng ta đi thăm bạn ấy nhé.', explain: '“看” ngoài nghĩa “nhìn, xem” còn có nghĩa “thăm”, như bài khóa: 谢谢你来看我.' },
        { q: '天气有点儿冷，我想吃点儿___菜。', options: ['问', '看', '换', '背', '住', '炒'], answer: '炒', vi: 'Trời hơi lạnh, tôi muốn ăn chút món xào.', explain: '“炒菜” = món xào (bài khóa: 米饭、炒菜、面条儿).' },
        { q: '我不知道，你___别的同学吧。', options: ['问', '看', '换', '背', '住', '炒'], answer: '问', vi: 'Tôi không biết, bạn hỏi bạn học khác đi.' },
        { q: '你自己去吧，明天有听写，我得___生词。', options: ['问', '看', '换', '背', '住', '炒'], answer: '背', vi: 'Bạn tự đi nhé, ngày mai có nghe viết, tôi phải học thuộc từ mới.', explain: '“背生词” = học thuộc từ mới (bài khóa: 我每天在学校背生词啦……).' },
      ],
    },
    {
      id: 'rewrite',
      title: 'Dùng từ cho sẵn viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 一瓶水二十块，很贵。（太……了）', tiles: ['一瓶水', '二十块', '太', '贵', '了'], answers: ['一瓶水二十块，太贵了'], end: '！', vi: 'Một chai nước 20 đồng, đắt quá!', explain: '“太……了” thay cho “很”, thường dùng để cảm thán, có khi mang ý “quá mức” (bài 16).' },
        {
          prompt: '2. 你喝什么？茶、咖啡、果汁？（是……还是……）', tiles: ['你', '是', '喝茶', '喝咖啡', '还是', '喝果汁'],
          answers: ['你是喝茶、喝咖啡，还是喝果汁', '你是喝茶、喝果汁，还是喝咖啡', '你是喝咖啡、喝茶，还是喝果汁', '你是喝咖啡、喝果汁，还是喝茶', '你是喝果汁、喝茶，还是喝咖啡', '你是喝果汁、喝咖啡，还是喝茶'],
          end: '？', vi: 'Bạn uống trà, cà phê hay là nước ép trái cây?', explain: 'Câu hỏi lựa chọn “（是）A 还是 B” (bài 17): có ba lựa chọn thì “还是” đứng trước lựa chọn cuối cùng. Câu đã có “还是” thì không thêm “吗”.',
        },
        {
          prompt: '3. 周末我有很多安排，看电影，听音乐会，去朋友家。（A 啦，B 啦，C 啦……）', prefix: '周末我有很多安排，', tiles: ['看电影', '听音乐会', '去朋友家', '啦', '啦', '啦'],
          answers: ['看电影啦，听音乐会啦，去朋友家啦', '看电影啦，去朋友家啦，听音乐会啦', '听音乐会啦，看电影啦，去朋友家啦', '听音乐会啦，去朋友家啦，看电影啦', '去朋友家啦，看电影啦，听音乐会啦', '去朋友家啦，听音乐会啦，看电影啦'],
          end: '……', vi: 'Cuối tuần tôi có nhiều việc lắm: nào là xem phim, nào là nghe hòa nhạc, nào là đến nhà bạn…', explain: 'Liệt kê “A 啦，B 啦，C 啦……” (bài 18): “啦” đặt sau từng mục.',
        },
        { prompt: '4. 明天是她妈妈的生日，她得回家。（不是……吗）', tiles: ['明天', '不是', '她妈妈的', '生日', '吗'], answers: ['明天不是她妈妈的生日吗'], end: '？她得回家。', vi: 'Ngày mai chẳng phải là sinh nhật mẹ cô ấy sao? Cô ấy phải về nhà.', explain: 'Câu phản vấn “不是……吗” nhấn mạnh sự khẳng định (bài 18): ai cũng biết mai là sinh nhật mẹ cô ấy. Cũng có thể đặt câu phản vấn ở vế sau: 明天是她妈妈的生日，她不是得回家吗？' },
        { prompt: '5. 明天天气好，我们去购物中心买东西吧。（如果……的话，就……）', tiles: ['如果', '明天', '天气', '好', '的话', '我们', '就', '去购物中心', '买东西', '吧'], answers: ['如果明天天气好的话，我们就去购物中心买东西吧', '明天如果天气好的话，我们就去购物中心买东西吧'], end: '。', vi: 'Nếu ngày mai trời đẹp thì chúng ta đi trung tâm thương mại mua đồ nhé.', explain: '“如果” ở vế trước nêu giả thiết, “就” ở vế sau đứng sau chủ ngữ, trước động từ (bài 18).' },
      ],
    },
    {
      id: 'complete',
      title: 'Dùng từ cho sẵn hoàn thành câu',
      type: 'mcq',
      items: [
        { q: '1. 我觉得最幸福的事儿______。（就是）', options: ['就是周末睡懒觉', '周末睡懒觉就是', '就周末是睡懒觉'], answer: 0, say: '我觉得最幸福的事儿就是周末睡懒觉。', vi: 'Tôi thấy việc hạnh phúc nhất chính là cuối tuần ngủ nướng.', explain: '“就是” dùng để nhấn mạnh: chính là… (bài 17: 我最喜欢吃的就是饺子).' },
        { q: '2. ______，我想早一点儿睡觉。（因为）', options: ['因为今天太累了', '所以今天太累了', '今天太累了因为'], answer: 0, say: '因为今天太累了，我想早一点儿睡觉。', vi: 'Vì hôm nay mệt quá nên tôi muốn đi ngủ sớm một chút.', explain: '“因为” mở đầu vế nêu nguyên nhân; “所以” dùng cho vế kết quả.' },
        { q: '3. 昨天晚上，大卫和朋友去酒吧了，______。（才）', options: ['夜里两点才回宿舍', '夜里两点就回宿舍', '才夜里两点回宿舍'], answer: 0, say: '昨天晚上，大卫和朋友去酒吧了，夜里两点才回宿舍。', vi: 'Tối qua Đại Vệ đi quán bar với bạn, 2 giờ đêm mới về ký túc xá.', explain: '“才” đứng sau từ chỉ thời gian, trước động từ, nhấn mạnh việc xảy ra muộn (bài 19). Câu có “才” không thêm “了” ở cuối.' },
        { q: '4. 我们的校园里有图书馆，______。（还）', options: ['还有超市和银行', '有超市和银行还', '还超市和银行有'], answer: 0, say: '我们的校园里有图书馆，还有超市和银行。', vi: 'Trong khuôn viên trường chúng tôi có thư viện, còn có siêu thị và ngân hàng.', explain: '“还” đứng trước động từ, biểu thị tăng thêm (bài 19: 我有中国朋友、美国朋友，还有日本朋友).' },
        { q: '5. 我觉得身体不舒服，______。（得）', options: ['得去医院看看', '去医院看看得', '去得医院看看'], answer: 0, say: '我觉得身体不舒服，得去医院看看。', vi: 'Tôi thấy trong người không khỏe, phải đi bệnh viện khám xem sao.', explain: '“得” (děi) đứng trước động từ, biểu thị phải làm, bất đắc dĩ (bài 18).' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'sentence',
      title: 'Sắp xếp thành câu: 好一点儿了 · 累死了 · 因为……所以……',
      type: 'order',
      items: [
        { prompt: 'Bây giờ tôi đỡ hơn một chút rồi.', tiles: ['我', '现在', '好', '一点儿', '了'], answers: ['我现在好一点儿了', '现在我好一点儿了'], end: '。', vi: 'Bây giờ tôi đỡ hơn một chút rồi.' },
        { prompt: 'Phòng của anh ấy sạch hơn một chút rồi.', tiles: ['他的', '房间', '干净', '一点儿', '了'], answers: ['他的房间干净一点儿了'], end: '。', vi: 'Phòng của anh ấy sạch hơn một chút rồi.' },
        { prompt: 'Đông người quá, chen chúc chết mất.', tiles: ['人', '太', '多', '挤', '死', '了'], answers: ['人太多，挤死了'], end: '。', vi: 'Đông người quá, chen chúc chết mất.' },
        { prompt: 'Ngày nào cũng học thuộc từ mới, mệt chết đi được.', tiles: ['每天', '背', '生词', '累', '死', '了'], answers: ['每天背生词，累死了'], end: '。', vi: 'Ngày nào cũng học thuộc từ mới, mệt chết đi được.' },
        { prompt: 'Vì sáng mai có tiết học nên tôi phải dậy sớm hơn một chút.', tiles: ['因为', '明天上午', '有课', '所以', '我', '要', '早一点儿', '起床'], answers: ['因为明天上午有课，所以我要早一点儿起床'], end: '。', vi: 'Vì sáng mai có tiết học nên tôi phải dậy sớm hơn một chút.' },
        { prompt: 'Tôi không đi học vì trong người không khỏe.', tiles: ['我', '没', '上课', '因为', '身体', '不', '舒服'], answers: ['我没上课，因为身体不舒服', '因为身体不舒服，我没上课'], end: '。', vi: 'Tôi không đi học vì trong người không khỏe.' },
        { prompt: 'Ở bệnh viện tôi đọc sách, nghe nhạc.', tiles: ['我', '在医院', '看看', '书', '听听', '音乐'], answers: ['我在医院看看书，听听音乐', '我在医院听听音乐，看看书'], end: '。', vi: 'Ở bệnh viện tôi đọc sách, nghe nhạc.', explain: 'Trạng ngữ chỉ địa điểm “在医院” đặt trước động từ; động từ lặp lại “看看, 听听” mang ý thoải mái, tùy ý (bài 16).' },
      ],
    },
    {
      id: 'review',
      title: 'Ôn tập ngữ pháp đơn nguyên 4 (bài 16–19)',
      type: 'mcq',
      items: [
        { q: '明天又是周末，______！', options: ['太高兴了', '太高兴', '很高兴了'], answer: 0, say: '明天又是周末，太高兴了！', explain: '“太……了” biểu thị trình độ cao, thường dùng khi cảm thán (bài 16).' },
        { q: '周末可以好好儿______，你不喜欢吗？', options: ['玩儿玩儿', '玩儿了玩儿', '玩儿一玩儿了'], answer: 0, say: '周末可以好好儿玩儿玩儿，你不喜欢吗？', explain: 'Động từ lặp lại biểu thị sự thoải mái, tùy ý (bài 16).' },
        { q: '大卫______。', options: ['在北京大学学习汉语', '学习汉语在北京大学', '学习在北京大学汉语'], answer: 0, say: '大卫在北京大学学习汉语。', explain: 'Trạng ngữ chỉ địa điểm “在 + nơi chốn” đặt trước động từ (bài 16), khác trật tự tiếng Việt.' },
        { q: '你喝茶______喝咖啡？', options: ['还是', '和', '也'], answer: 0, say: '你喝茶还是喝咖啡？', explain: 'Câu hỏi lựa chọn dùng “还是”, cuối câu không thêm “吗” (bài 17).' },
        { q: '我最喜欢吃的______饺子。', options: ['就是', '是就', '就'], answer: 0, say: '我最喜欢吃的就是饺子。', explain: '“就是” dùng để nhấn mạnh (bài 17).' },
        { q: 'A：你______包饺子吗？\nB：会一点儿。', options: ['会', '是', '在'], answer: 0, say: '你会包饺子吗？', explain: '“会” đứng trước động từ, biểu thị năng lực có được nhờ học (bài 17).' },
        { q: '我们大学有很多国家的留学生，美国___，日本___，英国___……', options: ['啦', '吗', '呢'], answer: 0, say: '我们大学有很多国家的留学生，美国啦，日本啦，英国啦……', explain: 'Liệt kê: A 啦，B 啦，C 啦…… (bài 18).' },
        { q: '明天早上八点有课，我______七点起床。', options: ['得', '会', '还是'], answer: 0, say: '明天早上八点有课，我得七点起床。', explain: '“得” (děi) đứng trước động từ, biểu thị phải làm, bất đắc dĩ (bài 18).' },
        { q: 'A：我不会说英语。\nB：你______美国人吗？', options: ['不是', '是不', '没是'], answer: 0, say: '你不是美国人吗？', explain: 'Câu phản vấn “不是……吗” nhấn mạnh sự khẳng định: bạn là người Mỹ cơ mà (sao lại không biết nói tiếng Anh)? (bài 18)' },
        { q: '如果下午没课的话，我们______去逛商店。', options: ['就', '才', '还'], answer: 0, say: '如果下午没课的话，我们就去逛商店。', explain: '“如果……（的话），就……”: “就” ở vế sau nói kết quả của giả thiết (bài 18).' },
        { q: '我以前不习惯北京的生活，现在习惯______。', options: ['了', '吗', '呢'], answer: 0, say: '我以前不习惯北京的生活，现在习惯了。', explain: '“了” ở cuối câu biểu thị xuất hiện tình huống mới (bài 19).' },
        { q: 'A：昨天下雨了吗？\nB：昨天______下雨。', options: ['没', '不', '没有了'], answer: 0, say: '昨天没下雨。', explain: 'Hình thức phủ định của “V + 了” là “没 + V”, bỏ “了” (bài 19).' },
        { q: '玛丽七点半就去教室了，大卫八点半______去。', options: ['才', '就', '还'], answer: 0, say: '玛丽七点半就去教室了，大卫八点半才去。', explain: '“就” nhấn mạnh sớm / nhanh, “才” nhấn mạnh muộn / chậm (bài 19).' },
        { q: '已经夜里十二点了，他______在学习。', options: ['还', '才', '就'], answer: 0, say: '已经夜里十二点了，他还在学习。', explain: '“还” biểu thị trạng thái không thay đổi: vẫn (bài 19).' },
        { q: 'A：爷爷，您______？\nB：六十八。', options: ['多大年纪', '几岁', '多大了吗'], answer: 0, say: '爷爷，您多大年纪？', explain: 'Hỏi tuổi người lớn tuổi dùng “您” và “多大年纪”; hỏi trẻ dưới 10 tuổi dùng “几岁”, hỏi tuổi thông thường dùng “多大” (bài 19).' },
      ],
    },
  ],
  write: '因医院累住菜鸡肉身体',
}
