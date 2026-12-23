// Bài 4 · 图书馆在哪儿 · Thư viện ở đâu?
export default {
  n: 4,
  goal: 'Hỏi đường, nói vị trí bằng 在 / 是 và các phương vị đông – tây – nam – bắc, trái – phải.',
  dialogs: [
    {
      scene: 'Mary hỏi đường đến thư viện.',
      lines: [
        ['玛丽', '同学，请问，图书馆在哪儿？', 'Tóngxué, qǐngwèn, túshūguǎn zài nǎr?', 'Bạn ơi, cho mình hỏi, thư viện ở đâu vậy?'],
        ['学生A', '对不起，我不是这个学校的学生，不知道。', 'Duìbuqǐ, wǒ bú shì zhège xuéxiào de xuésheng, bù zhīdào.', 'Xin lỗi, mình không phải học sinh của trường này, mình không biết.'],
        ['玛丽', '没关系。', 'Méi guānxi.', 'Không sao.'],
      ],
      questions: [
        { q: '学生A知道图书馆在哪儿吗？', vi: 'Bạn học sinh A có biết thư viện ở đâu không?', options: ['知道', '不知道'], answer: 1 },
        { q: 'Vì sao bạn ấy không biết?', options: ['Vì bạn ấy không phải học sinh của trường này.', 'Vì bạn ấy là giáo viên.', 'Vì thư viện đóng cửa.'], answer: 0 },
      ],
    },
    {
      scene: 'Mary hỏi một bạn khác về tòa nhà văn phòng.',
      lines: [
        ['玛丽', '同学，这儿是办公楼吗？', 'Tóngxué, zhèr shì bàngōnglóu ma?', 'Bạn ơi, đây là tòa nhà văn phòng phải không?'],
        ['学生B', '不是，这是教学楼，办公楼在那儿，宿舍楼的北边。', 'Bú shì, zhè shì jiàoxuélóu, bàngōnglóu zài nàr, sùshèlóu de běibian.', 'Không phải, đây là tòa nhà giảng đường, tòa văn phòng ở đằng kia, phía bắc của ký túc xá.'],
        ['玛丽', '是左边的楼吗？', 'Shì zuǒbian de lóu ma?', 'Là tòa nhà bên trái à?'],
        ['学生B', '不，是右边的楼。', 'Bù, shì yòubian de lóu.', 'Không, là tòa nhà bên phải.'],
        ['玛丽', '谢谢。', 'Xièxie.', 'Cảm ơn bạn.'],
        ['学生B', '不用谢。', 'Búyòng xiè.', 'Không có gì.'],
      ],
      questions: [
        { q: '这儿是办公楼吗？', vi: 'Chỗ này có phải tòa văn phòng không?', options: ['是，这儿是办公楼。', '不是，这儿是教学楼。', '不是，这儿是图书馆。'], answer: 1 },
        { q: '办公楼在哪儿？', vi: 'Tòa văn phòng ở đâu?', options: ['宿舍楼的北边', '宿舍楼的南边', '教学楼的左边'], answer: 0 },
        { q: '办公楼是左边的楼吗？', vi: 'Tòa văn phòng là tòa bên trái à?', options: ['是左边的楼', '是右边的楼'], answer: 1 },
      ],
    },
  ],
  vocab: [
    ['请问', 'qǐngwèn', 'v.', 'thỉnh vấn', 'xin hỏi'],
    ['图书馆', 'túshūguǎn', 'n.', 'đồ thư quán', 'thư viện'],
    ['在', 'zài', 'v.', 'tại', 'ở, tại'],
    ['哪儿', 'nǎr', 'pron.', 'ná nhi', 'ở đâu'],
    ['对不起', 'duìbuqǐ', 'v.', 'đối bất khởi', 'xin lỗi'],
    ['个', 'gè', 'mw.', 'cá', 'cái, chiếc (lượng từ)'],
    ['学校', 'xuéxiào', 'n.', 'học hiệu', 'trường học'],
    ['知道', 'zhīdào', 'v.', 'tri đạo', 'biết'],
    ['没关系', 'méi guānxi', '', 'một quan hệ', 'không sao, không có gì'],
    ['这儿', 'zhèr', 'pron.', 'giá nhi', 'ở đây'],
    ['办公楼', 'bàngōnglóu', 'n.', 'biện công lâu', 'tòa nhà văn phòng'],
    ['楼', 'lóu', 'n.', 'lâu', 'tòa nhà'],
    ['教学', 'jiàoxué', 'n.', 'giáo học', 'dạy học'],
    ['那儿', 'nàr', 'pron.', 'ná nhi', 'chỗ kia, ở kia'],
    ['宿舍', 'sùshè', 'n.', 'túc xá', 'ký túc xá'],
    ['北边', 'běibian', 'n.', 'bắc biên', 'phía bắc'],
    ['左边', 'zuǒbian', 'n.', 'tả biên', 'bên trái'],
    ['右边', 'yòubian', 'n.', 'hữu biên', 'bên phải'],
    ['不用谢', 'búyòng xiè', '', 'bất dụng tạ', 'không cần cảm ơn, không có gì'],
    ['不用', 'búyòng', 'adv.', 'bất dụng', 'không cần'],
  ],
  names: [],
  // Điểm ngữ pháp theo đúng sách (trang 55–56; bài này không có chú thích). tip = ghi chú thêm, không có trong sách.
  notes: [],
  grammar: [
    {
      zh: '在 / 是',
      title: 'Ở, tại',
      key: [
        ['图书馆在哪儿？', 'Túshūguǎn zài nǎr?', 'Thư viện ở đâu?'],
        ['这儿是办公楼吗？', 'Zhèr shì bàngōnglóu ma?', 'Đây là tòa nhà văn phòng phải không?'],
      ],
      parts: [
        {
          zh: 'n. + 在 + 方位',
          vi: 'Danh từ + 在 + phương vị',
          ex: [
            ['图书馆在那儿。', 'Túshūguǎn zài nàr.', 'Thư viện ở đằng kia.'],
            ['加拿大在美国的北边。', 'Jiānádà zài Měiguó de běibian.', 'Canada ở phía bắc nước Mỹ.'],
            ['教学楼在宿舍楼的右边。', 'Jiàoxuélóu zài sùshèlóu de yòubian.', 'Tòa nhà giảng đường ở bên phải ký túc xá.'],
          ],
        },
        {
          zh: '方位 + 是 + n.',
          vi: 'Phương vị + 是 + danh từ',
          ex: [
            ['那儿是宿舍楼。', 'Nàr shì sùshèlóu.', 'Đằng kia là ký túc xá.'],
            ['教学楼的北边是图书馆。', 'Jiàoxuélóu de běibian shì túshūguǎn.', 'Phía bắc tòa nhà giảng đường là thư viện.'],
            ['玛丽的左边是大卫。', 'Mǎlì de zuǒbian shì Dàwèi.', 'Bên trái Mary là Đại Vệ.'],
          ],
        },
      ],
      tip: 'Biết vật, muốn nói nó ở đâu thì dùng 在 (图书馆在那儿); biết chỗ, muốn nói chỗ đó là gì thì dùng 是 (那儿是宿舍楼).',
    },
    {
      zh: '哪儿',
      title: 'Ở đâu',
      key: [['图书馆在哪儿？', 'Túshūguǎn zài nǎr?', 'Thư viện ở đâu?']],
      note: 'Đại từ nghi vấn, dùng để hỏi nơi chốn, cuối câu không cần thêm “吗”.',
      ex: [
        ['我的书在哪儿？', 'Wǒ de shū zài nǎr?', 'Sách của tôi ở đâu?'],
        ['你们的宿舍楼在哪儿？', 'Nǐmen de sùshèlóu zài nǎr?', 'Ký túc xá của các bạn ở đâu?'],
      ],
    },
    {
      zh: '方位名词（1）',
      title: 'Danh từ phương vị (1)',
      key: [['办公楼在那儿，宿舍楼的北边。', 'Bàngōnglóu zài nàr, sùshèlóu de běibian.', 'Tòa nhà văn phòng ở đằng kia, phía bắc ký túc xá.']],
      pattern: '东 (dōng) / 西 (xī) / 南 (nán) / 北 + 边 → 东边 / 西边 / 南边 / 北边',
      note: 'Đông / tây / nam / bắc + 边 → phía đông / phía tây / phía nam / phía bắc.',
      ex: [
        ['教学楼在图书馆的北边。', 'Jiàoxuélóu zài túshūguǎn de běibian.', 'Tòa nhà giảng đường ở phía bắc thư viện.'],
        ['李军在大卫的右边。', 'Lǐ Jūn zài Dàwèi de yòubian.', 'Lý Quân ở bên phải Đại Vệ.'],
        ['日本在中国的东边。', 'Rìběn zài Zhōngguó de dōngbian.', 'Nhật Bản ở phía đông Trung Quốc.'],
      ],
    },
  ],
  sounds: {
    table: { cols: ['zh', 'ch', 'sh', 'r'], rows: ['an', 'ang', 'ua', 'i'], cells: [['zhan', 'chan', 'shan', 'ran'], ['zhang', 'chang', 'shang', 'rang'], ['zhua', 'chua', 'shua', 'rua'], ['zhi', 'chi', 'shi', 'ri']] },
    words: [
      ['shāngdiàn', '商店', 'cửa hàng'], ['chī fàn', '吃饭', 'ăn cơm'], ['zhuānyè', '专业', 'chuyên ngành'], ['zhuāzhù', '抓住', 'nắm lấy'],
      ['fānyì', '翻译', 'phiên dịch'], ['shēngrì', '生日', 'sinh nhật'], ['chāoshì', '超市', 'siêu thị'], ['shūdiàn', '书店', 'hiệu sách'],
      ['fāngmiàn', '方面', 'phương diện'], ['gōngkè', '功课', 'bài vở'],
    ],
  },
  subs: [
    { lines: ['A：{0}在哪儿？', 'B：{0}在{1}的{2}。'], rows: [['图书馆', '宿舍楼', '北边'], ['教学楼', '图书馆', '南边'], ['玛丽', '大卫', '右边'], ['词典', '汉语书', '左边']] },
    { lines: ['A：右边的楼是{0}吗？', 'B：不，{0}是左边的楼。'], rows: [['图书馆'], ['宿舍楼'], ['教学楼'], ['办公楼']] },
    {
      lines: ['A：请问，{0}？', 'B：{1}'],
      rows: [['图书馆在哪儿', '图书馆在宿舍楼的右边。'], ['宿舍楼在哪儿', '宿舍楼在教学楼的北边。'], ['这是中村的汉语书吗', '不是，这是中村的日语书。'], ['她是美国人吗', '不是，她是加拿大人。']],
      note: 'Sách để trống câu của B và cho 4 tranh: ① 宿舍楼 bên trái, 图书馆 bên phải; ② 宿舍楼 ở phía sau (phía bắc) 教学楼; ③ quyển sách 日语 cạnh 中村; ④ Mary (người Canada). Câu B ở đây là gợi ý theo tranh.',
    },
  ],
  // Sơ đồ khuôn viên (bài tập 5 trong sách): bắc ở phía trên
  map: { nw: '宿舍楼', ne: '图书馆', sw: '办公楼', se: '教学楼' },
  // 课堂练习 · Bài tập trong sách: đúng thứ tự, cách đánh số và trang của sách.
  // sets: bài làm trực tuyến lấy từ `sets` bên dưới. Bộ nào trong `sets` không được nhắc ở đây là bài tập mở rộng.
  book: [
    {
      n: '一', zh: '语音练习', vi: 'Luyện tập ngữ âm', page: 56,
      parts: [
        { zh: '朗读', vi: 'Đọc thành tiếng', kind: 'read' },
        { zh: '听写', vi: 'Nghe và viết', kind: 'dictation', lines: ['1. __u__i　__uo__ai　__i__i　__i__i　__ao__i', '2. d__r__　ch__f__　sh__y__　m__b__　h__g__'] },
      ],
    },
    { n: '二', zh: '替换练习', vi: 'Luyện tập thay thế', page: 56, kind: 'subs' },
    { n: '三', zh: '选词填空', vi: 'Chọn từ điền vào chỗ trống', page: 58, sets: ['fill'] },
    { n: '四', zh: '用“哪儿”把下列句子改成疑问句', vi: 'Đổi các câu sau thành câu nghi vấn có dùng “哪儿”', page: 58, sets: ['nar'] },
    {
      n: '五', zh: '根据下图，用“在”“是”说出办公楼、教学楼、宿舍楼、图书馆的位置', page: 59, kind: 'speak',
      map: true,
      tip: 'Nhìn sơ đồ, tự nói 4–6 câu: dùng “在” (A 在 B 的…边) và “是” (A 的…边是 B). Sau đó mở câu gợi ý để so.',
      vi: 'Dựa vào hình vẽ, dùng “在”, “是” để nói về vị trí của tòa nhà văn phòng, tòa nhà lớp học, tòa nhà ký túc xá và thư viện',
      model: [
        ['宿舍楼在图书馆的左边。', 'Sùshèlóu zài túshūguǎn de zuǒbian.', 'Ký túc xá ở bên trái thư viện.'],
        ['图书馆在宿舍楼的右边。', 'Túshūguǎn zài sùshèlóu de yòubian.', 'Thư viện ở bên phải ký túc xá.'],
        ['办公楼在宿舍楼的南边。', 'Bàngōnglóu zài sùshèlóu de nánbian.', 'Tòa nhà văn phòng ở phía nam ký túc xá.'],
        ['教学楼在办公楼的右边。', 'Jiàoxuélóu zài bàngōnglóu de yòubian.', 'Tòa nhà lớp học ở bên phải tòa nhà văn phòng.'],
        ['图书馆的南边是教学楼。', 'Túshūguǎn de nánbian shì jiàoxuélóu.', 'Phía nam thư viện là tòa nhà lớp học.'],
        ['办公楼的北边是宿舍楼。', 'Bàngōnglóu de běibian shì sùshèlóu.', 'Phía bắc tòa nhà văn phòng là ký túc xá.'],
      ],
    },
    { n: '六', zh: '完成对话', vi: 'Hoàn thành hội thoại', page: 59, sets: ['dialog'] },
    { n: '七', page: 59, zh: '模仿书写下列汉字', vi: 'Tập viết các chữ Hán sau theo mẫu', kind: 'write' },
  ],
  sets: [
    {
      id: 'fill',
      title: 'Chọn từ điền vào chỗ trống: 在 · 是 · 这儿 · 哪儿 · 那儿',
      type: 'fill',
      items: [
        { q: '___是学生宿舍楼吗？', options: ['这儿', '哪儿', '在', '是'], answer: '这儿', vi: 'Đây là ký túc xá sinh viên phải không?' },
        { q: '这儿不是图书馆，图书馆在___。', options: ['这儿', '那儿', '哪儿', '是'], answer: '那儿', vi: 'Đây không phải thư viện, thư viện ở đằng kia.' },
        { q: '教学楼___办公楼的北边。', options: ['在', '是', '那儿', '哪儿'], answer: '在', vi: 'Tòa giảng đường ở phía bắc tòa văn phòng.' },
        { q: '学校的南边___商店。', options: ['在', '是', '这儿', '哪儿'], answer: '是', vi: 'Phía nam trường học là cửa hàng (商店 shāngdiàn).' },
        { q: '请问，办公楼在___？', options: ['哪儿', '这儿', '那儿', '是'], answer: '哪儿', vi: 'Xin hỏi, tòa văn phòng ở đâu?' },
      ],
    },
    {
      id: 'nar',
      title: 'Đổi thành câu hỏi với “哪儿”',
      type: 'order',
      items: [
        { prompt: '宿舍楼在图书馆的北边。', tiles: ['宿舍楼', '在', '哪儿'], answers: ['宿舍楼在哪儿'], end: '？', vi: 'Ký túc xá ở đâu?' },
        { prompt: '日本在中国的东边。', tiles: ['在', '日本', '哪儿'], answers: ['日本在哪儿'], end: '？', vi: 'Nhật Bản ở đâu?' },
        { prompt: '右边的楼是办公楼。', tiles: ['办公楼', '哪儿', '在'], answers: ['办公楼在哪儿'], end: '？', vi: 'Tòa văn phòng ở đâu?' },
        { prompt: '我的课本在词典的下边 (xiàbian: bên dưới)。', tiles: ['课本', '我的', '哪儿', '在'], answers: ['我的课本在哪儿'], end: '？', vi: 'Sách giáo trình của tôi ở đâu?' },
        { prompt: '那是留学生的宿舍楼。', tiles: ['留学生的', '在', '宿舍楼', '哪儿'], answers: ['留学生的宿舍楼在哪儿'], end: '？', vi: 'Ký túc xá du học sinh ở đâu?' },
      ],
    },
    {
      id: 'map',
      title: 'Nhìn sơ đồ: đúng hay sai?',
      type: 'mcq',
      map: true,
      items: [
        { q: '图书馆在宿舍楼的东边。', options: ['Đúng', 'Sai'], answer: 0, say: '图书馆在宿舍楼的东边。', explain: 'Bắc ở phía trên nên bên phải là phía đông.' },
        { q: '办公楼在宿舍楼的北边。', options: ['Đúng', 'Sai'], answer: 1, say: '办公楼在宿舍楼的南边。', explain: 'Tòa văn phòng ở phía dưới ký túc xá, tức là phía nam.' },
        { q: '教学楼的北边是图书馆。', options: ['Đúng', 'Sai'], answer: 0, say: '教学楼的北边是图书馆。' },
        { q: '教学楼在办公楼的西边。', options: ['Đúng', 'Sai'], answer: 1, say: '教学楼在办公楼的东边。', explain: 'Tòa giảng đường ở bên phải tòa văn phòng: phía đông.' },
        { q: '宿舍楼的南边是______。', options: ['办公楼', '图书馆', '教学楼'], answer: 0, say: '宿舍楼的南边是办公楼。' },
        { q: '图书馆在教学楼的______。', options: ['北边', '南边', '西边'], answer: 0, say: '图书馆在教学楼的北边。' },
      ],
    },
    {
      id: 'dialog',
      title: 'Hoàn thành hội thoại',
      type: 'mcq',
      items: [
        { q: 'A：教学楼在哪儿？\nB：对不起，我不知道。\nA：______。', options: ['没关系', '不用谢', '谢谢'], answer: 0, say: '没关系。' },
        { q: 'A：李军，这是你的书吗？\nB：是，谢谢你。\nA：______。', options: ['不用谢', '没关系', '对不起'], answer: 0, say: '不用谢。' },
      ],
    },
    {
      id: 'loc',
      title: 'Hỏi đường trong trường',
      type: 'mcq',
      items: [
        { q: 'A：请问，这儿是图书馆吗？\nB：不是，图书馆______。', options: ['在那儿', '是那儿', '在哪儿'], answer: 0, say: '不是，图书馆在那儿。' },
        { q: 'A：同学，请问，教学楼在哪儿？\nB：在那儿，图书馆的______。', options: ['南边', '南', '在南边'], answer: 0, say: '在那儿，图书馆的南边。', explain: 'Danh từ phương vị là 南边 (南 + 边).' },
        { q: 'A：请问，办公楼在哪儿？\nB：对不起，我不知道。\nA：______。', options: ['没关系', '不用谢', '不客气'], answer: 0, say: '没关系。' },
      ],
    },
  ],
  write: '学问在哪这个楼教那用',
}
