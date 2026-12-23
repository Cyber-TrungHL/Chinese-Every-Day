// Bài 18 · 做客（二） · Làm khách (2)

// 朗读 trang 154: sách chia làm 3 nhóm (轻声练习 · 儿化练习 · 声调组合), giữ đúng thứ tự in. Nghĩa tiếng Việt do trang web soạn.
const QINGSHENG = [
  ['jiějie', '姐姐', 'chị gái'], ['fángzi', '房子', 'nhà, căn nhà'], ['chuānghu', '窗户', 'cửa sổ'], ['ěrduo', '耳朵', 'tai'],
  ['dòufu', '豆腐', 'đậu phụ'], ['kèqi', '客气', 'khách sáo'], ['mántou', '馒头', 'bánh màn thầu (bánh bao không nhân)'], ['wǒmen', '我们', 'chúng tôi, chúng ta'],
]
const ERHUA = [
  ['yuèyár', '月牙儿', 'trăng lưỡi liềm'], ['gàn huór', '干活儿', 'làm việc'], ['mùgùnr', '木棍儿', 'que gỗ, gậy gỗ'], ['huāpíngr', '花瓶儿', 'bình hoa, lọ hoa'],
]
const SHENGDIAO = [
  ['yóu yǒng', '游泳', 'bơi lội'], ['báijiǔ', '白酒', 'rượu trắng'], ['cídiǎn', '词典', 'từ điển'], ['ménkǒu', '门口', 'cửa, cổng ra vào'],
  ['yángliǔ', '杨柳', 'cây dương liễu'], ['huángjiǔ', '黄酒', 'rượu vàng (rượu gạo)'], ['chángjiǔ', '长久', 'lâu dài'], ['liángyǒu', '良友', 'bạn tốt'],
]

const BANK1 = ['好吃', '重要', '偷懒', '热闹', '麻烦', '有意思']
const BANK2 = ['面食', '米饭', '饺子', '味道', '食品', '大家', '客人', '超市']

