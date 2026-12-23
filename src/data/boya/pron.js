// Phần 语音 · Ngữ âm (trang 23–34 của sách)
export default {
  initials: [
    ['Âm môi', '双唇音', ['b', 'p', 'm'], '八 怕 马'],
    ['Âm môi – răng', '唇齿音', ['f'], '风'],
    ['Âm đầu lưỡi trước', '舌尖前音', ['z', 'c', 's'], '子 词 三'],
    ['Âm đầu lưỡi giữa', '舌尖中音', ['d', 't', 'n', 'l'], '大 天 女 六'],
    ['Âm đầu lưỡi sau (uốn lưỡi)', '舌尖后音', ['zh', 'ch', 'sh', 'r'], '中 车 十 人'],
    ['Âm mặt lưỡi', '舌面音', ['j', 'q', 'x'], '几 七 下'],
    ['Âm cuống lưỡi', '舌根音', ['g', 'k', 'h'], '哥 开 火'],
  ],
  finals: [
    ['Vận mẫu đơn', ['a', 'o', 'e', 'i', 'u', 'ü']],
    ['Vận mẫu kép', ['ai', 'ei', 'ao', 'ou', 'ia', 'ie', 'iao', 'iou (iu)', 'ua', 'uo', 'uai', 'uei (ui)', 'üe']],
    ['Vận mẫu mũi', ['an', 'en', 'in', 'ün', 'ian', 'uan', 'üan', 'uen (un)', 'ang', 'eng', 'ing', 'ong', 'iang', 'iong', 'uang', 'ueng']],
    ['Đặc biệt', ['er', '-i (zhi chi shi ri)', '-i (zi ci si)']],
  ],
  tones: [
    [1, 'mā', '妈', 'mẹ', '55', 'cao, đều'],
    [2, 'má', '麻', 'sợi đay', '35', 'từ trung lên cao'],
    [3, 'mǎ', '马', 'con ngựa', '214', 'xuống thấp rồi lên'],
    [4, 'mà', '骂', 'mắng', '51', 'từ cao xuống thấp'],
  ],
  // Nghe và chọn âm tiết đúng (sách không ghi thanh điệu: web phát một thanh có bản ghi)
  drills: [
    { title: 'Thanh mẫu và vận mẫu (1)', initials: 'b p m f d t n l g k h', finals: 'a o e i u', pairs: ['bo-po', 'bo-ba', 'mo-me', 'fo-fu', 'mo-mu', 'da-ta', 'le-ne', 'gu-ku', 'hu-fu', 'mi-ni'] },
    { title: 'Thanh mẫu và vận mẫu (2)', initials: 'z c s zh ch sh r', finals: 'ai ao ou ei ua uo uai uei (ui)', pairs: ['zai-cai', 'zao-zhao', 'zhou-chou', 'shai-sai', 'cao-sao', 'chao-shao', 'rou-rao', 'zhua-zhuo', 'shei-sui', 'zhui-zhuai'] },
    { title: 'Thanh mẫu và vận mẫu (3)', initials: 'j q x n l', finals: 'i ü ia ie iao iou (iu) üe', pairs: ['nie-lie', 'lia-liao', 'ju-qu', 'jue-que', 'qu-xue', 'jie-jue', 'lie-lüe', 'qiu-que', 'nü-lü', 'ji-xi'] },
    { title: 'Thanh mẫu và vận mẫu (4)', initials: 'b d z zh j q', finals: 'an en in ian uen (un) uan ün üan', pairs: ['ban-bin', 'zen-zun', 'dun-duan', 'zhen-zhun', 'jun-juan', 'dan-duan', 'qian-quan', 'zhan-zhuan', 'zhun-jun', 'zan-zhan'] },
    { title: 'Thanh mẫu và vận mẫu (5)', initials: 'b p d t g k j q ch sh c s', finals: 'ang eng ing iang iong uang ong ueng', pairs: ['pang-bang', 'deng-teng', 'sang-cang', 'chuang-shuang', 'gong-kong', 'jing-jiong', 'weng-wang', 'chuang-chang', 'qing-xing', 'bing-beng'] },
  ],
  // Mẫu câu thường dùng
  daily: [
    ['你好。', 'Nǐ hǎo.', 'Xin chào'],
    ['早上好。', 'Zǎoshang hǎo.', 'Chào buổi sáng'],
    ['下午好。', 'Xiàwǔ hǎo.', 'Chào buổi chiều'],
    ['晚上好。', 'Wǎnshang hǎo.', 'Chào buổi tối'],
    ['晚安。', 'Wǎn’ān.', 'Chúc ngủ ngon'],
    ['谢谢。', 'Xièxie.', 'Cảm ơn'],
    ['不客气。', 'Bú kèqi.', 'Đừng khách sáo'],
    ['对不起。', 'Duìbuqǐ.', 'Xin lỗi'],
    ['没关系。', 'Méi guānxi.', 'Không sao, không có gì'],
    ['再见。', 'Zàijiàn.', 'Tạm biệt'],
    ['明天见。', 'Míngtiān jiàn.', 'Hẹn mai gặp'],
    ['请进。', 'Qǐng jìn.', 'Mời vào'],
    ['认识你很高兴。', 'Rènshi nǐ hěn gāoxìng.', 'Rất vui được làm quen với bạn'],
  ],
  // Từ ngữ thường dùng trên lớp
  classroom: [
    ['读生词', 'dú shēngcí', 'đọc từ mới'],
    ['打开书，第4页', 'dǎkāi shū, dì-sì yè', 'mở sách trang 4'],
    ['听', 'tīng', 'nghe'],
    ['读课文', 'dú kèwén', 'đọc bài khóa'],
    ['听写', 'tīngxiě', 'nghe viết (chính tả)'],
    ['跟我读', 'gēn wǒ dú', 'đọc theo tôi'],
    ['作业', 'zuòyè', 'bài tập về nhà'],
    ['做练习', 'zuò liànxí', 'làm bài tập'],
    ['老师', 'lǎoshī', 'giáo viên'],
    ['再说一遍', 'zài shuō yí biàn', 'nói lại một lần nữa'],
  ],
  // Biến âm
  changes: [
    {
      title: 'Biến điệu của thanh 3',
      rule: 'Hai thanh 3 đi liền nhau thì thanh 3 thứ nhất đọc thành thanh 2 (pinyin vẫn viết dấu thanh 3).',
      ex: [['你好', 'nǐ hǎo → ní hǎo'], ['手表', 'shǒubiǎo → shóubiǎo'], ['老虎', 'lǎohǔ → láohǔ'], ['洗手', 'xǐ shǒu → xí shǒu'], ['买水', 'mǎi shuǐ → mái shuǐ'], ['辅导', 'fǔdǎo → fúdǎo'], ['可以', 'kěyǐ → kéyǐ'], ['小鸟', 'xiǎo niǎo → xiáo niǎo'], ['起早', 'qǐ zǎo → qí zǎo']],
    },
    {
      title: 'Biến điệu của “一”',
      rule: 'Đứng một mình hoặc cuối từ đọc yī. Trước thanh 1, 2, 3 đọc yì; trước thanh 4 đọc yí.',
      ex: [['一天', 'yì tiān'], ['一年', 'yì nián'], ['一本', 'yì běn'], ['一个', 'yí gè']],
    },
    {
      title: 'Biến điệu của “不”',
      rule: 'Đứng một mình hoặc trước thanh 1, 2, 3 đọc bù; trước thanh 4 đọc bú.',
      ex: [['不听', 'bù tīng'], ['不学', 'bù xué'], ['不想', 'bù xiǎng'], ['不去', 'bú qù']],
    },
    {
      title: 'Thanh nhẹ',
      rule: 'Một số âm tiết đọc nhẹ và ngắn, không dấu thanh.',
      ex: [['妈妈', 'māma'], ['我们', 'wǒmen'], ['回来', 'huílai'], ['你的', 'nǐ de'], ['朋友', 'péngyou'], ['哥哥', 'gēge'], ['你们', 'nǐmen'], ['出去', 'chūqu'], ['漂亮', 'piàoliang']],
    },
    {
      title: 'Vần uốn lưỡi (儿化)',
      rule: 'Thêm r vào cuối vần, uốn lưỡi khi đọc. Đôi khi đổi nghĩa hoặc từ loại.',
      ex: [['画 → 画儿', 'huà (vẽ) → huàr (bức tranh)'], ['错 → 错儿', 'cuò (sai) → cuòr (lỗi sai)'], ['信 → 信儿', 'xìn (tin) → xìnr (tin nhắn)']],
    },
  ],
  // Quy tắc viết âm tiết
  spelling: [
    ['ü hoặc vần bắt đầu bằng ü đứng một mình: thêm y, bỏ hai chấm', 'ü → yu, üe → yue'],
    ['i đứng một mình: thêm y', 'i → yi'],
    ['Vần bắt đầu bằng i đứng một mình: đổi i thành y', 'iao → yao, iou → you'],
    ['u đứng một mình: thêm w', 'u → wu'],
    ['Vần bắt đầu bằng u đứng một mình: đổi u thành w', 'ua → wa, uai → wai, uan → wan, uang → wang'],
    ['ü ghép với j, q, x: bỏ hai chấm', 'jü → ju, qü → qu, xü → xu'],
    ['iou, uei, uen sau thanh mẫu viết gọn thành iu, ui, un', 'jiu, tui, lun'],
  ],
  toneMark: [
    ['Âm tiết chỉ có một nguyên âm: đánh dấu trên nguyên âm đó', 'bā, bō, tè, mí, lǘ'],
    ['Có a: dấu trên a', 'bāo, bāi, zhuāng'],
    ['Không có a mà có e: dấu trên e', 'bèi, què'],
    ['Có o (không có a, e): dấu trên o', 'lóu, jiǒng'],
    ['u và i đi liền nhau: dấu trên nguyên âm đứng sau', 'tuì, jiǔ'],
  ],
  // Luyện tập tổng hợp: phân biệt âm bằng từ có nghĩa [pinyin, chữ Hán]
  review: [
    { title: 'b — p', pairs: [[['pùzi', '铺子'], ['bùzi', '步子']], [['bùfá', '步伐'], ['pǔfǎ', '普法']], [['màibó', '脉搏'], ['bàopò', '爆破']], [['piǎobái', '漂白'], ['bāngpài', '帮派']], [['miánbù', '棉布'], ['diànpù', '店铺']], [['míngbai', '明白'], ['ménpái', '门牌']]] },
    { title: 'd — t', pairs: [[['dùzi', '肚子'], ['tùzi', '兔子']], [['dāngmiàn', '当面'], ['tāngmiàn', '汤面']], [['dàitì', '代替'], ['dìtú', '地图']], [['tuǒdang', '妥当'], ['duō tàng', '多烫']], [['tèbié', '特别'], ['bié de', '别的']], [['tuīdòng', '推动'], ['tǔduī', '土堆']]] },
    { title: 'g — k', pairs: [[['gēge', '哥哥'], ['kěkě', '可可']], [['kuānguǎng', '宽广'], ['kānguǎn', '看管']], [['kāiguān', '开关'], ['gàiguān', '概观']], [['guà hào', '挂号'], ['guàkào', '挂靠']], [['guānxīn', '关心'], ['kuān xīn', '宽心']], [['gēn bān', '跟班'], ['kěngàn', '肯干']]] },
    { title: 'j — q', pairs: [[['jījí', '积极'], ['jīqì', '机器']], [['jiējí', '阶级'], ['qièjì', '切记']], [['jīchuáng', '机床'], ['qǐ chuáng', '起床']], [['jìnghè', '敬贺'], ['qìnghè', '庆贺']]] },
    { title: 'zh — ch', pairs: [[['zhǎnlǎn', '展览'], ['chǎn luǎn', '产卵']], [['zhèngzhì', '政治'], ['chéngchí', '城池']], [['zhìlǐ', '治理'], ['chīlì', '吃力']], [['zhuāntou', '砖头'], ['chuántóu', '船头']]] },
    { title: 'zh ch sh — z c s', pairs: [[['zhàn qián', '站前'], ['zǎn qián', '攒钱']], [['shāngyè', '商业'], ['sǎngyīn', '嗓音']], [['chēngzàn', '称赞'], ['zēnghèn', '憎恨']], [['zhìdì', '质地'], ['zǐdì', '子弟']]] },
    { title: 'j q x — zh ch sh', pairs: [[['jūzhù', '居住'], ['qūchú', '驱除']], [['jiūjìng', '究竟'], ['qiújìn', '囚禁']], [['juédìng', '决定'], ['quèshí', '确实']], [['jūnduì', '军队'], ['qúnjū', '群居']]] },
    { title: 'an en in — ang eng ing', pairs: [[['lán tiān', '蓝天'], ['láng háo', '狼嚎']], [['wánshuǎ', '玩耍'], ['wángguó', '王国']], [['běnlái', '本来'], ['béng lái', '甭来']], [['fèntǔ', '粪土'], ['fēngdù', '风度']], [['nín hǎo', '您好'], ['níngjìng', '宁静']], [['línlì', '林立'], ['línglóng', '玲珑']]] },
  ],
  // Tổ hợp bốn thanh: [chữ Hán, pinyin, tổ hợp]
  combos: [
    ['冬瓜', 'dōngguā', '1-1'], ['书桌', 'shūzhuō', '1-1'], ['发生', 'fāshēng', '1-1'],
    ['红茶', 'hóngchá', '2-2'], ['敌人', 'dírén', '2-2'], ['防尘', 'fángchén', '2-2'],
    ['好听', 'hǎotīng', '3-1'], ['访谈', 'fǎngtán', '3-2'], ['旅费', 'lǚfèi', '3-4'],
    ['测验', 'cèyàn', '4-4'], ['放弃', 'fàngqì', '4-4'], ['半夜', 'bànyè', '4-4'],
    ['批评', 'pīpíng', '1-2'], ['婚礼', 'hūnlǐ', '1-3'], ['出嫁', 'chū jià', '1-4'],
    ['连接', 'liánjiē', '2-1'], ['肥美', 'féiměi', '2-3'], ['淘汰', 'táotài', '2-4'],
    ['痛苦', 'tòngkǔ', '4-3'], ['正直', 'zhèngzhí', '4-2'], ['大米', 'dàmǐ', '4-3'],
  ],
  // Nghe và ghi thanh điệu
  toneSyllables: ['mai', 'bo', 'qiu', 'dui', 'meng', 'bie', 'lou', 'juan', 'bei', 'long'],
  // Viết lại theo đúng quy tắc: [sai, đúng, phương án nhiễu]
  fixSpelling: [['liou', 'liu', 'lio'], ['yie', 'ye', 'ie'], ['jü', 'ju', 'jv'], ['qüan', 'quan', 'qvan'], ['tuei', 'tui', 'tei'], ['luen', 'lun', 'len'], ['iao', 'yao', 'yiao'], ['uan', 'wan', 'wuan'], ['ü', 'yu', 'yü'], ['i', 'yi', 'y']],
  // Dựa vào quy tắc, viết các âm tiết (đứng một mình)
  writeSyllables: [['i', 'yi'], ['ie', 'ye'], ['uai', 'wai'], ['uang', 'wang'], ['ian', 'yan'], ['u', 'wu'], ['uei', 'wei'], ['ü', 'yu'], ['iong', 'yong'], ['uo', 'wo'], ['uen', 'wen'], ['üe', 'yue'], ['iou', 'you'], ['ua', 'wa'], ['ueng', 'weng'], ['ün', 'yun']],
  // Viết thanh điệu cho từ: [chữ Hán, không dấu, có dấu, nghĩa]
  markWords: [['拼音', 'pinyin', 'pīnyīn', 'phiên âm'], ['声调', 'shengdiao', 'shēngdiào', 'thanh điệu'], ['汉字', 'Hanzi', 'Hànzì', 'chữ Hán'], ['生词', 'shengci', 'shēngcí', 'từ mới'], ['语法', 'yufa', 'yǔfǎ', 'ngữ pháp']],
  // Âm tiết mẫu để nghe từng thanh mẫu (thanh mẫu ghép với vận mẫu quen dùng khi dạy)
  initialSyl: { b: 'bo', p: 'po', m: 'mo', f: 'fo', d: 'de', t: 'te', n: 'ne', l: 'le', g: 'ge', k: 'ke', h: 'he', j: 'ji', q: 'qi', x: 'xi', zh: 'zhi', ch: 'chi', sh: 'shi', r: 'ri', z: 'zi', c: 'ci', s: 'si' },
  // Âm tiết đứng một mình của từng vận mẫu (theo quy tắc viết y / w)
  finalSyl: { a: 'a', o: 'o', e: 'e', i: 'yi', u: 'wu', ü: 'yu', ai: 'ai', ei: 'ei', ao: 'ao', ou: 'ou', ia: 'ya', ie: 'ye', iao: 'yao', 'iou (iu)': 'you', ua: 'wa', uo: 'wo', uai: 'wai', 'uei (ui)': 'wei', üe: 'yue', an: 'an', en: 'en', in: 'yin', ün: 'yun', ian: 'yan', uan: 'wan', üan: 'yuan', 'uen (un)': 'wen', ang: 'ang', eng: 'beng', ing: 'ying', ong: 'dong', iang: 'yang', iong: 'yong', uang: 'wang', ueng: 'weng', er: 'er', '-i (zhi chi shi ri)': 'zhi', '-i (zi ci si)': 'zi' },
}
