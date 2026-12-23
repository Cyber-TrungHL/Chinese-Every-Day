// Bài 25 · 你该多锻炼锻炼了 · Bạn nên luyện tập nhiều hơn (ôn tập đơn nguyên 5)
export default {
  n: 25,
  goal: 'Nói về việc tập thể dục, rèn luyện sức khỏe (Thái cực quyền, chạy bộ, tản bộ); phân biệt các trợ động từ 会 · 可以 · 能 · 要 · 得; dùng “该 + VP + 了” (đến lúc nên làm gì), “别 + VP + 了” (đừng… nữa), “没 + NP + 了” (không còn… nữa). Ôn toàn bộ ngữ pháp bài 21–25.',
  // Bài khóa trang 198–200; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 249–250).
  // Bản dịch của sách chia bài khóa thành 2 đoạn (ngăn bằng “----------”), ở đây là 2 hội thoại.
  // Câu 3 hội thoại 1: bản dịch của sách in “tôi phải dạy sớm hơn một chút” (lỗi in); ở đây sửa thành “dậy”.
  // Phiên âm giữ đúng như sách in: “chàbùduō”, “xuéle”, “Dǎ le”, “chū le”, “hú biān”, “Kàn qǐlai”.
  dialogs: [
    {
      scene: 'Buổi tối ở phòng ký túc xá: Mary chuẩn bị đi ngủ sớm, Nakamura vẫn còn đang đọc sách.',
      lines: [
        ['玛丽', '晚安，中村。', 'Wǎn’ān, Zhōngcūn.', 'Chúc ngủ ngon, Nakamura.'],
        ['中村', '你这么早就睡觉？不看电视剧了吗？', 'Nǐ zhème zǎo jiù shuì jiào? Bú kàn diànshìjù le ma?', 'Sớm thế này bạn đã đi ngủ? Không xem phim truyền hình à?'],
        ['玛丽', '不看了。明天早上有太极拳课，我得早一点儿起床。', 'Bú kàn le. Míngtiān zǎoshang yǒu tàijíquán kè, wǒ děi zǎo yìdiǎnr qǐ chuáng.', 'Không xem. Sáng mai có tiết Thái cực quyền, tôi phải dậy sớm hơn một chút.'],
        ['中村', '你也参加太极拳班了？太好了，我也报名了。', 'Nǐ yě cānjiā tàijíquán bān le? Tài hǎo le, wǒ yě bào míng le.', 'Bạn cũng tham gia lớp Thái cực quyền rồi? Tốt quá, tôi cũng đăng ký rồi.'],
        ['玛丽', '你也喜欢打太极拳吗？', 'Nǐ yě xǐhuan dǎ tàijíquán ma?', 'Bạn cũng thích Thái cực quyền à?'],
        ['中村', '喜欢。我刚来中国的时候，学了半年太极拳，可是现在动作差不多都忘了，所以我要重新学。', 'Xǐhuan. Wǒ gāng lái Zhōngguó de shíhou, xuéle bàn nián tàijíquán, kěshì xiànzài dòngzuò chàbùduō dōu wàng le, suǒyǐ wǒ yào chóngxīn xué.', 'Thích. Lúc tôi mới tới Trung Quốc, đã học nửa năm Thái cực quyền, nhưng bây giờ gần như quên hết động tác rồi, cho nên tôi muốn học lại.'],
        ['玛丽', '那明天我们一起开始吧！明天早上你能叫我吗？', 'Nà míngtiān wǒmen yìqǐ kāishǐ ba! Míngtiān zǎoshang nǐ néng jiào wǒ ma?', 'Thế thì ngày mai chúng ta cùng nhau bắt đầu nhé! Sáng mai bạn có thể gọi tôi không?'],
        ['中村', '我有闹钟，没问题。', 'Wǒ yǒu nàozhōng, méi wèntí.', 'Tôi có đồng hồ báo thức, không vấn đề gì.'],
        ['玛丽', '你也别看书了，早一点儿睡吧！', 'Nǐ yě bié kàn shū le, zǎo yìdiǎnr shuì ba!', 'Bạn cũng đừng đọc sách nữa, ngủ sớm chút đi.'],
      ],
      questions: [
        { q: '玛丽为什么这么早就睡觉？', vi: 'Vì sao Mary đi ngủ sớm như vậy?', options: ['明天早上有太极拳课，她得早一点儿起床', '她不喜欢看电视剧', '她身体不舒服'], answer: 0 },
        { q: 'Nakamura đã học Thái cực quyền chưa? Vì sao bạn ấy muốn học lại?', options: ['Đã học nửa năm lúc mới đến Trung Quốc, nhưng gần như quên hết động tác rồi.', 'Chưa học bao giờ, đây là lần đầu tiên.', 'Đã học một năm, bây giờ đánh rất giỏi.'], answer: 0 },
        { q: '玛丽请中村做什么？', vi: 'Mary nhờ Nakamura làm gì?', options: ['明天早上叫她', '明天跟她一起跑步', '帮她报名'], answer: 0, explain: 'Mary hỏi: 明天早上你能叫我吗？ Nakamura trả lời: 我有闹钟，没问题。' },
      ],
    },
    {
      scene: 'Sáng hôm sau, tập Thái cực quyền xong, Mary và Nakamura nói chuyện bên hồ.',
      lines: [
        ['中村', '早上的空气真新鲜。', 'Zǎoshang de kōngqì zhēn xīnxiān.', 'Không khí buổi sáng thật trong lành.'],
        ['玛丽', '是啊！我还要去湖边跑步，那儿有很多树，还有小鸟飞……你去吗？', 'Shì a! Wǒ hái yào qù hú biān pǎo bù, nàr yǒu hěn duō shù, hái yǒu xiǎoniǎo fēi…… Nǐ qù ma?', 'Đúng thế! Tôi còn muốn ra ven hồ chạy bộ, ở đó có rất nhiều cây, còn có chim nhỏ bay lượn... Bạn đi không?'],
        ['中村', '不去了。打了一个小时太极拳，有点儿累，没劲儿了。', 'Bú qù le. Dǎ le yí ge xiǎoshí tàijíquán, yǒudiǎnr lèi, méi jìnr le.', 'Không đi đâu. Đánh 1 tiếng Thái cực quyền, có chút mệt, không còn sức nữa rồi.'],
        ['玛丽', '你出了很多汗。看起来，你该多锻炼锻炼了。', 'Nǐ chū le hěn duō hàn. Kàn qǐlai, nǐ gāi duō duànliàn duànliàn le.', 'Bạn ra rất nhiều mồ hôi rồi. Xem ra, bạn nên luyện tập nhiều hơn.'],
        ['中村', '是啊！你的身体真棒，不累吗？', 'Shì a! Nǐ de shēntǐ zhēn bàng, bú lèi ma?', 'Đúng vậy. Sức khỏe của bạn thật tốt, không mệt à?'],
        ['玛丽', '不累，我每天都跑步。', 'Bú lèi, wǒ měi tiān dōu pǎo bù.', 'Không mệt, tôi mỗi ngày đều chạy bộ.'],
        ['中村', '是吗？我怎么不知道？', 'Shì ma? Wǒ zěnme bù zhīdào?', 'Thế à? Sao tôi không biết nhỉ?'],
        ['玛丽', '我跑步的时候，你还在睡觉呢。', 'Wǒ pǎo bù de shíhou, nǐ hái zài shuì jiào ne.', 'Khi tôi chạy bộ, bạn vẫn còn đang ngủ mà.'],
        ['中村', '真不好意思。你每天跑多长时间？', 'Zhēn bù hǎoyìsi. Nǐ měi tiān pǎo duō cháng shíjiān?', 'Thật ngại quá. Mỗi ngày bạn chạy bao lâu?'],
        ['玛丽', '大概跑半个小时。', 'Dàgài pǎo bàn ge xiǎoshí.', 'Chạy khoảng nửa tiếng.'],
        ['中村', '以后我吃了晚饭也去散散步。', 'Yǐhòu wǒ chī le wǎnfàn yě qù sànsan bù.', 'Sau này, ăn tối xong tôi cũng đi tản bộ.'],
      ],
      questions: [
        { q: '中村为什么不去湖边跑步？', vi: 'Vì sao Nakamura không ra ven hồ chạy bộ?', options: ['打了一个小时太极拳，有点儿累，没劲儿了', '她不喜欢跑步', '湖边没有树，空气不新鲜'], answer: 0 },
        { q: '玛丽每天跑多长时间？', vi: 'Mỗi ngày Mary chạy bao lâu?', options: ['大概半个小时', '大概一个小时', '大概两个小时'], answer: 0 },
        { q: 'Sau này Nakamura định làm gì?', options: ['Ăn tối xong cũng đi tản bộ.', 'Sáng nào cũng ra ven hồ chạy bộ.', 'Không tập Thái cực quyền nữa.'], answer: 0, explain: 'Nakamura nói: 以后我吃了晚饭也去散散步。' },
      ],
    },
  ],
  // [chữ Hán, pinyin, từ loại, Hán Việt, nghĩa] — theo bảng từ mới trang 200–201 (bài này không có 专有名词).
  // 报名, 跑步, 散步 sách không ghi từ loại.
  // 鸟: cột từ loại của sách in “v.” (lỗi in; cột nghĩa ghi “bird / chim”); ở đây sửa thành “n.”.
  vocab: [
    ['该', 'gāi', 'aux.', 'cai', 'nên, cần phải, cần'],
    ['晚安', 'wǎn’ān', 'v.', 'vãn an', 'chúc ngủ ngon'],
    ['电视剧', 'diànshìjù', 'n.', 'điện thị kịch', 'phim truyền hình'],
    ['太极拳', 'tàijíquán', 'n.', 'thái cực quyền', 'Thái cực quyền'],
    ['参加', 'cānjiā', 'v.', 'tham gia', 'tham gia'],
    ['班', 'bān', 'n.', 'ban', 'lớp'],
    ['报名', 'bào míng', '', 'báo danh', 'ghi tên, đăng ký'],
    ['动作', 'dòngzuò', 'n.', 'động tác', 'động tác'],
    ['忘', 'wàng', 'v.', 'vong', 'quên'],
    ['重新', 'chóngxīn', 'adv.', 'trùng tân', 'lại lần nữa'],
    ['闹钟', 'nàozhōng', 'n.', 'náo chung', 'đồng hồ báo thức'],
    ['空气', 'kōngqì', 'n.', 'không khí', 'không khí'],
    ['新鲜', 'xīnxiān', 'adj.', 'tân tiên', 'trong lành'],
    ['湖', 'hú', 'n.', 'hồ', 'hồ'],
    ['跑步', 'pǎo bù', '', 'bão bộ', 'chạy bộ'],
    ['树', 'shù', 'n.', 'thụ', 'cây'],
    ['鸟', 'niǎo', 'n.', 'điểu', 'chim'],
    ['飞', 'fēi', 'v.', 'phi', 'bay'],
    ['劲儿', 'jìnr', 'n.', 'kình nhi', 'sức lực'],
    ['出', 'chū', 'v.', 'xuất', 'chảy ra, xuất ra'],
    ['汗', 'hàn', 'n.', 'hãn', 'mồ hôi'],
    ['锻炼', 'duànliàn', 'v.', 'đoàn luyện', 'rèn luyện, tập luyện'],
    ['棒', 'bàng', 'adj.', 'bổng', 'khỏe, tuyệt, giỏi'],
    ['跑', 'pǎo', 'v.', 'bão', 'chạy'],
    ['散步', 'sàn bù', '', 'tản bộ', 'đi dạo'],
  ],
  names: [],
  // Bài này không có 注释 (chú thích). Điểm ngữ pháp theo đúng sách (trang 201–203). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ của sách không có bản dịch; phiên âm và nghĩa tiếng Việt của ví dụ do trang web soạn
  // (riêng ví dụ ⑨ mục 1 là câu bài khóa, dùng bản dịch của sách).
  notes: [],
  grammar: [
    {
      zh: '助动词小结',
      title: 'Tổng kết về trợ động từ',
      // Sách không in câu ● trích bài khóa cho mục này; chỉ chia thành 5 trợ động từ (1)–(5), ví dụ đánh số ①–⑩.
      parts: [
        {
          zh: '会：表示有某种技能。',
          vi: 'Biết: Biểu thị biết kỹ năng nào đó.',
          ex: [
            ['我会打太极拳。', 'Wǒ huì dǎ tàijíquán.', 'Tôi biết đánh Thái cực quyền.'],
            ['大卫会说汉语。', 'Dàwèi huì shuō Hànyǔ.', 'Đại Vệ biết nói tiếng Trung.'],
          ],
        },
        {
          zh: '可以：用于许可。',
          vi: 'Có thể: Biểu thị cho phép, đồng ý.',
          ex: [
            ['如果不会说汉语的话，你可以说英语。', 'Rúguǒ bú huì shuō Hànyǔ dehuà, nǐ kěyǐ shuō Yīngyǔ.', 'Nếu không biết nói tiếng Trung thì bạn có thể nói tiếng Anh.'],
            ['做作业以后，你可以看电视。', 'Zuò zuòyè yǐhòu, nǐ kěyǐ kàn diànshì.', 'Làm bài tập xong, bạn có thể xem ti vi.'],
          ],
        },
        {
          zh: '能：表示有能力或可能。',
          vi: 'Có thể: Biểu thị có năng lực hoặc khả năng.',
          ex: [
            ['玛丽能用汉语聊天儿。', 'Mǎlì néng yòng Hànyǔ liáo tiānr.', 'Mary có thể trò chuyện bằng tiếng Trung.'],
            ['大卫病了，不能上课。', 'Dàwèi bìng le, bù néng shàng kè.', 'Đại Vệ bị ốm rồi, không thể đi học.'],
          ],
        },
        {
          zh: '要：表示主观意愿。',
          vi: 'Muốn: Biểu thị ý nguyện chủ quan.',
          ex: [
            ['我要去跑步，你去吗？', 'Wǒ yào qù pǎo bù, nǐ qù ma?', 'Tôi muốn đi chạy bộ, bạn đi không?'],
            ['你要买什么？', 'Nǐ yào mǎi shénme?', 'Bạn muốn mua gì?'],
          ],
        },
        {
          zh: '得：表示客观上必须做某事。',
          vi: 'Phải: Biểu thị phải làm việc gì đó về mặt khách quan.',
          ex: [
            ['明天早上有太极拳课，我得早一点儿起床。', 'Míngtiān zǎoshang yǒu tàijíquán kè, wǒ děi zǎo yìdiǎnr qǐ chuáng.', 'Sáng mai có tiết Thái cực quyền, tôi phải dậy sớm hơn một chút.'],
            ['时间太晚了，我得走了。', 'Shíjiān tài wǎn le, wǒ děi zǒu le.', 'Muộn quá rồi, tôi phải đi đây.'],
          ],
        },
      ],
      tip: 'Trợ động từ đứng trước động từ. Bài khóa có: 我得早一点儿起床 (phải), 所以我要重新学 (muốn), 明天早上你能叫我吗？ (có thể), 你该多锻炼锻炼了 (nên). Phân biệt: “会” — kỹ năng học mới có (我会说汉语); “能” — có năng lực hoặc điều kiện để làm (大卫病了，不能上课); “可以” — được phép (你可以看电视). Phủ định thường thêm “不” trước trợ động từ: 不会, 不能, 不可以; riêng “要” (muốn) phủ định thường nói “不想”, “得” (děi) phủ định thường nói “不用” (không cần).',
    },
    {
      zh: '了（7）：该 + VP + 了',
      // Sách chỉ in tiêu đề tiếng Trung cho mục 2–4; tiêu đề tiếng Việt do trang web đặt.
      title: '“了” (7): 该 + cụm động từ + 了 (đến lúc nên làm gì)',
      key: [['你该多锻炼锻炼了。', 'Nǐ gāi duō duànliàn duànliàn le.', 'Bạn nên luyện tập nhiều hơn.']],
      pattern: '该 + VP + 了',
      note: '“该 + VP + 了” biểu thị đến thời điểm thực hiện một hành động nào đó.',
      ex: [
        ['太晚了，我该回家了。', 'Tài wǎn le, wǒ gāi huí jiā le.', 'Muộn quá rồi, tôi phải về nhà thôi.'],
        ['已经12点了，我们该下课了。', 'Yǐjing shí’èr diǎn le, wǒmen gāi xià kè le.', 'Đã 12 giờ rồi, chúng ta nên tan học thôi.'],
        ['已经十一月了，该下雪了。', 'Yǐjing shíyī yuè le, gāi xià xuě le.', 'Đã tháng Mười Một rồi, đến lúc có tuyết rơi rồi.'],
      ],
      tip: '“该” (gāi) là trợ động từ: nên, đến lúc phải. “该 + VP + 了” hay dùng để nhắc: 该起床了 (đến giờ dậy rồi), 该吃饭了 (đến giờ ăn rồi). Trong câu bài khóa, “多 + động từ” là làm nhiều hơn, còn động từ lặp lại 锻炼锻炼 làm lời khuyên nhẹ nhàng hơn.',
    },
    {
      zh: '了（8）：别 + VP + 了',
      title: '“了” (8): 别 + cụm động từ + 了 (đừng… nữa)',
      key: [['你也别看书了。', 'Nǐ yě bié kàn shū le.', 'Bạn cũng đừng đọc sách nữa.']],
      pattern: '别 + VP + 了',
      note: '“别 + VP + 了” biểu thị việc ngăn cản động tác đang tiến hành.',
      ex: [
        ['你别看手机了，睡觉吧。', 'Nǐ bié kàn shǒujī le, shuì jiào ba.', 'Bạn đừng xem điện thoại nữa, ngủ đi.'],
      ],
      tip: 'Bài 24 đã học “别 + V” trong câu cầu khiến phủ định (别迟到 = đừng đến muộn, nói về việc chưa xảy ra). Thêm “了” ở cuối (别 + VP + 了) là bảo người khác thôi việc đang làm: đừng… nữa. Ví dụ: 别说了 (đừng nói nữa), 你已经喝了两瓶了，别喝了！ (bài 24).',
    },
    {
      zh: '了（9）：没 + NP + 了',
      title: '“了” (9): 没 + cụm danh từ + 了 (không còn… nữa)',
      key: [['我没劲儿了。', 'Wǒ méi jìnr le.', 'Tôi không còn sức nữa rồi.']],
      pattern: '没 + NP + 了',
      // Phần tiếng Việt của sách in “没 + VP + 了” (lỗi in; tiêu đề và phần tiếng Trung, tiếng Anh đều là NP); ở đây sửa thành NP.
      note: '“没 + NP + 了” biểu thị sự thay đổi.',
      ex: [
        ['我没钱了，不能买新毛衣了。', 'Wǒ méi qián le, bù néng mǎi xīn máoyī le.', 'Tôi hết tiền rồi, không mua áo len mới được nữa.'],
        ['我们没时间了，快一点儿吧。', 'Wǒmen méi shíjiān le, kuài yìdiǎnr ba.', 'Chúng ta không còn thời gian nữa, nhanh lên một chút đi.'],
        ['现在他没工作了。', 'Xiànzài tā méi gōngzuò le.', 'Bây giờ anh ấy không còn việc làm nữa.'],
      ],
      tip: '“没 + NP + 了” = trước đây có, bây giờ không còn (hết…): 没钱了 (hết tiền rồi), 没时间了 (hết thời gian rồi), 没劲儿了 (hết sức rồi). Ngược lại là “有 + NP + 了” (bây giờ đã có): 大卫有中国朋友了 (bài 19). Đừng nhầm với “不 + VP + 了” (bài 22): 不看了 (không xem nữa), 不去了 (không đi nữa) — hai câu này cũng có trong bài khóa.',
    },
  ],
  // 单元语言点小结 · Tổng kết điểm ngữ pháp (mục 5, trang 203): [语言点, tên tiếng Việt, 例句, 课号]
  // Tên tiếng Việt lấy theo tiêu đề tiếng Việt của sách ở mục 语言点 các bài 21–25.
  // Các mục “了（2）–（9）” sách không in tiêu đề tiếng Việt; ở đây dùng đúng tiêu đề đã đặt ở l21.js–l25.js.
  summary: [
    ['又', 'lại', '昨天晚上又熬夜了吗？', 21],
    ['了（2）：V + 了 + 数量词 + NP', '“了” (2): Động từ + 了 + từ chỉ số lượng + cụm danh từ', '我喝了半斤白酒。', 21],
    ['好像', 'Hình như', '你好像还很困，继续睡吧！', 21],
    ['能', 'Có thể', '大卫今天又不能来上课了。', 22],
    ['了（3）：不 + VP + 了', '“了” (3): 不 + cụm động từ + 了', '大卫今天不能来上课了。', 22],
    ['最好', 'Tốt nhất', '医生还说最好休息一天。', 22],
    ['日期表达法', 'Cách biểu đạt ngày tháng', '2023年4月18日', 22],
    ['了（4）：V + 了 + 时间词（+ NP）', '“了” (4): Động từ + 了 + từ chỉ thời gian (+ cụm danh từ)', '换轮胎换了多长时间？', 23],
    ['了（5）：adj. + 了', '“了” (5): Tính từ + 了', '我的自行车坏了，轮胎破了。', 23],
    ['“就”的小结', 'Tổng kết về “就”', '平时一个钟头就能到。', 23],
    ['祈使句', 'Câu cầu khiến', '你也来吧！', 24],
    ['反问句（2）：……干什么', 'Câu phản vấn (2)', '你们女生一起玩儿，我去干什么？', 24],
    ['了（6）：V₁ + 了 + NP + V₂（+ NP）', '“了” (6): Động từ 1 + 了 + cụm danh từ + Động từ 2 (+ cụm danh từ)', '你吃了早饭来找我，好吗？', 24],
    ['时间状语、地点状语的语序', 'Trật tự từ của trạng ngữ thời gian, địa điểm', '（我们）明天八点半在你们宿舍门口见面。', 24],
    ['助动词小结', 'Tổng kết về trợ động từ', '我会打太极拳。', 25],
    ['了（7）：该 + VP + 了', '“了” (7): 该 + cụm động từ + 了 (đến lúc nên làm gì)', '你该多锻炼锻炼了。', 25],
    ['了（8）：别 + VP + 了', '“了” (8): 别 + cụm động từ + 了 (đừng… nữa)', '你也别看书了。', 25],
    ['了（9）：没 + NP + 了', '“了” (9): 没 + cụm danh từ + 了 (không còn… nữa)', '我没劲儿了。', 25],
  ],
  // 朗读下列音节 trang 203: 8 từ có vần “儿”, in thành 2 dòng (giữ đúng thứ tự in). Nghĩa tiếng Việt do trang web soạn.
  sounds: {
    words: [
      ['yǒudiǎnr', '有点儿', 'hơi, có chút'], ['méi jìnr', '没劲儿', 'không còn sức'], ['liáo tiānr', '聊天儿', 'nói chuyện, trò chuyện'], ['ménliǎnr', '门脸儿', 'mặt tiền cửa hàng'],
      ['pínggàir', '瓶盖儿', 'nắp chai'], ['xiǎoháir', '小孩儿', 'trẻ con'], ['xiānhuār', '鲜花儿', 'hoa tươi'], ['miàntiáor', '面条儿', 'mì sợi'],
    ],
  },
  // Bài này không có 替换练习.
  subs: [],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 203,
      parts: [
        { zh: '朗读下列音节', vi: 'Đọc thành tiếng âm tiết dưới đây', kind: 'read' },
        // 绕口令 trang 203–204: sách in phiên âm và chữ Hán, không dịch; nghĩa tiếng Việt do trang web soạn.
        {
          zh: '绕口令', vi: 'Bài vè', kind: 'read',
          sentences: [
            ['有个小孩儿，', 'Yǒu ge xiǎoháir,', 'Có một đứa trẻ,'],
            ['爱喝汽水儿。', 'Ài hē qìshuǐr.', 'thích uống nước ngọt có ga.'],
            ['有个老头儿，', 'Yǒu ge lǎotóur,', 'Có một ông lão,'],
            ['爱收水瓶儿。', 'Ài shōu shuǐpíngr.', 'thích gom vỏ chai nước.'],
            ['小孩儿喝完汽水儿，', 'Xiǎoháir hēwán qìshuǐr,', 'Đứa trẻ uống hết nước ngọt,'],
            ['老头儿来收水瓶儿。', 'Lǎotóur lái shōu shuǐpíngr.', 'ông lão đến gom vỏ chai.'],
            ['两人一起唱歌儿，', 'Liǎng rén yìqǐ chàng gēr,', 'Hai người cùng nhau hát,'],
            ['高高兴兴玩儿会儿。', 'Gāogāoxìngxìng wánrhuìr.', 'vui vui vẻ vẻ chơi một lúc.'],
          ],
        },
      ],
      note: 'Ghi chú thêm (ngoài sách): các từ luyện đọc và bài vè đều có vần “儿” (er hóa). Khi đọc, “r” nối liền vào âm tiết trước thành một âm tiết, đầu lưỡi cong lên; âm cuối -n, -i của âm tiết trước thường không đọc rõ nữa (yǒudiǎnr ≈ yǒudiǎr, xiǎoháir ≈ xiǎohár).',
    },
    { n: '二', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 204, sets: ['fill1', 'fill2'] },
    { n: '三', zh: '辨析并选词填空', vi: 'Phân biệt và chọn từ điền vào chỗ trống', page: 204, sets: ['aux'] },
    {
      n: '四', zh: '用指定的词语改写句子', vi: 'Dùng từ cho sẵn viết lại câu', page: 205, sets: ['rewrite'],
      note: 'Trong sách, phần câu in màu nhạt là phần cần viết lại bằng từ cho sẵn. Ở đây phần giữ nguyên được in sẵn, bạn chỉ cần sắp xếp phần còn lại.',
    },
    {
      n: '五', zh: '用所给的词语完成句子', vi: 'Dùng từ cho sẵn hoàn thành câu', page: 205, sets: ['complete'],
      note: 'Sách để trống để người học tự viết. Ở đây mỗi câu có một cách hoàn thành gợi ý để chọn câu đúng ngữ pháp; bạn có thể tự đặt câu khác với từ cho sẵn. Câu 5 sách ghi “没 + O + 了” (O: tân ngữ), tức là mẫu “没 + NP + 了” của bài này.',
    },
    { n: '六', page: 205, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 电视剧 · 动作 · 闹钟 · 重新 · 新鲜 · 棒 · 树 · 鸟',
      type: 'fill',
      items: [
        { q: '我最喜欢看___了，差不多每天晚上都看。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '电视剧', vi: 'Tôi thích xem phim truyền hình nhất, gần như tối nào cũng xem.' },
        { q: '我的___坏了，所以今天上课我迟到了。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '闹钟', vi: 'Đồng hồ báo thức của tôi hỏng rồi, nên hôm nay tôi đi học muộn.' },
        { q: '这个公园有___有花儿，还有小……，很漂亮，空气也非常……。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '树', vi: 'Công viên này có cây có hoa…', explain: '“有 A 有 B” = có A có B: 有树有花儿.' },
        { q: '这个公园有树有花儿，还有小___，很漂亮，空气也非常……。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '鸟', vi: 'Công viên này có cây có hoa, còn có chim nhỏ…', explain: 'Giống bài khóa: 那儿有很多树，还有小鸟飞…….' },
        { q: '这个公园有树有花儿，还有小鸟，很漂亮，空气也非常___。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '新鲜', vi: 'Công viên này có cây có hoa, còn có chim nhỏ, rất đẹp, không khí cũng vô cùng trong lành.', explain: '“空气新鲜” = không khí trong lành (bài khóa: 早上的空气真新鲜).' },
        { q: '我初中的时候学了一年太极拳，不过___差不多都忘了，现在得……学。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '动作', vi: 'Hồi cấp hai tôi học Thái cực quyền một năm, nhưng động tác gần như quên hết rồi… (初中 chūzhōng: trung học cơ sở)' },
        { q: '我初中的时候学了一年太极拳，不过动作差不多都忘了，现在得___学。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '重新', vi: 'Hồi cấp hai tôi học Thái cực quyền một năm, nhưng động tác gần như quên hết rồi, bây giờ phải học lại.', explain: '“重新” là phó từ, đứng trước động từ: 重新学 = học lại (bài khóa: 所以我要重新学).' },
        { q: '玛丽唱歌挺___的，跳舞也很好。', options: ['电视剧', '动作', '闹钟', '重新', '新鲜', '棒', '树', '鸟'], answer: '棒', vi: 'Mary hát rất hay, nhảy cũng rất giỏi.', explain: '“挺 + tính từ + 的” (bài 14): 挺棒的 = rất tuyệt, rất giỏi.' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 报名 · 跑步 · 锻炼 · 出汗 · 忘',
      type: 'fill',
      items: [
        { q: '对不起，我___了你的名字。', options: ['报名', '跑步', '锻炼', '出汗', '忘'], answer: '忘', vi: 'Xin lỗi, tôi quên tên bạn rồi.' },
        { q: '看你的身体挺棒的，你常常___吗？', options: ['报名', '跑步', '锻炼', '出汗', '忘'], answer: '锻炼', also: ['跑步'], vi: 'Trông bạn khỏe thế, bạn có thường tập luyện không?', explain: '“常常跑步吗” cũng đúng; nhưng mỗi từ chỉ dùng một lần thì “跑步” dành cho câu 3.' },
        { q: '早晨空气很新鲜，我常常在湖边___。', options: ['报名', '跑步', '锻炼', '出汗', '忘'], answer: '跑步', also: ['锻炼'], vi: 'Sáng sớm không khí rất trong lành, tôi thường chạy bộ ở ven hồ. (早晨 zǎochen: sáng sớm)', explain: 'Bài khóa: 我还要去湖边跑步. “在湖边锻炼” cũng đúng; nhưng mỗi từ dùng một lần thì “锻炼” dành cho câu 2.' },
        { q: '我___参加了一个太极拳班。', options: ['报名', '跑步', '锻炼', '出汗', '忘'], answer: '报名', vi: 'Tôi đã đăng ký tham gia một lớp Thái cực quyền.', explain: '“报名参加……” = đăng ký tham gia….' },
        { q: '今天天气真热，我回宿舍的时候___了。', options: ['报名', '跑步', '锻炼', '出汗', '忘'], answer: '出汗', vi: 'Hôm nay trời nóng thật, lúc về ký túc xá tôi toát mồ hôi rồi.', explain: '“出汗” = ra mồ hôi; giữa hai chữ có thể chen thành phần khác: 出了很多汗 (bài khóa).' },
      ],
    },
    {
      id: 'aux',
      title: 'Phân biệt và chọn từ điền vào chỗ trống: 可以 · 会 · 要 · 得 · 能',
      type: 'fill',
      items: [
        { q: '你们都___打太极拳吗？', options: ['可以', '会', '要', '得', '能'], answer: '会', vi: 'Các bạn đều biết đánh Thái cực quyền à?', explain: '“会” biểu thị biết một kỹ năng (học mới có), như ví dụ ①: 我会打太极拳.' },
        { q: '学了半年汉语，他___说汉语了吗？', options: ['可以', '会', '要', '得', '能'], answer: '会', also: ['能'], vi: 'Học tiếng Trung nửa năm rồi, anh ấy đã biết nói tiếng Trung chưa?', explain: '“会说汉语” = biết nói (kỹ năng học được). Dùng “能” (đã có khả năng nói được) cũng đúng.' },
        { q: '下课的时候，你们___说英语，但是最好说汉语。', options: ['可以', '会', '要', '得', '能'], answer: '可以', vi: 'Lúc tan học các em có thể nói tiếng Anh, nhưng tốt nhất là nói tiếng Trung.', explain: '“可以” biểu thị cho phép, đồng ý (ví dụ ③: 你可以说英语).' },
        { q: '周末我___去老师家，你去吗？', options: ['可以', '会', '要', '得', '能'], answer: '要', vi: 'Cuối tuần tôi muốn đến nhà thầy giáo, bạn đi không?', explain: '“要” biểu thị ý nguyện chủ quan (muốn), như ví dụ ⑦: 我要去跑步，你去吗？' },
        { q: '明天考试，今天我不___去玩儿，我……在房间学习。', options: ['可以', '会', '要', '得', '能'], answer: '能', vi: 'Mai thi, hôm nay tôi không đi chơi được…', explain: '“不能” = không thể (vì hoàn cảnh không cho phép: mai thi).' },
        { q: '明天考试，今天我不能去玩儿，我___在房间学习。', options: ['可以', '会', '要', '得', '能'], answer: '得', also: ['要'], vi: 'Mai thi, hôm nay tôi không đi chơi được, tôi phải ở trong phòng học bài.', explain: '“得” (děi): phải, bắt buộc về mặt khách quan (vì mai thi). Dùng “要” (cần, phải) cũng được.' },
      ],
    },
    {
      id: 'rewrite',
      title: 'Dùng từ cho sẵn viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 我不认识他们，我不去。（……干什么）', prefix: '我不认识他们，', tiles: ['我', '去', '干', '什么'], answers: ['我去干什么'], end: '？', vi: 'Tôi không quen họ, tôi đi làm gì?', explain: 'Câu phản vấn “……干什么” (bài 24): “我去干什么？” tức là “我不去”, nhấn mạnh ý phủ định.' },
        { prompt: '2. 他脸色不好，看起来生气了。（好像）', prefix: '他脸色不好，', tiles: ['好像', '生气', '了'], answers: ['好像生气了'], end: '。', vi: 'Sắc mặt anh ấy không tốt, hình như giận rồi. (脸色 liǎnsè: sắc mặt; 生气 shēng qì: tức giận)', explain: '“好像” dùng cho phán đoán chưa chắc chắn (bài 21), thay cho “看起来”; đặt trước động từ.' },
        { prompt: '3. 他昨天上课迟到了，今天上课迟到了。（又）', prefix: '他昨天上课迟到了，', tiles: ['今天', '上课', '又', '迟到', '了'], answers: ['今天上课又迟到了'], end: '。', vi: 'Hôm qua anh ấy đi học muộn, hôm nay lại đi học muộn.', explain: '“又” biểu thị lặp lại việc đã xảy ra (bài 21), đặt ngay trước động từ: 又迟到了.' },
        { prompt: '4. 有空儿的时候，我们去图书馆看书。（如果……的话，就……）', tiles: ['如果', '有空儿', '的话', '我们', '就', '去图书馆', '看书'], answers: ['如果有空儿的话，我们就去图书馆看书'], end: '。', vi: 'Nếu có thời gian rảnh thì chúng ta đi thư viện đọc sách. (空儿 kòngr: lúc rảnh)', explain: '“如果……（的话），就……” (bài 18, bài 23): “就” đứng sau chủ ngữ “我们”, trước động từ.' },
        { prompt: '5. 如果你有事儿不能上课，写请假条比较好。（最好）', prefix: '如果你有事儿不能上课，', tiles: ['最好', '写', '请假条'], answers: ['最好写请假条'], end: '。', vi: 'Nếu bạn có việc không đi học được thì tốt nhất là viết đơn xin nghỉ.', explain: '“最好” đặt trước động từ, biểu thị kiến nghị, đề xuất (bài 22).' },
      ],
    },
    {
      id: 'complete',
      title: 'Dùng từ cho sẵn hoàn thành câu',
      type: 'mcq',
      items: [
        { q: '1. 老师不说话了，______。（好像）', options: ['好像生气了', '生气了好像', '好像生气了吗'], answer: 0, say: '老师不说话了，好像生气了。', vi: 'Thầy giáo không nói gì nữa, hình như giận rồi.', explain: '“好像” đứng trước động từ / tính từ, dùng cho phán đoán chưa chắc chắn (bài 21). Câu trần thuật không thêm “吗”.' },
        { q: '2. 我太累了，______，休息一下儿。（别 + VP + 了）', options: ['我们别跑步了', '我们跑步别了', '我们没跑步了'], answer: 0, say: '我太累了，我们别跑步了，休息一下儿。', vi: 'Tôi mệt quá, chúng ta đừng chạy nữa, nghỉ một chút đi.', explain: '“别 + VP + 了” ngăn cản động tác đang tiến hành: “别” đứng trước động từ, “了” ở cuối.' },
        { q: '3. 大卫感冒了，______。（能）', options: ['今天不能来上课了', '今天不来能上课了', '今天能来不上课了'], answer: 0, say: '大卫感冒了，今天不能来上课了。', vi: 'Đại Vệ bị cảm rồi, hôm nay không đến lớp được.', explain: '“能” đứng trước động từ, phủ định là “不能”. “了” ở cuối cho biết tình hình đã thay đổi (了（3）：不 + VP + 了, bài 22).' },
        { q: '4. 如果周末有时间的话，______。（就）', options: ['我就去看电影', '就我去看电影', '我去看电影就'], answer: 0, say: '如果周末有时间的话，我就去看电影。', vi: 'Nếu cuối tuần có thời gian thì tôi sẽ đi xem phim.', explain: '“就” đứng sau chủ ngữ, trước động từ ở vế sau (bài 23: 如果有时间的话，我就去看电影).' },
        { q: '5. ______，我们去超市吧。（没 + O + 了）', options: ['家里没水果了', '家里不有水果了', '家里水果了没'], answer: 0, say: '家里没水果了，我们去超市吧。', vi: 'Ở nhà hết hoa quả rồi, chúng ta đi siêu thị đi.', explain: '“没 + danh từ + 了”: trước có, bây giờ không còn. Phủ định của “有” là “没（有）”, không nói “不有”.' },
        { q: '6. 你学习了这么长时间，______。（该……了）', options: ['该休息休息了', '休息休息该了', '该了休息休息'], answer: 0, say: '你学习了这么长时间，该休息休息了。', vi: 'Bạn học lâu như vậy rồi, nên nghỉ ngơi một chút thôi.', explain: '“该 + VP + 了”: đã đến lúc nên làm gì (bài khóa: 你该多锻炼锻炼了). Động từ lặp lại 休息休息 làm câu nhẹ nhàng hơn.' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'mixed',
      title: 'Chọn đáp án đúng: trợ động từ · 该……了 · 别……了 · 没……了',
      type: 'mcq',
      items: [
        { q: '已经十二点了，你___睡觉了。', options: ['该', '别', '没'], answer: 0, say: '已经十二点了，你该睡觉了。', vi: 'Đã 12 giờ rồi, bạn nên đi ngủ thôi.', explain: '“该 + VP + 了”: đến lúc nên làm gì.' },
        { q: '你___看电视了，快做作业吧！', options: ['别', '该', '没'], answer: 0, say: '你别看电视了，快做作业吧！', vi: 'Bạn đừng xem ti vi nữa, mau làm bài tập đi!', explain: '“别 + VP + 了”: bảo người khác thôi việc đang làm.' },
        { q: '我___钱了，不能买新手机了。', options: ['没', '别', '不'], answer: 0, say: '我没钱了，不能买新手机了。', vi: 'Tôi hết tiền rồi, không mua điện thoại mới được nữa.', explain: '“没 + NP + 了”: trước có, bây giờ không còn.' },
        { q: '你已经喝了两瓶了，______！', options: ['别喝了', '没喝了', '该喝了'], answer: 0, say: '你已经喝了两瓶了，别喝了！', vi: 'Bạn uống hai chai rồi, đừng uống nữa!', explain: 'Đang uống, khuyên dừng lại → “别 + V + 了”.' },
        { q: 'Chọn câu đúng: “Tôi không còn sức nữa rồi.”', options: ['我没劲儿了。', '我不劲儿了。', '我别劲儿了。'], answer: 0, say: '我没劲儿了。', explain: '“劲儿” là danh từ; phủ định “有” dùng “没”: 没劲儿了.' },
        { q: 'A：你会打太极拳吗？\nB：___，我学了半年。', options: ['会', '要', '得'], answer: 0, say: '会，我学了半年。', vi: 'Bạn biết đánh Thái cực quyền không? — Biết, tôi học nửa năm rồi.', explain: 'Kỹ năng học mới có → “会”.' },
        { q: 'Chọn câu đúng: “Muộn quá rồi, tôi phải đi đây.”', options: ['时间太晚了，我得走了。', '时间太晚了，我会走了。', '时间太晚了，我可以走了。'], answer: 0, say: '时间太晚了，我得走了。', explain: '“得” (děi): phải, bắt buộc về mặt khách quan.' },
        { q: 'Chọn câu đúng: “Làm bài tập xong, bạn có thể xem ti vi.”', options: ['做作业以后，你可以看电视。', '做作业以后，你得看电视。', '做作业以后，你会看电视。'], answer: 0, say: '做作业以后，你可以看电视。', explain: '“可以” biểu thị cho phép.' },
        { q: 'Chọn câu đúng: “Đại Vệ bị ốm rồi, không đi học được.”', options: ['大卫病了，不能上课。', '大卫病了，不会上课。', '大卫病了，不要上课。'], answer: 0, say: '大卫病了，不能上课。', explain: '“不能”: không thể (vì điều kiện không cho phép). “不会” là không biết làm (kỹ năng).' },
        { q: '我学了半年太极拳，可是动作差不多都忘了，所以我要___学。', options: ['重新', '又', '还'], answer: 0, say: '我学了半年太极拳，可是动作差不多都忘了，所以我要重新学。', vi: 'Tôi học Thái cực quyền nửa năm rồi, nhưng động tác gần như quên hết, nên tôi muốn học lại.', explain: '“重新” = lại từ đầu, lại lần nữa (bài khóa).' },
      ],
    },
    {
      id: 'review',
      title: 'Ôn tập ngữ pháp đơn nguyên 5 (bài 21–24)',
      type: 'mcq',
      items: [
        { q: '他昨天迟到了，今天___迟到了。', options: ['又', '才', '就'], answer: 0, say: '他昨天迟到了，今天又迟到了。', explain: '“又” biểu thị sự lặp lại, thường dùng cho việc đã xảy ra (bài 21).' },
        { q: 'Chọn câu đúng: “Tôi đã uống hai cốc cà phê.”', options: ['我喝了两杯咖啡。', '我喝两杯了咖啡。', '我了喝两杯咖啡。'], answer: 0, say: '我喝了两杯咖啡。', explain: 'V + 了 + số lượng từ + NP: “了” đứng ngay sau động từ (bài 21).' },
        { q: '你___有点儿不舒服，是吗？', options: ['好像', '最好', '该'], answer: 0, say: '你好像有点儿不舒服，是吗？', explain: '“好像” dùng cho phán đoán chưa chắc chắn (bài 21).' },
        { q: '今天有点儿累，我不打算做饭___，吃面包吧。', options: ['了', '吗', '呢'], answer: 0, say: '今天有点儿累，我不打算做饭了，吃面包吧。', explain: '“不 + VP + 了” biểu thị tình huống có thay đổi (bài 22).' },
        { q: '明天有考试，你___准备准备。', options: ['最好', '好像', '又'], answer: 0, say: '明天有考试，你最好准备准备。', explain: '“最好” đặt trước động từ, biểu thị kiến nghị (bài 22).' },
        { q: 'Viết đúng “ngày 18 tháng 4 năm 2023” trong tiếng Trung:', options: ['2023年4月18日', '18日4月2023年', '4月18日2023年'], answer: 0, say: '2023年4月18日', explain: 'Thứ tự trong tiếng Trung: năm + tháng + ngày (bài 22), ngược với tiếng Việt.' },
        { q: 'A：你学了多长时间英语？\nB：我学了______英语。', options: ['差不多十年', '十年差不多', '差不多了十年'], answer: 0, say: '我学了差不多十年英语。', explain: 'V + 了 + từ chỉ thời gian (+ NP): thời lượng đứng sau “了”, trước tân ngữ (bài 23).' },
        { q: 'Chọn câu đúng: “Mùa hè đến rồi, trời nóng rồi.”', options: ['夏天到了，天气热了。', '夏天了到，天气热了。', '夏天到了，了天气热。'], answer: 0, say: '夏天到了，天气热了。', explain: 'Tính từ + 了: biểu thị tình huống thay đổi (bài 23).' },
        { q: '等我一下儿，我马上___来。', options: ['就', '才', '又'], answer: 0, say: '等我一下儿，我马上就来。', explain: '“就” nhấn mạnh việc xảy ra sớm, nhanh (bài 23).' },
        { q: '明天早点儿起床，___迟到！', options: ['别', '没', '不是'], answer: 0, say: '明天早点儿起床，别迟到！', explain: 'Câu cầu khiến phủ định dùng “别” hoặc “不要”, lược chủ ngữ (bài 24).' },
        { q: 'A：你也去打球吧！\nB：我不会打球，我去______？', options: ['干什么', '什么时候', '哪儿'], answer: 0, say: '我不会打球，我去干什么？', explain: '“我去干什么？” tức là “我不去” — câu phản vấn nhấn mạnh ý phủ định (bài 24).' },
        { q: 'Chọn câu đúng: “Lý Quân ăn tối xong thì đi nghe tọa đàm.”', options: ['李军吃了晚饭去听讲座。', '李军吃晚饭了去听讲座。', '李军吃晚饭去了听讲座。'], answer: 0, say: '李军吃了晚饭去听讲座。', explain: 'V₁ + 了 + NP + V₂: “了” đặt sau động từ thứ nhất, cho biết việc này xong rồi mới đến việc sau (bài 24).' },
        { q: 'Chọn câu đúng: “Hôm nay tan học xong tôi học ở thư viện.”', options: ['今天下课以后我在图书馆学习。', '我在图书馆学习今天下课以后。', '今天下课以后我学习在图书馆。'], answer: 0, say: '今天下课以后我在图书馆学习。', explain: 'Trật tự: (thời gian) + chủ ngữ + 在 + nơi chốn + động từ (bài 24).' },
      ],
    },
  ],
  write: '视得动忘要跑树飞该真',
}