export default {
  n: 18,
  goal: 'Nói về món ăn và thói quen ăn uống (sủi cảo, cơm, đồ ăn từ bột mì); liệt kê bằng “A 啦，B 啦，C 啦……”, nói việc buộc phải làm với “得（děi）”, hỏi vặn để nhấn mạnh bằng “不是……吗”, nói điều kiện – kết quả bằng “如果……（的话），就……” và nêu góc nhìn với “对……来说”.',
  // Bài khóa trang 150–151; nghĩa tiếng Việt theo phần “Dịch bài khóa” cuối sách (trang 246).
  // Câu 3: sách in chữ Hán “现在很多人” nhưng phiên âm in “xiànzài xǔduō rén” (= 许多人); ở đây giữ chữ Hán và sửa phiên âm thành “hěn duō rén” cho khớp với chữ.
  // Câu 3: bản dịch cuối sách dịch “过节” là “ăn Tết Nguyên Đán” (过节 nói chung là đón ngày lễ, ngày Tết); giữ như sách.
  // Câu 4: bản dịch cuối sách ghi “Người phương nam không thích sủi cảo ạ?”; ở đây sửa thành “không ăn” cho đúng với “不吃”.
  dialogs: [
    {
      scene: 'Đại Vệ và Mary làm khách nhà thầy Lưu, vừa ăn sủi cảo vừa nói chuyện về món ăn của người phương bắc và người phương nam.',
      lines: [
        ['大卫', '老师，今天的饺子真好吃！', 'Lǎoshī, jīntiān de jiǎozi zhēn hǎochī!', 'Thầy ơi, sủi cảo hôm nay thật ngon.'],
        ['玛丽', '是啊，味道挺不错的。老师，中国人都喜欢吃饺子吗？', 'Shì a, wèidao tǐng búcuò de. Lǎoshī, Zhōngguó rén dōu xǐhuan chī jiǎozi ma?', 'Đúng đấy ạ, hương vị rất tuyệt. Thầy ơi, người Trung Quốc đều thích ăn sủi cảo ạ?'],
        ['刘老师', '大部分北方人都喜欢吃饺子。以前，过生日啦，过节啦，来客人啦，常常包饺子，现在很多人喜欢去饭馆儿。', 'Dà bùfen běifāng rén dōu xǐhuan chī jiǎozi. Yǐqián, guò shēngrì la, guò jié la, lái kèren la, chángcháng bāo jiǎozi, xiànzài hěn duō rén xǐhuan qù fànguǎnr.', 'Đa số người phương bắc đều thích ăn sủi cảo. Trước đây, nào là mừng sinh nhật, nào là ăn Tết Nguyên Đán, nào là nhà có khách, đều làm sủi cảo. Bây giờ, rất nhiều người thích đi nhà hàng.'],
        ['大卫', '南方人不吃饺子吗？', 'Nánfāng rén bù chī jiǎozi ma?', 'Người phương nam không ăn sủi cảo ạ?'],
        ['刘老师', '不常吃。南方人喜欢吃米饭，不太喜欢吃面食。', 'Bù cháng chī. Nánfāng rén xǐhuan chī mǐfàn, bú tài xǐhuan chī miànshí.', 'Không thường xuyên lắm, người phương nam thích ăn cơm, không quá thích ăn món làm từ bột mỳ.'],
        ['玛丽', '是这样啊！对北方人来说，饺子是很重要的一种食品吧？', 'Shì zhèyàng a! Duì běifāng rén lái shuō, jiǎozi shì hěn zhòngyào de yì zhǒng shípǐn ba?', 'Là thế ạ! Đối với người phương bắc mà nói, sủi cảo là một loại thực phẩm rất quan trọng?'],
        ['刘老师', '是啊！不过，包饺子比较麻烦，特别是人少的时候。', 'Shì a! Búguò, bāo jiǎozi bǐjiào máfan, tèbié shì rén shǎo de shíhou.', 'Đúng rồi! Nhưng làm sủi cảo cũng tương đối rắc rối, đặc biệt là lúc ít người.'],
        ['玛丽', '对，做馅儿就得花很多时间呢。', 'Duì, zuò xiànr jiù děi huā hěn duō shíjiān ne.', 'Đúng ạ, làm nhân tốn rất nhiều thời gian.'],
        ['大卫', '超市不是有速冻饺子吗？如果想吃的话，就去买一袋。', 'Chāoshì bú shì yǒu sùdòng jiǎozi ma? Rúguǒ xiǎng chī dehuà, jiù qù mǎi yí dài.', 'Siêu thị không phải có sủi cảo đông lạnh hay sao ạ? Nếu như muốn ăn, thì mua một gói.'],
        ['刘老师', '你真会偷懒。不过，大家一起包饺子，热闹，也挺有意思的。', 'Nǐ zhēn huì tōu lǎn. Búguò, dàjiā yìqǐ bāo jiǎozi, rènao, yě tǐng yǒu yìsi de.', 'Em thật biết cách lười biếng. Nhưng mà, mọi người cùng làm sủi cảo, náo nhiệt rộn ràng, cũng rất thú vị mà.'],
        ['玛丽', '速冻饺子的味道怎么样？好吃吗？', 'Sùdòng jiǎozi de wèidao zěnmeyàng? Hǎochī ma?', 'Sủi cảo đông lạnh hương vị thế nào? Ngon không?'],
        ['大卫', '也很好吃。', 'Yě hěn hǎochī.', 'Cũng rất ngon.'],
      ],
      questions: [
        { q: '中国人都喜欢吃饺子吗？', vi: 'Người Trung Quốc ai cũng thích ăn sủi cảo à?', options: ['大部分北方人都喜欢吃饺子。', '南方人都很喜欢吃饺子。', '中国人都不喜欢吃饺子。'], answer: 0 },
        { q: '南方人喜欢吃什么？', vi: 'Người phương nam thích ăn gì?', options: ['米饭', '面食', '饺子'], answer: 0, explain: 'Thầy Lưu nói: 南方人喜欢吃米饭，不太喜欢吃面食。' },
        { q: 'Vì sao thầy Lưu nói Đại Vệ “thật biết cách lười biếng”?', options: ['Vì Đại Vệ nói muốn ăn thì ra siêu thị mua một gói sủi cảo đông lạnh, khỏi phải tự gói.', 'Vì Đại Vệ không muốn đi học.', 'Vì Đại Vệ không thích ăn sủi cảo.'], answer: 0 },
      ],
    },
  ],
  // Từ mới trang 151–152 (29 từ; bài này không có 专有名词).
  vocab: [
    ['好吃', 'hǎochī', 'adj.', 'hảo ngật', 'ngon'],
    ['味道', 'wèidao', 'n.', 'vị đạo', 'mùi vị'],
    ['北方', 'běifāng', 'n.', 'bắc phương', 'phương bắc'],
    ['过', 'guò', 'v.', 'qua', 'tổ chức, đón, mừng'],
    ['节', 'jié', 'n.', 'tiết', 'ngày lễ, ngày hội'],
    ['客人', 'kèren', 'n.', 'khách nhân', 'người khách'],
    ['饭馆儿', 'fànguǎnr', 'n.', 'phạn quán nhi', 'quán cơm, nhà hàng'],
    ['南方', 'nánfāng', 'n.', 'nam phương', 'phương nam'],
    ['米饭', 'mǐfàn', 'n.', 'mễ phạn', 'cơm'],
    ['面食', 'miànshí', 'n.', 'diện thực', 'thức ăn làm từ bột mì'],
    ['对……来说', 'duì……lái shuō', '', 'đối... lai thuyết', 'đối... mà nói'],
    ['重要', 'zhòngyào', 'adj.', 'trọng yếu', 'quan trọng'],
    ['种', 'zhǒng', 'mw.', 'chủng', 'loại, chủng loại'],
    ['食品', 'shípǐn', 'n.', 'thực phẩm', 'thực phẩm'],
    ['麻烦', 'máfan', 'adj.', 'ma phiền', 'phiền phức, rắc rối'],
    ['少', 'shǎo', 'adj.', 'thiếu', 'ít, thiếu'],
    ['馅儿', 'xiànr', 'n.', 'hãm nhi', 'nhân bánh'],
    ['得', 'děi', 'aux.', 'đắc', 'phải'],
    ['花', 'huā', 'v.', 'hoa', 'tiêu (tiền, thời gian)'],
    ['超市', 'chāoshì', 'n.', 'siêu thị', 'siêu thị'],
    ['速冻', 'sùdòng', 'v.', 'tốc đông', 'đông lạnh'],
    ['如果', 'rúguǒ', 'conj.', 'như quả', 'nếu, nếu như'],
    ['的话', 'dehuà', 'part.', 'đích thoại', 'trợ từ dùng cuối vế câu điều kiện'],
    ['想', 'xiǎng', 'aux.', 'tưởng', 'muốn'],
    ['袋', 'dài', 'mw.', 'đại', 'túi, gói'],
    ['偷懒', 'tōu lǎn', '', 'thâu lãn', 'lười biếng'],
    ['大家', 'dàjiā', 'pron.', 'đại gia', 'mọi người'],
    ['热闹', 'rènao', 'adj.', 'nhiệt náo', 'náo nhiệt, ồn ào'],
    ['有意思', 'yǒu yìsi', '', 'hữu ý tứ', 'thú vị, có ý nghĩa'],
  ],
  names: [],
  // Chú thích & điểm ngữ pháp theo đúng sách (trang 152–154). tip = ghi chú thêm, không có trong sách.
  // Các ví dụ sách không dịch; phiên âm và nghĩa tiếng Việt do trang web soạn. Chú giải in ngay trong câu (汉字, 饮料) giữ nguyên như sách.
  notes: [
    {
      zh: '对……来说',
      title: 'Đối với... mà nói',
      body: 'Dùng để dẫn dắt đối tượng.',
      ex: [
        ['对学生来说，最重要的就是学习。', 'Duì xuésheng lái shuō, zuì zhòngyào de jiù shì xuéxí.', 'Đối với học sinh mà nói, điều quan trọng nhất chính là học tập.'],
        ['对日本人来说，汉字（Hànzì，chữ Hán）比较容易。', 'Duì Rìběn rén lái shuō, Hànzì bǐjiào róngyì.', 'Đối với người Nhật mà nói, chữ Hán tương đối dễ.'],
      ],
      tip: 'Trong bài khóa: 对北方人来说，饺子是很重要的一种食品吧？ “对 + người / nhóm người + 来说” thường đứng đầu câu, nêu ra đối tượng mà nhận xét ở vế sau hướng tới (với ai thì quan trọng, dễ, khó…).',
    },
  ],
  grammar: [
    {
      zh: '列举',
      title: 'Liệt kê',
      key: [['以前，过生日啦，过节啦，来客人啦，常常包饺子。', 'Yǐqián, guò shēngrì la, guò jié la, lái kèren la, chángcháng bāo jiǎozi.', 'Trước đây, nào là mừng sinh nhật, nào là ăn Tết, nào là nhà có khách, (người ta) thường gói sủi cảo.']],
      pattern: 'A 啦，B 啦，C 啦……',
      note: 'Cách nói thường dùng là “A 啦，B 啦，C 啦”.',
      ex: [
        ['我们大学有很多国家的留学生，美国啦，日本啦，英国啦……', 'Wǒmen dàxué yǒu hěn duō guójiā de liúxuéshēng, Měiguó la, Rìběn la, Yīngguó la……', 'Trường đại học của chúng tôi có du học sinh của nhiều nước, nào là Mỹ, nào là Nhật Bản, nào là Anh…'],
        ['大卫每次到商店都买很多东西，衣服啦，食品啦，啤酒啦……他都要买。', 'Dàwèi měi cì dào shāngdiàn dōu mǎi hěn duō dōngxi, yīfu la, shípǐn la, píjiǔ la…… tā dōu yào mǎi.', 'Mỗi lần đến cửa hàng Đại Vệ đều mua rất nhiều thứ, nào là quần áo, nào là thực phẩm, nào là bia… thứ gì anh ấy cũng muốn mua. (次 cì: lần)'],
        ['那儿有很多饮料（yǐnliào，đồ uống），咖啡啦，果汁啦，茶啦……随便喝。', 'Nàr yǒu hěn duō yǐnliào, kāfēi la, guǒzhī la, chá la…… suíbiàn hē.', 'Ở đó có rất nhiều đồ uống, nào là cà phê, nào là nước ép trái cây, nào là trà… uống tùy thích.'],
      ],
      tip: '“啦” (la, trợ từ đã học ở bài 16) đọc nhẹ, đặt sau mỗi mục được kể ra; tiếng Việt hay dịch là “nào là…, nào là…”. Thường nêu cái chung trước (很多国家的留学生, 很多东西, 很多饮料), kể các mục sau, rồi kết bằng “……” hoặc một vế tổng kết (常常包饺子, 他都要买).',
    },
    {
      zh: '得（děi）',
      title: 'Phải',
      key: [['做馅儿就得花很多时间呢。', 'Zuò xiànr jiù děi huā hěn duō shíjiān ne.', 'Làm nhân thôi đã phải tốn rất nhiều thời gian rồi.']],
      note: '“得” dùng trước động từ để biểu thị sự bất đắc dĩ.',
      ex: [
        ['包饺子比较麻烦，得花很多时间。', 'Bāo jiǎozi bǐjiào máfan, děi huā hěn duō shíjiān.', 'Gói sủi cảo khá phiền phức, phải mất nhiều thời gian.'],
        ['明天早上八点有课，我得七点起床。', 'Míngtiān zǎoshang bā diǎn yǒu kè, wǒ děi qī diǎn qǐ chuáng.', 'Sáng mai 8 giờ có tiết học, tôi phải dậy lúc 7 giờ. (起床 qǐ chuáng: thức dậy)'],
        ['今天很冷，零下五度。不过，我得去学校上课。', 'Jīntiān hěn lěng, língxià wǔ dù. Búguò, wǒ děi qù xuéxiào shàng kè.', 'Hôm nay rất lạnh, âm 5 độ. Nhưng tôi vẫn phải đến trường lên lớp.'],
      ],
      tip: 'Với nghĩa “phải”, “得” đọc là děi (khác “得” đọc dé trong 得到, hay trợ từ “de”). “得” đứng sau chủ ngữ, trước động từ: 我得去…, không nói 得我去…. Phủ định không nói “不得” mà dùng “不用” (bài 4): 明天没有课，我不用七点起床。',
    },
    {
      zh: '反问句（1）',
      title: 'Câu phản vấn (1)',
      key: [['超市不是有速冻饺子吗？', 'Chāoshì bú shì yǒu sùdòng jiǎozi ma?', 'Siêu thị chẳng phải có sủi cảo đông lạnh sao?']],
      note: 'Dùng “不是……吗” để nhấn mạnh sự khẳng định.',
      ex: [
        { ab: [
          ['A', '我不会说英语。', 'Wǒ bú huì shuō Yīngyǔ.', 'Tôi không biết nói tiếng Anh. (英语 Yīngyǔ: tiếng Anh)'],
          ['B', '你不是美国人吗？', 'Nǐ bú shì Měiguó rén ma?', 'Bạn chẳng phải là người Mỹ sao?'],
        ] },
        { ab: [
          ['A', '我不认识他。', 'Wǒ bú rènshi tā.', 'Tôi không quen anh ấy.'],
          ['B', '你们不是朋友吗？', 'Nǐmen bú shì péngyou ma?', 'Các bạn chẳng phải là bạn bè sao?'],
        ] },
        { ab: [
          ['A', '我喝茶。', 'Wǒ hē chá.', 'Tôi uống trà.'],
          ['B', '你不是喜欢喝咖啡吗？', 'Nǐ bú shì xǐhuan hē kāfēi ma?', 'Chẳng phải bạn thích uống cà phê sao?'],
        ] },
      ],
      tip: 'Câu phản vấn có hình thức câu hỏi nhưng ý là khẳng định: 你不是美国人吗？ = 你是美国人 (vậy mà lại không biết nói tiếng Anh?). Người nói thường tỏ ý ngạc nhiên hoặc nhắc lại điều ai cũng biết; tiếng Việt dịch là “chẳng phải… sao?”, “không phải… à?”. “不是” đứng trước phần vị ngữ: 超市不是有…, 你不是喜欢…; với câu “是” thì “不是” thay luôn cho “是”: 她不是玛丽的同屋吗？',
    },
    {
      zh: '如果……（的话），就……',
      title: 'Nếu... thì',
      key: [['如果想吃的话，就去买一袋。', 'Rúguǒ xiǎng chī dehuà, jiù qù mǎi yí dài.', 'Nếu muốn ăn thì đi mua một gói.']],
      note: '“如果” biểu thị giả thiết, dùng ở vế trước của câu; “就” dùng ở vế sau, nói rõ kết quả phát sinh của giả thiết.',
      ex: [
        ['如果坐地铁的话，比较快，也比较便宜。', 'Rúguǒ zuò dìtiě dehuà, bǐjiào kuài, yě bǐjiào piányi.', 'Nếu đi tàu điện ngầm thì tương đối nhanh, cũng tương đối rẻ.'],
        ['如果下午没课（的话），我们就去逛商店。', 'Rúguǒ xiàwǔ méi kè (dehuà), wǒmen jiù qù guàng shāngdiàn.', 'Nếu buổi chiều không có tiết học thì chúng ta đi dạo cửa hàng.'],
        { ab: [
          ['A', '我们周末去玩儿，你去吗？', 'Wǒmen zhōumò qù wánr, nǐ qù ma?', 'Cuối tuần chúng tôi đi chơi, bạn có đi không?'],
          ['B', '如果没别的安排（的话），我就去。', 'Rúguǒ méi bié de ānpái (dehuà), wǒ jiù qù.', 'Nếu không có sắp xếp gì khác thì tôi sẽ đi.'],
        ] },
      ],
      tip: '“的话” có thể lược bỏ (ví dụ ② ③ để trong ngoặc); khi đã có “的话” thì cũng có thể bỏ “如果”: 想吃的话，就去买一袋。 “就” là phó từ nên đứng sau chủ ngữ của vế sau (我们就去…, 我就去…), không đứng trước chủ ngữ; vế sau không có chủ ngữ thì “就” đứng đầu vế (就去买一袋). Ví dụ ① cho thấy vế sau cũng có thể không dùng “就”.',
    },
  ],
  // 朗读 trang 154: gộp cả 3 nhóm để dùng cho phần luyện nghe mở rộng; ở mục 一 của sách, mỗi nhóm hiển thị riêng.
  sounds: {
    words: [...QINGSHENG, ...ERHUA, ...SHENGDIAO],
  },
  // 替换练习 trang 155
  subs: [
    {
      lines: ['{0}，你得{1}。'],
      rows: [['作业很多', '做作业'], ['天气很冷', '买毛衣'], ['要换钱', '去银行'], ['从这儿到学校', '坐地铁'], ['明天朋友生日', '送礼物']],
    },
    {
      lines: ['如果{0}（的话），{1}就{2}。'],
      rows: [['想吃', '你', '去买一袋'], ['有意思', '我', '看'], ['质量好', '我', '买'], ['天气好', '他', '去玩儿'], ['明天不忙', '咱们', '去买东西']],
    },
  ],
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 154,
      parts: [
        { zh: '朗读 1. 轻声练习', vi: 'Đọc thành tiếng 1. Luyện đọc thanh nhẹ', kind: 'read', words: QINGSHENG },
        { zh: '朗读 2. 儿化练习', vi: 'Đọc thành tiếng 2. Luyện đọc vần cuốn lưỡi', kind: 'read', words: ERHUA },
        { zh: '朗读 3. 声调组合', vi: 'Đọc thành tiếng 3. Ghép thanh điệu', kind: 'read', words: SHENGDIAO },
        // Sách in mỗi dòng 3 cụm, mỗi cụm 4 âm tiết.
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __i__ian__ā__āng　__an__i__an__ong　__en__ing__uo__i', '2. b__j__l__x__　x__sh__p__g__　q__g__ch__h__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 155, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 155, sets: ['fill1', 'fill2'] },
    {
      n: '四', zh: '用“A 啦，B 啦，C 啦……”看图说话', vi: 'Dùng “A 啦, B 啦, C 啦” nói theo tranh', page: 156, kind: 'speak',
      note: 'Sách in 3 tranh: ① một thùng hoa quả chia 4 ngăn, có nhãn 香蕉 (xiāngjiāo, chuối), 葡萄 (pútao, nho), 苹果 (píngguǒ, táo), 西瓜 (xīguā, dưa hấu); ② bốn tấm biển tên trường: 北京大学, 清华大学, 南京大学, 复旦大学 (Fùdàn Dàxué, Đại học Phúc Đán); ③ một chàng trai chào bằng ba thứ tiếng: “Hello!”, “こんにちは” (tiếng Nhật) và “你好！”. Các dòng đề bài bên dưới là nội dung từng tranh, do trang web ghi lại.',
      tip: 'Mỗi tranh nói một câu theo mẫu “A 啦，B 啦，C 啦……”: nêu cái chung trước (这儿有很多…… / 中国有很多…… / 他会说……), rồi kể từng thứ, sau mỗi thứ thêm “啦”. Sau đó mở câu gợi ý để so.',
      prompts: [
        ['香蕉、葡萄、苹果、西瓜', 'xiāngjiāo, pútao, píngguǒ, xīguā', 'Tranh 1: chuối, nho, táo, dưa hấu'],
        ['北京大学、清华大学、南京大学、复旦大学', 'Běijīng Dàxué, Qīnghuá Dàxué, Nánjīng Dàxué, Fùdàn Dàxué', 'Tranh 2: Đại học Bắc Kinh, Đại học Thanh Hoa, Đại học Nam Kinh, Đại học Phúc Đán'],
        ['英语、日语、汉语', 'Yīngyǔ, Rìyǔ, Hànyǔ', 'Tranh 3: tiếng Anh (Hello!), tiếng Nhật (こんにちは), tiếng Trung (你好！)'],
      ],
      model: [
        ['这儿有很多水果，香蕉啦，葡萄啦，苹果啦，西瓜啦……我都喜欢吃。', 'Zhèr yǒu hěn duō shuǐguǒ, xiāngjiāo la, pútao la, píngguǒ la, xīguā la…… wǒ dōu xǐhuan chī.', 'Ở đây có rất nhiều hoa quả, nào là chuối, nào là nho, nào là táo, nào là dưa hấu… thứ nào tôi cũng thích ăn. (水果 shuǐguǒ: hoa quả)'],
        ['我每次去超市都买很多水果，香蕉啦，苹果啦，葡萄啦……', 'Wǒ měi cì qù chāoshì dōu mǎi hěn duō shuǐguǒ, xiāngjiāo la, píngguǒ la, pútao la……', 'Mỗi lần đi siêu thị tôi đều mua rất nhiều hoa quả, nào là chuối, nào là táo, nào là nho…'],
        ['中国有很多有名的大学，北京大学啦，清华大学啦，南京大学啦，复旦大学啦……', 'Zhōngguó yǒu hěn duō yǒumíng de dàxué, Běijīng Dàxué la, Qīnghuá Dàxué la, Nánjīng Dàxué la, Fùdàn Dàxué la……', 'Trung Quốc có rất nhiều trường đại học nổi tiếng, nào là Đại học Bắc Kinh, nào là Đại học Thanh Hoa, nào là Đại học Nam Kinh, nào là Đại học Phúc Đán…'],
        ['他会说很多语言，英语啦，日语啦，汉语啦……', 'Tā huì shuō hěn duō yǔyán, Yīngyǔ la, Rìyǔ la, Hànyǔ la……', 'Anh ấy biết nói nhiều thứ tiếng, nào là tiếng Anh, nào là tiếng Nhật, nào là tiếng Trung… (语言 yǔyán: ngôn ngữ)'],
      ],
    },
    { n: '五', zh: '用“不是……吗”改写句子', vi: 'Dùng “不是……吗” viết lại câu', page: 156, sets: ['bushi'] },
    { n: '六', page: 156, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill1',
      title: 'Chọn từ điền vào chỗ trống: 好吃 · 重要 · 偷懒 · 热闹 · 麻烦 · 有意思',
      type: 'fill',
      items: [
        { group: '1', q: '过节的时候，大家一起唱歌、跳舞，很___。', options: BANK1, answer: '热闹', also: ['有意思'], vi: 'Vào ngày lễ, mọi người cùng nhau ca hát, nhảy múa, rất náo nhiệt.', explain: 'Mỗi từ trong khung dùng một lần thì câu này điền “热闹” (“有意思” dành cho câu 3). Nói “很有意思” (rất thú vị) cũng đúng.' },
        { group: '2', q: '学习汉语最___的是多听多说，你要好好儿学习，不要……。', options: BANK1, answer: '重要', vi: 'Điều quan trọng nhất khi học tiếng Trung là nghe nhiều, nói nhiều…', explain: 'Giống ví dụ ① phần chú thích: 对学生来说，最重要的就是学习。' },
        { group: '2', q: '学习汉语最重要的是多听多说，你要好好儿学习，不要___。', options: BANK1, answer: '偷懒', vi: 'Điều quan trọng nhất khi học tiếng Trung là nghe nhiều, nói nhiều; bạn phải học hành chăm chỉ, đừng lười biếng.', explain: '“不要 + động từ”: đừng… ; “好好儿” (bài 16): hết sức, chăm chỉ.' },
        { group: '3', q: '这个电影特别___，同学们都很喜欢。', options: BANK1, answer: '有意思', vi: 'Bộ phim này đặc biệt thú vị, các bạn học đều rất thích.' },
        { group: '4', q: '饺子很___，不过包饺子有点儿……。', options: BANK1, answer: '好吃', vi: 'Sủi cảo rất ngon, nhưng…' },
        { group: '4', q: '饺子很好吃，不过包饺子有点儿___。', options: BANK1, answer: '麻烦', vi: 'Sủi cảo rất ngon, nhưng gói sủi cảo hơi phiền phức.', explain: '“有点儿 + tính từ” thường nói điều không như ý (bài 14); giống bài khóa: 包饺子比较麻烦。' },
      ],
    },
    {
      id: 'fill2',
      title: 'Chọn từ điền vào chỗ trống: 面食 · 米饭 · 饺子 · 味道 · 食品 · 大家 · 客人 · 超市',
      type: 'fill',
      items: [
        { group: '1', q: '北方人和南方人喜欢吃的东西有点儿不同。北方人喜欢吃___，比如……', options: BANK2, answer: '面食', vi: 'Người phương bắc và người phương nam thích ăn những thứ hơi khác nhau. Người phương bắc thích ăn đồ làm từ bột mì, ví dụ như…', explain: 'Bài khóa: 南方人喜欢吃米饭，不太喜欢吃面食 — tức là người phương bắc thích ăn đồ làm từ bột mì.' },
        { group: '1', q: '北方人喜欢吃面食，比如___；南方人喜欢吃……', options: BANK2, answer: '饺子', vi: 'Người phương bắc thích ăn đồ làm từ bột mì, ví dụ như sủi cảo; người phương nam thích ăn…', explain: 'Sau “比如” là một ví dụ cụ thể của “面食”: 饺子.' },
        { group: '1', q: '……南方人喜欢吃___，还有很多米（mǐ，gạo）做的……', options: BANK2, answer: '米饭', vi: '…người phương nam thích ăn cơm, còn có nhiều… làm từ gạo' },
        { group: '1', q: '南方人喜欢吃米饭，还有很多米（mǐ，gạo）做的___，……都很好。', options: BANK2, answer: '食品', vi: 'Người phương nam thích ăn cơm, còn có nhiều món ăn làm từ gạo…' },
        { group: '1', q: '南方人喜欢吃米饭，还有很多米做的食品，___都很好。', options: BANK2, answer: '味道', vi: 'Người phương nam thích ăn cơm, còn có nhiều món ăn làm từ gạo, hương vị đều rất ngon.' },
        { group: '2', q: '今天家里要来___，我去……买点儿东西，准备准备。', options: BANK2, answer: '客人', vi: 'Hôm nay nhà có khách đến, tôi đi… mua ít đồ, chuẩn bị một chút.' },
        { group: '2', q: '今天家里要来客人，我去___买点儿东西，准备准备。', options: BANK2, answer: '超市', vi: 'Hôm nay nhà có khách đến, tôi đi siêu thị mua ít đồ, chuẩn bị một chút.' },
        { group: '2', q: '今天家里要来客人，我去超市买点儿东西，准备准备。___都想吃什么呀？', options: BANK2, answer: '大家', vi: '… Mọi người đều muốn ăn gì nào?', explain: 'Mỗi từ dùng một lần: “客人” đã dùng ở chỗ trống đầu. Người nói hỏi tất cả mọi người nên dùng “大家”.' },
      ],
    },
    {
      id: 'bushi',
      title: 'Dùng “不是……吗” viết lại câu',
      type: 'order',
      items: [
        { prompt: '1. 她是玛丽的同屋。', tiles: ['她', '不是', '玛丽的', '同屋', '吗'], answers: ['她不是玛丽的同屋吗'], end: '？', vi: 'Chẳng phải cô ấy là bạn cùng phòng của Mary sao?', explain: 'Câu có “是” thì “不是” thay luôn cho “是”, cuối câu thêm “吗”.' },
        { prompt: '2. 大卫有汉语词典。', tiles: ['大卫', '不是', '有', '汉语词典', '吗'], answers: ['大卫不是有汉语词典吗'], end: '？', vi: 'Chẳng phải Đại Vệ có từ điển tiếng Trung sao?', explain: 'Giống câu bài khóa: 超市不是有速冻饺子吗？' },
        { prompt: '3. 他下午去图书馆借书。', tiles: ['他', '下午', '不是', '去图书馆', '借书', '吗'], answers: ['他下午不是去图书馆借书吗', '他不是下午去图书馆借书吗'], end: '？', vi: 'Chẳng phải buổi chiều anh ấy đi thư viện mượn sách sao? (借 jiè: mượn)', explain: '“不是” đặt trước phần vị ngữ; đặt trước “下午” (他不是下午去…) thì nhấn mạnh thời gian.' },
        { prompt: '4. 玛丽的妹妹会跳舞。', tiles: ['玛丽的', '妹妹', '不是', '会', '跳舞', '吗'], answers: ['玛丽的妹妹不是会跳舞吗'], end: '？', vi: 'Chẳng phải em gái của Mary biết nhảy sao?' },
        { prompt: '5. 我们坐地铁去朋友家。', tiles: ['我们', '不是', '坐地铁', '去', '朋友家', '吗'], answers: ['我们不是坐地铁去朋友家吗'], end: '？', vi: 'Chẳng phải chúng ta đi tàu điện ngầm đến nhà bạn sao?' },
      ],
    },
    // ---- Bài tập mở rộng (không có trong sách) ----
    {
      id: 'place',
      title: 'Đặt từ vào đúng vị trí (得, 不是, 就, 的话, 对, 来说, 啦)',
      type: 'place',
      items: [
        { q: '做馅儿A就B花C很多D时间呢。', word: '得', answer: 'B', vi: 'Làm nhân thôi đã phải tốn rất nhiều thời gian.', explain: '“得（děi）” đứng ngay trước động từ (花).' },
        { q: '今天很冷。不过，A我B去C学校D上课。', word: '得', answer: 'B', vi: 'Hôm nay rất lạnh. Nhưng tôi vẫn phải đến trường lên lớp.', explain: '“得” đứng sau chủ ngữ, trước động từ.' },
        { q: '你A喜欢B喝C咖啡D吗？', word: '不是', answer: 'A', vi: 'Chẳng phải bạn thích uống cà phê sao?' },
        { q: '如果想吃A的话，B去C买D一袋。', word: '就', answer: 'B', vi: 'Nếu muốn ăn thì đi mua một gói.', explain: 'Vế sau không có chủ ngữ nên “就” đứng đầu vế.' },
        { q: '如果下午没课，A我们B去C逛D商店。', word: '就', answer: 'B', vi: 'Nếu buổi chiều không có tiết học thì chúng ta đi dạo cửa hàng.', explain: '“就” là phó từ, đứng sau chủ ngữ (我们) và trước động từ.' },
        { q: '如果A坐地铁B，C比较快，D也比较便宜。', word: '的话', answer: 'B', vi: 'Nếu đi tàu điện ngầm thì tương đối nhanh, cũng tương đối rẻ.', explain: '“的话” đặt ở cuối vế điều kiện.' },
        { q: 'A学生B来说，C最重要的D就是学习。', word: '对', answer: 'A', vi: 'Đối với học sinh mà nói, điều quan trọng nhất chính là học tập.' },
        { q: '对北方人A，B饺子C是很重要的D一种食品。', word: '来说', answer: 'A', vi: 'Đối với người phương bắc mà nói, sủi cảo là một loại thực phẩm rất quan trọng.' },
        { q: '那儿有很多饮料，咖啡啦，果汁啦，茶A……B随便C喝D。', word: '啦', answer: 'A', vi: 'Ở đó có rất nhiều đồ uống, nào là cà phê, nào là nước ép trái cây, nào là trà… uống tùy thích.', explain: 'Mỗi mục được kể ra đều có “啦” theo sau, kể cả mục cuối.' },
      ],
    },
    {
      id: 'choose',
      title: 'Chọn đáp án đúng: 啦 · 得 · 不是……吗 · 如果……就…… · 对……来说',
      type: 'mcq',
      items: [
        { q: '我们大学有很多国家的留学生，美国___，日本___，英国___……', options: ['啦', '吗', '呢'], answer: 0, say: '我们大学有很多国家的留学生，美国啦，日本啦，英国啦……', vi: 'Trường đại học của chúng tôi có du học sinh của nhiều nước, nào là Mỹ, nào là Nhật Bản, nào là Anh…', explain: 'Liệt kê theo mẫu “A 啦，B 啦，C 啦……”.' },
        { q: '明天早上八点有课，我___七点起床。', options: ['得', '会', '不是'], answer: 0, say: '明天早上八点有课，我得七点起床。', vi: 'Sáng mai 8 giờ có tiết học, tôi phải dậy lúc 7 giờ.', explain: '“得（děi）” = phải, bất đắc dĩ phải làm.' },
        { q: 'A：明天我得去学校吗？\nB：明天没有课，你___去。', options: ['不用', '不得', '得不'], answer: 0, say: '明天没有课，你不用去。', vi: 'Ngày mai không có tiết học, bạn không cần đi.', explain: 'Phủ định của “得（děi）” là “不用”, không nói “不得”.' },
        { q: '包饺子比较___，得花很多时间。', options: ['麻烦', '好吃', '热闹'], answer: 0, say: '包饺子比较麻烦，得花很多时间。', vi: 'Gói sủi cảo khá phiền phức, phải mất nhiều thời gian.' },
        { q: 'A：我不认识他。\nB：你们___朋友吗？', options: ['不是', '是不是', '不'], answer: 0, say: '你们不是朋友吗？', vi: 'Các bạn chẳng phải là bạn bè sao?', explain: 'Câu hỏi chính phản “是不是” không dùng thêm “吗” (bài 13).' },
        { q: '你不是美国人吗？', sub: 'Câu này có nghĩa là gì?', options: ['Người nói cho rằng bạn là người Mỹ (nhấn mạnh khẳng định).', 'Người nói cho rằng bạn không phải người Mỹ.', 'Người nói không biết bạn là người nước nào.'], answer: 0, explain: '“不是……吗” là câu phản vấn, dùng để nhấn mạnh sự khẳng định.' },
        { q: '___明天天气好，我们就去玩儿。', options: ['如果', '就', '不过'], answer: 0, say: '如果明天天气好，我们就去玩儿。', vi: 'Nếu ngày mai trời đẹp thì chúng ta đi chơi.' },
        { q: 'A：我们周末去玩儿，你去吗？\nB：如果没别的安排，我___去。', options: ['就', '的话', '如果'], answer: 0, say: '如果没别的安排，我就去。', vi: 'Nếu không có sắp xếp gì khác thì tôi sẽ đi.' },
        { q: 'Câu nào đúng?', options: ['如果想吃的话，就去买一袋。', '如果想吃的话，去就买一袋。', '就如果想吃，的话去买一袋。'], answer: 0, say: '如果想吃的话，就去买一袋。', vi: 'Nếu muốn ăn thì đi mua một gói.', explain: '“如果……的话” ở vế trước; “就” ở vế sau, đứng trước động từ.' },
        { q: '___日本人来说，汉字比较容易。', options: ['对', '在', '从'], answer: 0, say: '对日本人来说，汉字比较容易。', vi: 'Đối với người Nhật mà nói, chữ Hán tương đối dễ.' },
      ],
    },
  ],
  write: '老师吃南方饭很买真会',
}
