// Ngữ pháp trọng tâm theo cấp HSK. Mỗi ví dụ: [chữ Hán, pinyin, nghĩa]
// Pinyin viết liền theo từ (quy tắc chính tả pinyin), thanh nhẹ không dấu.
// forms (không bắt buộc): mẫu khẳng định / phủ định / nghi vấn. Để null khi cấu trúc không có dạng đó.

export const grammar = {
  1: [
    {
      title: 'Câu chữ 是',
      pattern: 'A + 是 + B',
      note: 'Dùng để nói A là B. Phủ định thêm 不 trước 是 (不 đọc thành bú vì đứng trước thanh 4).',
      ex: [
        ['我是学生。', 'Wǒ shì xuésheng.', 'Tôi là học sinh.'],
        ['他不是老师。', 'Tā bú shì lǎoshī.', 'Anh ấy không phải là giáo viên.'],
      ],
    },
    {
      title: 'Câu hỏi với 吗',
      pattern: 'Câu trần thuật + 吗？',
      note: 'Thêm 吗 vào cuối câu để tạo câu hỏi có/không. Trật tự từ giữ nguyên.',
      ex: [
        ['你是中国人吗？', 'Nǐ shì Zhōngguórén ma?', 'Bạn là người Trung Quốc phải không?'],
        ['你喝茶吗？', 'Nǐ hē chá ma?', 'Bạn có uống trà không?'],
      ],
    },
    {
      title: 'Tính từ làm vị ngữ',
      pattern: 'Chủ ngữ + 很 + tính từ',
      note: 'Không đặt 是 trước tính từ (không nói 她是漂亮). Thường thêm 很 cho câu tự nhiên; khi đó 很 gần như không còn nghĩa "rất".',
      ex: [
        ['她很漂亮。', 'Tā hěn piàoliang.', 'Cô ấy đẹp.'],
        ['今天很冷。', 'Jīntiān hěn lěng.', 'Hôm nay trời lạnh.'],
      ],
    },
    {
      title: 'Câu hỏi với đại từ nghi vấn',
      pattern: '什么 / 谁 / 哪儿 / 几 / 多少 đặt đúng vị trí cần hỏi',
      note: 'Từ để hỏi đứng đúng chỗ của thông tin cần hỏi, giống tiếng Việt, không đảo lên đầu câu như tiếng Anh. Câu đã có từ để hỏi thì không thêm 吗.',
      ex: [
        ['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'Bạn tên là gì?'],
        ['你去哪儿？', 'Nǐ qù nǎr?', 'Bạn đi đâu?'],
      ],
    },
    {
      title: 'Số từ + lượng từ + danh từ',
      pattern: 'Số / 这 / 那 + lượng từ + danh từ',
      note: 'Giữa số (hoặc 这, 那) và danh từ bắt buộc có lượng từ. 个 là lượng từ phổ biến nhất. Số 2 đứng trước lượng từ dùng 两, không dùng 二.',
      ex: [
        ['三个人', 'sān ge rén', 'ba người'],
        ['这本书', 'zhè běn shū', 'quyển sách này'],
        ['两杯茶', 'liǎng bēi chá', 'hai cốc trà'],
      ],
    },
    {
      title: 'Vị trí trạng ngữ',
      pattern: 'Chủ ngữ + thời gian + 在 + nơi chốn + động từ',
      note: 'Thời gian và nơi chốn đều đứng trước động từ. Tiếng Việt nói "học ở trường", tiếng Trung nói "ở trường học" (在学校学习).',
      ex: [
        ['我在学校学习。', 'Wǒ zài xuéxiào xuéxí.', 'Tôi học ở trường.'],
        ['我明天去北京。', 'Wǒ míngtiān qù Běijīng.', 'Ngày mai tôi đi Bắc Kinh.'],
      ],
    },
    {
      title: 'Trợ từ 了 (hoàn thành)',
      pattern: 'Động từ + 了 + tân ngữ / câu + 了',
      note: 'Biểu thị hành động đã xảy ra hoặc tình huống đã thay đổi. Phủ định dùng 没 và bỏ 了.',
      ex: [
        ['我买了一本书。', 'Wǒ mǎi le yì běn shū.', 'Tôi đã mua một quyển sách.'],
        ['他昨天没去医院。', 'Tā zuótiān méi qù yīyuàn.', 'Hôm qua anh ấy không đi bệnh viện.'],
      ],
    },
    {
      title: 'Câu chữ 有: có, sở hữu',
      pattern: 'A + 有 + B；nơi chốn + 有 + người / vật',
      note: 'Nói ai có gì, hoặc ở đâu có gì. Phủ định của 有 luôn là 没有, không bao giờ nói 不有.',
      forms: { affirmative: '我有一个哥哥。', negative: '我没有哥哥。', question: '你有哥哥吗？' },
      ex: [
        ['桌子上有一本书。', 'Zhuōzi shang yǒu yì běn shū.', 'Trên bàn có một quyển sách.'],
      ],
    },
    {
      title: 'Trợ từ 的: sở hữu',
      pattern: 'Người / vật + 的 + danh từ',
      note: '的 nối người sở hữu với vật được sở hữu: 我的书. Với người thân hoặc nơi thân thuộc thường bỏ 的: 我妈妈, 我们学校.',
      ex: [
        ['这是我的手机。', 'Zhè shì wǒ de shǒujī.', 'Đây là điện thoại của tôi.'],
        ['他是我朋友。', 'Tā shì wǒ péngyou.', 'Anh ấy là bạn tôi.'],
      ],
    },
    {
      title: 'Câu hỏi tỉnh lược với 呢',
      pattern: 'Danh từ / đại từ + 呢？',
      note: 'Hỏi lại cùng một ý cho người khác ("còn bạn thì sao?"), hoặc hỏi một vật đang ở đâu.',
      ex: [
        ['我很好，你呢？', 'Wǒ hěn hǎo, nǐ ne?', 'Tôi khỏe, còn bạn?'],
        ['我的手机呢？', 'Wǒ de shǒujī ne?', 'Điện thoại của tôi đâu rồi?'],
      ],
    },
    {
      title: 'Phó từ 也 và 都',
      pattern: 'Chủ ngữ + 也 / 都 + động từ / tính từ',
      note: '也 là "cũng", 都 là "đều". Cả hai đứng sau chủ ngữ, trước động từ, không đứng đầu câu như tiếng Việt. Dùng cả hai thì 也 đứng trước: 也都.',
      ex: [
        ['我也是学生。', 'Wǒ yě shì xuésheng.', 'Tôi cũng là học sinh.'],
        ['我们都是学生。', 'Wǒmen dōu shì xuésheng.', 'Chúng tôi đều là học sinh.'],
      ],
    },
    {
      title: 'Liên từ 和',
      pattern: 'Danh từ / đại từ + 和 + danh từ / đại từ',
      note: '和 chỉ nối danh từ hoặc đại từ, không dùng để nối hai động từ hay hai vế câu như chữ "và" trong tiếng Việt.',
      ex: [
        ['我和他都是老师。', 'Wǒ hé tā dōu shì lǎoshī.', 'Tôi và anh ấy đều là giáo viên.'],
        ['我有一个哥哥和一个姐姐。', 'Wǒ yǒu yí ge gēge hé yí ge jiějie.', 'Tôi có một anh trai và một chị gái.'],
      ],
    },
    {
      title: 'Câu chữ 在: ở đâu',
      pattern: 'Người / vật + 在 + nơi chốn',
      note: '在 làm động từ chính nghĩa là "ở". Phủ định dùng 不在.',
      forms: { affirmative: '我在家。', negative: '他不在家。', question: '你在哪儿？' },
      ex: [
        ['猫在桌子下面。', 'Māo zài zhuōzi xiàmiàn.', 'Con mèo ở dưới gầm bàn.'],
      ],
    },
    {
      title: 'Động từ năng nguyện 会 và 想',
      pattern: 'Chủ ngữ + 会 / 想 + động từ',
      note: '会 là biết làm (kỹ năng học được); 想 là muốn. Phủ định: 不会, 不想.',
      forms: { affirmative: '我会说汉语。', negative: '我不会做饭。', question: '你想吃什么？' },
      ex: [
        ['我想喝茶。', 'Wǒ xiǎng hē chá.', 'Tôi muốn uống trà.'],
        ['你会开车吗？', 'Nǐ huì kāichē ma?', 'Bạn có biết lái xe không?'],
      ],
    },
    {
      title: 'Mức độ 太……了 và 不太',
      pattern: '太 + tính từ + 了；不太 + tính từ',
      note: '太……了 là "quá", dùng để khen hoặc chê. 不太 là "không… lắm", nói giảm cho nhẹ; sau 不太 không thêm 了.',
      ex: [
        ['太好了！', 'Tài hǎo le!', 'Tốt quá!'],
        ['这件衣服太贵了。', 'Zhè jiàn yīfu tài guì le.', 'Chiếc áo này đắt quá.'],
        ['今天不太冷。', 'Jīntiān bú tài lěng.', 'Hôm nay không lạnh lắm.'],
      ],
    },
    {
      title: 'Hỏi số lượng 几 và 多少',
      pattern: '几 + lượng từ + danh từ；多少 + (lượng từ) + danh từ',
      note: '几 hỏi số nhỏ (thường dưới 10) và bắt buộc có lượng từ. 多少 hỏi số bất kỳ, có thể bỏ lượng từ.',
      ex: [
        ['你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'Nhà bạn có mấy người?'],
        ['这个多少钱？', 'Zhège duōshao qián?', 'Cái này bao nhiêu tiền?'],
      ],
    },
    {
      title: 'Ngày tháng và giờ',
      pattern: 'năm + 月 + 号 + 星期；点 + 分',
      note: 'Thứ tự từ lớn đến nhỏ: năm, tháng, ngày, thứ; giờ rồi đến phút. Ngược với tiếng Việt.',
      ex: [
        ['今天几月几号？', 'Jīntiān jǐ yuè jǐ hào?', 'Hôm nay là ngày mấy tháng mấy?'],
        ['现在三点十分。', 'Xiànzài sān diǎn shí fēn.', 'Bây giờ là ba giờ mười phút.'],
        ['我明天上午九点去学校。', 'Wǒ míngtiān shàngwǔ jiǔ diǎn qù xuéxiào.', 'Chín giờ sáng mai tôi đến trường.'],
      ],
    },
    {
      title: 'Hỏi ý kiến với 怎么样',
      pattern: 'Đề nghị / sự vật + 怎么样？',
      note: 'Hỏi tình trạng ("thế nào") hoặc hỏi ý kiến về một đề nghị ("được không?").',
      ex: [
        ['我们去喝咖啡，怎么样？', 'Wǒmen qù hē kāfēi, zěnmeyàng?', 'Chúng ta đi uống cà phê nhé, thế nào?'],
        ['你身体怎么样？', 'Nǐ shēntǐ zěnmeyàng?', 'Sức khỏe của bạn thế nào?'],
      ],
    },
  ],
  2: [
    {
      title: 'So sánh với 比',
      pattern: 'A + 比 + B + tính từ (+ mức độ)',
      note: 'Không dùng 很, 非常 trong câu 比. Muốn nói mức chênh lệch thì thêm 一点儿, 多了, 得多 sau tính từ.',
      ex: [
        ['今天比昨天热。', 'Jīntiān bǐ zuótiān rè.', 'Hôm nay nóng hơn hôm qua.'],
        ['苹果比西瓜贵一点儿。', 'Píngguǒ bǐ xīguā guì yìdiǎnr.', 'Táo đắt hơn dưa hấu một chút.'],
      ],
    },
    {
      title: 'Trợ từ 过 (kinh nghiệm)',
      pattern: 'Động từ + 过',
      note: 'Diễn tả đã từng làm gì. Phủ định: 没 + động từ + 过 (vẫn giữ 过).',
      ex: [
        ['我去过中国。', 'Wǒ qùguo Zhōngguó.', 'Tôi đã từng đến Trung Quốc.'],
        ['我没吃过羊肉。', 'Wǒ méi chīguo yángròu.', 'Tôi chưa từng ăn thịt cừu.'],
      ],
    },
    {
      title: 'Hành động đang diễn ra',
      pattern: '(正)在 + động từ + (呢)',
      note: 'Diễn tả hành động đang tiến hành. Phủ định dùng 没(在), không dùng 不在.',
      ex: [
        ['我正在看电视呢。', 'Wǒ zhèngzài kàn diànshì ne.', 'Tôi đang xem tivi.'],
        ['妈妈在做饭。', 'Māma zài zuò fàn.', 'Mẹ đang nấu cơm.'],
      ],
    },
    {
      title: 'Bổ ngữ trình độ 得',
      pattern: 'Động từ + 得 + (很) + tính từ',
      note: 'Đánh giá hành động được làm như thế nào. Phủ định đặt 不 sau 得: 说得不好.',
      ex: [
        ['他说得很好。', 'Tā shuō de hěn hǎo.', 'Anh ấy nói rất hay.'],
        ['她跑得很快。', 'Tā pǎo de hěn kuài.', 'Cô ấy chạy rất nhanh.'],
      ],
    },
    {
      title: '因为……所以……',
      pattern: '因为 + nguyên nhân，所以 + kết quả',
      note: 'Bởi vì… cho nên… Có thể lược một trong hai từ nối.',
      ex: [
        ['因为下雨，所以我没去。', 'Yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', 'Vì trời mưa nên tôi không đi.'],
        ['因为很忙，他没吃饭。', 'Yīnwèi hěn máng, tā méi chī fàn.', 'Vì bận nên anh ấy chưa ăn cơm.'],
      ],
    },
    {
      title: 'Sắp xảy ra: 要……了',
      pattern: '(快 / 就)要 + động từ + 了',
      note: 'Diễn tả việc sắp xảy ra. Đã có từ chỉ thời gian cụ thể thì dùng 就要, không dùng 快要.',
      ex: [
        ['要下雨了。', 'Yào xià yǔ le.', 'Sắp mưa rồi.'],
        ['火车快要开了。', 'Huǒchē kuàiyào kāi le.', 'Tàu sắp chạy rồi.'],
      ],
    },
    {
      title: 'Trợ từ 吧: phỏng đoán, đề nghị',
      pattern: 'Câu + 吧',
      note: 'Cuối câu kể: phỏng đoán, cần người nghe xác nhận ("…phải không?"). Cuối câu đề nghị: làm giọng nhẹ nhàng ("…nhé", "…đi").',
      ex: [
        ['你是中国人吧？', 'Nǐ shì Zhōngguórén ba?', 'Bạn là người Trung Quốc phải không?'],
        ['我们走吧。', 'Wǒmen zǒu ba.', 'Chúng ta đi thôi.'],
      ],
    },
    {
      title: 'Đã rồi 已经……了 và chưa 还没',
      pattern: '已经 + động từ + 了；还没 + động từ',
      note: '已经……了 là "đã… rồi". Phủ định là 还没 + động từ, và không thêm 了 (nói 还没吃饭, không nói 还没吃饭了).',
      forms: { affirmative: '我已经吃饭了。', negative: '我还没吃饭。', question: '你吃饭了吗？' },
      ex: [
        ['他已经回家了。', 'Tā yǐjīng huí jiā le.', 'Anh ấy đã về nhà rồi.'],
      ],
    },
    {
      title: 'Trạng thái kéo dài với 着',
      pattern: 'Động từ + 着',
      note: 'Diễn tả trạng thái đang được duy trì (cửa đang mở, đang mặc áo…). Phủ định: 没 + động từ + 着.',
      forms: { affirmative: '门开着。', negative: '门没开着。', question: '门开着吗？' },
      ex: [
        ['他穿着一件红衣服。', 'Tā chuānzhe yí jiàn hóng yīfu.', 'Anh ấy đang mặc một chiếc áo đỏ.'],
      ],
    },
    {
      title: 'Sớm hay muộn: 就 và 才',
      pattern: 'Thời gian + 就 + động từ + 了；thời gian + 才 + động từ',
      note: '就 cho thấy người nói thấy sớm, nhanh, và thường đi với 了. 才 cho thấy người nói thấy muộn, chậm, và không đi với 了 ở cuối.',
      ex: [
        ['他八点就来了。', 'Tā bā diǎn jiù lái le.', 'Mới tám giờ anh ấy đã đến rồi.'],
        ['他十点才来。', 'Tā shí diǎn cái lái.', 'Mười giờ anh ấy mới đến.'],
      ],
    },
    {
      title: 'Số lần 次 và 遍',
      pattern: 'Động từ + (了 / 过) + số + 次 / 遍 + tân ngữ',
      note: '次 đếm số lần làm; 遍 nhấn mạnh làm trọn vẹn từ đầu đến cuối. Tân ngữ là đại từ thì đặt trước số lần: 我找过他两次.',
      ex: [
        ['我去过两次北京。', 'Wǒ qùguo liǎng cì Běijīng.', 'Tôi đã đến Bắc Kinh hai lần.'],
        ['这本书我看了两遍。', 'Zhè běn shū wǒ kàn le liǎng biàn.', 'Quyển sách này tôi đã đọc hai lượt.'],
      ],
    },
    {
      title: 'Ngăn cấm 别 / 不要',
      pattern: '别 / 不要 + động từ (+ 了)',
      note: 'Khuyên hoặc bảo ai đừng làm gì. Thêm 了 ở cuối khi muốn người kia dừng một việc đang làm.',
      ex: [
        ['别说话了。', 'Bié shuōhuà le.', 'Đừng nói chuyện nữa.'],
        ['不要迟到。', 'Búyào chídào.', 'Đừng đến muộn.'],
      ],
    },
    {
      title: 'Làm một chút: 动词 + 一下',
      pattern: 'Động từ + 一下 (+ tân ngữ)',
      note: 'Làm cho lời nói nhẹ nhàng, lịch sự hơn, hoặc chỉ hành động diễn ra trong thời gian ngắn.',
      ex: [
        ['请等一下。', 'Qǐng děng yíxià.', 'Xin đợi một chút.'],
        ['你看一下这个。', 'Nǐ kàn yíxià zhège.', 'Bạn xem cái này một chút.'],
      ],
    },
    {
      title: 'Từ… đến… 从……到……',
      pattern: '从 + A + 到 + B',
      note: 'Nêu điểm bắt đầu và kết thúc về thời gian hoặc nơi chốn. Cả cụm đứng trước động từ.',
      ex: [
        ['我从星期一到星期五都上班。', 'Wǒ cóng xīngqīyī dào xīngqīwǔ dōu shàngbān.', 'Từ thứ Hai đến thứ Sáu tôi đều đi làm.'],
        ['从这儿到机场要多长时间？', 'Cóng zhèr dào jīchǎng yào duō cháng shíjiān?', 'Từ đây đến sân bay mất bao lâu?'],
      ],
    },
    {
      title: 'Khoảng cách 离',
      pattern: 'A + 离 + B + 远 / 近',
      note: 'Nói khoảng cách giữa hai nơi. Dùng 离, không dùng 从.',
      forms: { affirmative: '我家离学校很近。', negative: '我家离学校不远。', question: '你家离这儿远吗？' },
      ex: [
        ['公司离地铁站只有五分钟。', 'Gōngsī lí dìtiězhàn zhǐyǒu wǔ fēnzhōng.', 'Công ty cách ga tàu điện ngầm chỉ năm phút.'],
      ],
    },
    {
      title: 'Muốn, cần: 要',
      pattern: 'Chủ ngữ + 要 + danh từ / động từ',
      note: '要 có nghĩa "muốn" hoặc "phải, cần". Phủ định khác nhau: "muốn" thì nói 不想; "phải" thì nói 不用.',
      forms: { affirmative: '我要去机场。', negative: '我不想去。', question: '你明天要上班吗？' },
      ex: [
        ['我要一杯咖啡。', 'Wǒ yào yì bēi kāfēi.', 'Tôi muốn một cốc cà phê.'],
        ['明天不用上班。', 'Míngtiān búyòng shàngbān.', 'Ngày mai không phải đi làm.'],
      ],
    },
    {
      title: 'Xin phép với 可以',
      pattern: 'Chủ ngữ + 可以 + động từ',
      note: 'Hỏi hoặc cho phép làm gì. Phủ định thường nói 不可以 hoặc 不能.',
      forms: { affirmative: '你可以走了。', negative: '这儿不可以拍照。', question: '我可以进来吗？' },
      ex: [
        ['我可以用一下你的电脑吗？', 'Wǒ kěyǐ yòng yíxià nǐ de diànnǎo ma?', 'Tôi dùng máy tính của bạn một chút được không?'],
      ],
    },
    {
      title: 'Phân biệt 有点儿 và 一点儿',
      pattern: '有点儿 + tính từ；tính từ + 一点儿',
      note: '有点儿 đứng trước tính từ, thường mang ý không vừa lòng. 一点儿 đứng sau tính từ, dùng khi so sánh hoặc đề nghị.',
      ex: [
        ['今天有点儿冷。', 'Jīntiān yǒudiǎnr lěng.', 'Hôm nay hơi lạnh.'],
        ['便宜一点儿吧。', 'Piányi yìdiǎnr ba.', 'Rẻ hơn một chút đi.'],
      ],
    },
  ],
  3: [
    // HSK 2.0 / Giáo trình chuẩn HSK 3. Mỗi điểm có câu khẳng định, phủ định và nghi vấn
    // khi cấu trúc đó cho phép biến đổi tự nhiên; nếu không, để null.
    {
      title: 'Bổ ngữ kết quả 完 / 好', pattern: 'S + V + 完 / 好 + O',
      note: '完 nhấn mạnh làm xong; 好 nhấn mạnh làm xong và ở trạng thái sẵn sàng. Phủ định dùng 没(有), không dùng 不.',
      forms: { affirmative: '我做完作业了。', negative: '我还没做完作业。', question: '你做完作业了吗？' },
      ex: [
        ['饭做好了。', 'Fàn zuòhǎo le.', 'Cơm nấu xong rồi.'],
        ['这本书我看完了。', 'Zhè běn shū wǒ kànwán le.', 'Quyển sách này tôi đọc xong rồi.'],
      ],
    },
    {
      title: 'Bổ ngữ kết quả 见 / 到 / 懂', pattern: 'S + V + 见 / 到 / 懂 + O',
      note: 'Bổ ngữ đứng sau động từ, nêu kết quả đạt được: nhìn thấy, tìm được, nghe hiểu.',
      forms: { affirmative: '我听懂了。', negative: '我没听懂。', question: '你听懂了吗？' },
      ex: [
        ['我找到钥匙了。', 'Wǒ zhǎodào yàoshi le.', 'Tôi tìm thấy chìa khóa rồi.'],
        ['你看见我的手机了吗？', 'Nǐ kànjiàn wǒ de shǒujī le ma?', 'Bạn có thấy điện thoại của tôi không?'],
      ],
    },
    {
      title: 'Bổ ngữ xu hướng đơn 来 / 去', pattern: 'V + 来 / 去',
      note: '来 chỉ hướng về phía người nói; 去 chỉ hướng ra xa người nói. Tân ngữ chỉ nơi chốn đặt trước 来/去: 回家去, 上楼来.',
      forms: { affirmative: '他回来了。', negative: '他还没回来。', question: '他回来了吗？' },
      ex: [
        ['你快上来吧。', 'Nǐ kuài shànglai ba.', 'Bạn lên đây nhanh đi.'],
        ['他回家去了。', 'Tā huí jiā qu le.', 'Anh ấy về nhà rồi.'],
      ],
    },
    {
      title: 'Bổ ngữ xu hướng kép', pattern: 'V + 上 / 下 / 进 / 出 / 回 / 过 + 来 / 去；V + 起来',
      note: 'Kết hợp hai thành tố chỉ hướng, như 走出来, 拿回来, 跑过去. Tân ngữ chỉ vật có thể đứng giữa: 拿出一本书来.',
      forms: { affirmative: '他跑出来了。', negative: '他没跑出来。', question: '他跑出来了吗？' },
      ex: [
        ['老师拿出一本书来。', 'Lǎoshī ná chū yì běn shū lai.', 'Thầy giáo lấy ra một quyển sách.'],
        ['孩子们跑进教室来了。', 'Háizimen pǎo jìn jiàoshì lai le.', 'Bọn trẻ chạy vào lớp học.'],
      ],
    },
    {
      title: 'Câu tồn tại với 着', pattern: 'Nơi chốn + V + 着 + người / vật',
      note: 'Miêu tả ở một nơi có người hoặc vật đang ở trạng thái nào đó; không nhấn mạnh quá trình hành động.',
      forms: { affirmative: '桌子上放着一本书。', negative: '桌子上没放着书。', question: '桌子上放着什么？' },
      ex: [
        ['门上写着他的名字。', 'Mén shang xiězhe tā de míngzi.', 'Trên cửa có ghi tên anh ấy.'],
        ['墙上挂着一张地图。', 'Qiáng shang guàzhe yì zhāng dìtú.', 'Trên tường treo một tấm bản đồ.'],
      ],
    },
    {
      title: 'V1 + 着 + V2: cách thức đi kèm', pattern: 'S + V1 + 着 + V2',
      note: 'V1 mô tả tư thế hoặc cách thức khi thực hiện hành động chính V2.',
      forms: { affirmative: '他躺着看书。', negative: '你别躺着看书。', question: '他是躺着看书吗？' },
      ex: [
        ['她笑着说："欢迎！"', 'Tā xiàozhe shuō: "Huānyíng!"', 'Cô ấy cười nói: "Chào mừng!"'],
        ['他拿着手机等车。', 'Tā názhe shǒujī děng chē.', 'Anh ấy cầm điện thoại chờ xe.'],
      ],
    },
    {
      title: 'Hai hành động đồng thời 一边……一边……', pattern: 'S + 一边 + V1，一边 + V2',
      note: 'Hai hành động diễn ra cùng lúc, do cùng một người thực hiện. Phủ định thường ở dạng khuyên: 别一边……一边…….',
      forms: { affirmative: '我一边听音乐，一边做作业。', negative: '别一边吃饭，一边看手机。', question: '你常常一边听音乐，一边做作业吗？' },
      ex: [
        ['他们一边吃饭一边聊天。', 'Tāmen yìbiān chī fàn yìbiān liáotiān.', 'Họ vừa ăn vừa trò chuyện.'],
      ],
    },
    {
      title: 'Hai đặc điểm 又……又……', pattern: 'S + 又 + tính từ 1 + 又 + tính từ 2',
      note: 'Nêu đồng thời hai đặc điểm cùng chiều (cùng tốt hoặc cùng xấu) của một người hay vật.',
      forms: { affirmative: '这个西瓜又大又甜。', negative: '这家饭馆的菜又贵又不好吃。', question: '这个西瓜又大又甜吗？' },
      ex: [
        ['她又聪明又热情。', 'Tā yòu cōngming yòu rèqíng.', 'Cô ấy vừa thông minh vừa nhiệt tình.'],
      ],
    },
    {
      title: 'Mức độ tăng dần 越来越', pattern: 'S + 越来越 + tính từ / động từ tâm lý',
      note: 'Mức độ tăng dần theo thời gian. Không thêm 很, 非常 sau 越来越. Muốn nói ngược lại thì dùng 越来越不.',
      forms: { affirmative: '天气越来越冷了。', negative: '他越来越不爱说话了。', question: '天气是不是越来越冷了？' },
      ex: [
        ['我越来越喜欢中文了。', 'Wǒ yuèláiyuè xǐhuan Zhōngwén le.', 'Tôi ngày càng thích tiếng Trung.'],
        ['路越来越宽了。', 'Lù yuèláiyuè kuān le.', 'Đường ngày càng rộng.'],
      ],
    },
    {
      title: 'Tương quan 越……越……', pattern: '越 + A，越 + B',
      note: 'A thay đổi đến đâu thì B thay đổi đến đó: càng A càng B. Hai vế có thể cùng một chủ ngữ hoặc khác chủ ngữ.',
      forms: { affirmative: '雨越下越大。', negative: '他越说我越不明白。', question: '是不是越学越难？' },
      ex: [
        ['你越练习，汉语说得越好。', 'Nǐ yuè liànxí, Hànyǔ shuō de yuè hǎo.', 'Bạn càng luyện tập thì nói tiếng Trung càng tốt.'],
      ],
    },
    {
      title: 'Hành động nối tiếp V1了就V2', pattern: 'V1 + 了 + (O)，就 + V2',
      note: 'Vừa làm xong V1 thì làm ngay V2.',
      forms: { affirmative: '我下了课就回家。', negative: null, question: '你下了课就回家吗？' },
      ex: [
        ['他吃了饭就去上班了。', 'Tā chī le fàn jiù qù shàngbān le.', 'Anh ấy ăn cơm xong là đi làm ngay.'],
      ],
    },
    {
      title: 'Trình tự 先……再 / 然后……', pattern: '先 + V1，再 / 然后 + V2',
      note: 'Nêu thứ tự các hành động. 再 hay dùng cho việc chưa làm; 然后 dùng được cả khi kể việc đã xảy ra.',
      forms: { affirmative: '我先洗手，再吃饭。', negative: '他没先洗手就吃饭了。', question: '我们先吃饭，再看电影，好吗？' },
      ex: [
        ['我们先坐地铁，然后走过去。', 'Wǒmen xiān zuò dìtiě, ránhòu zǒu guoqu.', 'Chúng tôi đi tàu điện ngầm trước, sau đó đi bộ qua.'],
      ],
    },
    {
      title: 'Câu chữ 把: xử lý và kết quả', pattern: 'S + 把 + O xác định + V + kết quả / 了',
      note: 'Đưa tân ngữ đã xác định lên trước động từ để nhấn mạnh việc xử lý và kết quả. Động từ không đứng một mình mà cần thành phần đi sau. 没 và động từ năng nguyện đặt trước 把.',
      forms: { affirmative: '我把作业做完了。', negative: '我没把作业做完。', question: '你把作业做完了吗？' },
      ex: [
        ['请把门关上。', 'Qǐng bǎ mén guānshang.', 'Làm ơn đóng cửa lại.'],
      ],
    },
    {
      title: 'Câu chữ 把: vị trí, đích đến', pattern: 'S + 把 + O + V + 在 / 到 / 给 + nơi chốn / người',
      note: 'Dùng khi hành động làm tân ngữ được đặt hoặc chuyển đến một vị trí, một người cụ thể. Với V + 在 / 到 + nơi chốn gần như bắt buộc dùng 把; với V + 给 + người thì có thể không dùng 把 (我发给你照片了).',
      forms: { affirmative: '他把书放在桌子上了。', negative: '他没把书放在桌子上。', question: '你把书放在哪儿了？' },
      ex: [
        ['请把车停在门口。', 'Qǐng bǎ chē tíng zài ménkǒu.', 'Vui lòng đỗ xe ở cửa.'],
        ['我把照片发给你了。', 'Wǒ bǎ zhàopiàn fā gěi nǐ le.', 'Tôi gửi ảnh cho bạn rồi.'],
      ],
    },
    {
      title: 'Câu bị động 被', pattern: 'S chịu tác động + 被 + (người gây ra) + V + thành phần khác',
      note: 'Chủ ngữ là đối tượng chịu tác động, thường mang sắc thái không mong muốn. Phủ định đặt 没(有) trước 被.',
      forms: { affirmative: '我的手机被弟弟拿走了。', negative: '我的手机没被弟弟拿走。', question: '手机被谁拿走了？' },
      ex: [
        ['蛋糕被大家吃完了。', 'Dàngāo bèi dàjiā chīwán le.', 'Bánh bị mọi người ăn hết rồi.'],
      ],
    },
    {
      title: 'Câu 是……的', pattern: 'S + 是 + thời gian / nơi chốn / cách thức + V + 的',
      note: 'Nhấn mạnh thời gian, nơi chốn, cách thức của một việc đã xảy ra mà người nghe đã biết. Không dùng để kể mọi việc trong quá khứ.',
      forms: { affirmative: '我是昨天到北京的。', negative: '我不是昨天到北京的。', question: '你是什么时候到北京的？' },
      ex: [
        ['你是怎么来的？', 'Nǐ shì zěnme lái de?', 'Bạn đến bằng gì?'],
        ['我是坐飞机来的。', 'Wǒ shì zuò fēijī lái de.', 'Tôi đi máy bay đến.'],
      ],
    },
    {
      title: 'So sánh với 比', pattern: 'A + 比 + B + tính từ (+ mức độ)',
      note: 'Không đặt 很 trước tính từ. Thêm 一点儿, 多了, 得多 hoặc con số để nêu mức chênh. Phủ định thường dùng A 没有 B + tính từ.',
      forms: { affirmative: '今天比昨天冷。', negative: '今天没有昨天冷。', question: '今天比昨天冷吗？' },
      ex: [
        ['姐姐比我大三岁。', 'Jiějie bǐ wǒ dà sān suì.', 'Chị gái hơn tôi ba tuổi.'],
      ],
    },
    {
      title: 'So sánh ngang bằng 跟……一样', pattern: 'A + 跟 + B + 一样 (+ tính từ)',
      note: 'Hai người hoặc vật giống nhau về một đặc điểm. Phủ định: A 跟 B 不一样.',
      forms: { affirmative: '这本书跟那本一样有意思。', negative: '这本书跟那本不一样。', question: '这本书跟那本一样有意思吗？' },
      ex: [
        ['他跟我一样高。', 'Tā gēn wǒ yíyàng gāo.', 'Anh ấy cao bằng tôi.'],
      ],
    },
    {
      title: 'Mức độ 更 / 最', pattern: '(A 比 B) + 更 + tính từ；最 + tính từ',
      note: '更 là "hơn nữa", dùng khi B vốn đã có đặc điểm đó. 最 là mức cao nhất trong phạm vi so sánh.',
      forms: { affirmative: '今天比昨天更暖和。', negative: '今天没有昨天暖和。', question: '你最喜欢哪个季节？' },
      ex: [
        ['这是我最喜欢的电影。', 'Zhè shì wǒ zuì xǐhuan de diànyǐng.', 'Đây là bộ phim tôi thích nhất.'],
      ],
    },
    {
      title: 'Bổ ngữ trạng thái 得', pattern: 'V + 得 + tính từ / cụm miêu tả',
      note: '得 đứng sau động từ để đánh giá cách thức hay mức độ. Có tân ngữ thì lặp lại động từ: 他说汉语说得很好. Phủ định đặt 不 sau 得.',
      forms: { affirmative: '他说得很清楚。', negative: '他说得不清楚。', question: '他说得清楚吗？' },
      ex: [
        ['她唱歌唱得很好听。', 'Tā chàng gē chàng de hěn hǎotīng.', 'Cô ấy hát rất hay.'],
      ],
    },
    {
      title: 'Bổ ngữ mức độ: tính từ + 得 + kết quả', pattern: 'Tính từ / động từ + 得 + kết quả',
      note: 'Nêu kết quả hoặc mức độ do trạng thái gây ra: mệt đến mức…, vui đến nỗi….',
      forms: { affirmative: '我累得想睡觉。', negative: '我累得不想吃饭。', question: '你累得走不动了吗？' },
      ex: [
        ['他高兴得跳了起来。', 'Tā gāoxìng de tiào le qilai.', 'Anh ấy vui đến mức nhảy cẫng lên.'],
      ],
    },
    {
      title: 'Bổ ngữ khả năng 得 / 不', pattern: 'V + 得 / 不 + bổ ngữ kết quả / xu hướng',
      note: '得 biểu thị có thể đạt kết quả; 不 biểu thị không thể đạt kết quả vì điều kiện hay khả năng không cho phép.',
      forms: { affirmative: '我听得懂。', negative: '我听不懂。', question: '你听得懂听不懂？' },
      ex: [
        ['这个箱子太大，放不进去。', 'Zhège xiāngzi tài dà, fàng bu jìnqu.', 'Cái thùng này to quá, không cho vào được.'],
      ],
    },
    {
      title: 'Sức chứa 得下 / 不下', pattern: 'V + 得 / 不 + 下',
      note: '下 ở đây nói về chỗ hoặc sức chứa có đủ hay không.',
      forms: { affirmative: '这个教室坐得下二十个人。', negative: '这个教室坐不下二十个人。', question: '这个教室坐得下二十个人吗？' },
      ex: [
        ['我吃不下了。', 'Wǒ chī bu xià le.', 'Tôi ăn không nổi nữa.'],
      ],
    },
    {
      title: 'Phủ định tuyệt đối 一……也 / 都 + 不 / 没', pattern: '一 + lượng từ + danh từ + 也 / 都 + 不 / 没 + V',
      note: 'Nhấn mạnh phủ định hoàn toàn: không… một chút nào, không… cái nào cả. Cấu trúc này chỉ dùng ở dạng phủ định.',
      forms: { affirmative: null, negative: '我一点儿也不累。', question: '你一口水也没喝吗？' },
      ex: [
        ['他一个苹果都没买。', 'Tā yí ge píngguǒ dōu méi mǎi.', 'Anh ấy không mua quả táo nào cả.'],
      ],
    },
    {
      title: 'Đại từ nghi vấn + 都 / 也', pattern: '什么 / 谁 / 哪儿 + 都 / 也 + V',
      note: 'Từ để hỏi đi với 都/也 mang nghĩa bao quát: ai cũng, đâu cũng, cái gì cũng. Đi với phủ định nghĩa là không ai, không gì.',
      forms: { affirmative: '谁都知道这件事。', negative: '谁也不知道这件事。', question: '你什么都想吃吗？' },
      ex: [
        ['我什么都想学。', 'Wǒ shénme dōu xiǎng xué.', 'Tôi muốn học mọi thứ.'],
      ],
    },
    {
      title: 'Điều kiện 如果……就……', pattern: '如果 + điều kiện，(S) + 就 + kết quả',
      note: 'Nêu điều kiện giả định và kết quả tương ứng. Có thể lược 如果 hoặc 就 khi ngữ cảnh rõ. 就 đứng sau chủ ngữ của vế sau.',
      forms: { affirmative: '如果下雨，我们就不去了。', negative: '如果不下雨，我们就去。', question: '如果下雨，你还去吗？' },
      ex: [
        ['如果你有问题，就问老师。', 'Rúguǒ nǐ yǒu wèntí, jiù wèn lǎoshī.', 'Nếu có câu hỏi thì hãy hỏi giáo viên.'],
      ],
    },
    {
      title: 'Điều kiện đủ 只要……就……', pattern: '只要 + điều kiện đủ，就 + kết quả',
      note: 'Chỉ cần điều kiện được đáp ứng thì kết quả sẽ xảy ra.',
      forms: { affirmative: '只要努力，就会进步。', negative: '只要不放弃，就有机会。', question: '只要努力，就一定能学会吗？' },
      ex: [
        ['只要有时间，我就去看你。', 'Zhǐyào yǒu shíjiān, wǒ jiù qù kàn nǐ.', 'Chỉ cần có thời gian là tôi sẽ đến thăm bạn.'],
      ],
    },
    {
      title: 'Điều kiện cần 只有……才……', pattern: '只有 + điều kiện cần，才 + kết quả',
      note: 'Chỉ khi có điều kiện này thì mới đạt được kết quả. Vế sau dùng 才, không dùng 就.',
      forms: { affirmative: '只有多练习，才能说得好。', negative: '只有每天复习，才不会忘。', question: '是不是只有多练习，才能说得好？' },
      ex: [
        ['只有买了票，才能上车。', 'Zhǐyǒu mǎi le piào, cái néng shàng chē.', 'Phải mua vé thì mới được lên xe.'],
      ],
    },
    {
      title: 'Ngoài ra, ngoại trừ 除了……以外', pattern: '除了 + A + 以外，(还 / 也 / 都) + B',
      note: 'Đi với 还/也 là bổ sung (ngoài A còn B); đi với 都 là loại trừ (trừ A ra thì tất cả đều B).',
      forms: { affirmative: '除了中文以外，我还学英语。', negative: '除了他以外，别人都没来。', question: '除了中文以外，你还学什么？' },
      ex: [
        ['除了周末以外，我每天都上班。', 'Chúle zhōumò yǐwài, wǒ měi tiān dōu shàngbān.', 'Trừ cuối tuần ra, ngày nào tôi cũng đi làm.'],
      ],
    },
    {
      title: 'Lựa chọn 或者 và 还是', pattern: 'Câu kể: A 或者 B；câu hỏi lựa chọn: A 还是 B',
      note: '或者 dùng trong câu kể; 还是 dùng trong câu hỏi lựa chọn.',
      forms: { affirmative: '茶或者咖啡都可以。', negative: '我不喝茶，也不喝咖啡。', question: '你喝茶还是喝咖啡？' },
      ex: [
        ['我们坐公共汽车或者地铁去。', 'Wǒmen zuò gōnggòng qìchē huòzhě dìtiě qù.', 'Chúng tôi đi bằng xe buýt hoặc tàu điện ngầm.'],
      ],
    },
    {
      title: 'Nguyên nhân và kết quả 因为……所以……', pattern: '因为 + nguyên nhân，所以 + kết quả',
      note: 'Nối nguyên nhân với kết quả; khi nói có thể chỉ dùng một trong hai từ nối.',
      forms: { affirmative: '因为下雨，所以我没去。', negative: '因为不舒服，所以他没有来。', question: '你是因为下雨才没去的吗？' },
      ex: [
        ['因为今天很忙，所以我没给你打电话。', 'Yīnwèi jīntiān hěn máng, suǒyǐ wǒ méi gěi nǐ dǎ diànhuà.', 'Vì hôm nay rất bận nên tôi chưa gọi cho bạn.'],
      ],
    },
    {
      title: 'Nhượng bộ 虽然……但是……', pattern: '虽然 + sự thật，但是 / 可是 + điều trái với dự đoán',
      note: 'Vế đầu nêu một sự thật, vế sau nêu điều ngược lại với điều người nghe chờ đợi.',
      forms: { affirmative: '虽然很累，但是他还在工作。', negative: '虽然不远，但是我不想走过去。', question: '虽然很累，你还想去吗？' },
      ex: [
        ['虽然外面下雪了，但是房间里很暖和。', 'Suīrán wàimiàn xià xuě le, dànshì fángjiān li hěn nuǎnhuo.', 'Tuy bên ngoài tuyết rơi nhưng trong phòng rất ấm.'],
      ],
    },
    {
      title: 'Mức độ cực điểm 极了', pattern: 'Tính từ + 极了',
      note: 'Đặt 极了 sau tính từ để nhấn mạnh mức độ rất cao. Không dùng thêm 很 trước tính từ.',
      forms: { affirmative: '今天热极了。', negative: null, question: '今天是不是热极了？' },
      ex: [
        ['这件衣服漂亮极了。', 'Zhè jiàn yīfu piàoliang jí le.', 'Chiếc áo này đẹp vô cùng.'],
      ],
    },
    {
      title: 'Lặp lại 又 và 再', pattern: '又 + hành động đã lặp lại；再 + hành động sẽ lặp lại',
      note: '又 nói việc đã lặp lại; 再 nói việc sẽ lặp lại trong tương lai hoặc trong lời yêu cầu.',
      forms: { affirmative: '他昨天来了，今天又来了。', negative: '他说以后不再来了。', question: '你明天还会再来吗？' },
      ex: [
        ['请再说一遍。', 'Qǐng zài shuō yí biàn.', 'Xin hãy nói lại một lần nữa.'],
      ],
    },
    {
      title: 'Bổ ngữ thời lượng', pattern: 'S + V + (了) + thời lượng + (的) + O；S + V + O + V + 了 + thời lượng',
      note: 'Thời lượng đứng sau động từ. Tân ngữ là danh từ thì đặt sau thời lượng hoặc lặp lại động từ (学中文学了三年). Tân ngữ là đại từ thì đứng trước thời lượng (等了我半个小时).',
      forms: { affirmative: '我学了三年中文。', negative: '我没等多长时间。', question: '你学了几年中文？' },
      ex: [
        ['他等了我半个小时。', 'Tā děng le wǒ bàn ge xiǎoshí.', 'Anh ấy đã đợi tôi nửa tiếng.'],
        ['我学中文学了三年。', 'Wǒ xué Zhōngwén xué le sān nián.', 'Tôi học tiếng Trung được ba năm.'],
      ],
    },
    {
      title: 'Lặp động từ: làm thử, làm một chút', pattern: 'V + V / V一V；động từ hai âm tiết: ABAB',
      note: 'Làm câu nhẹ nhàng, biểu thị làm thử hoặc làm trong thời gian ngắn. Không lặp động từ trong câu phủ định.',
      forms: { affirmative: '你看看这本书。', negative: '我没看这本书。', question: '你想不想休息休息？' },
      ex: [
        ['我想跟老师商量商量。', 'Wǒ xiǎng gēn lǎoshī shāngliang shāngliang.', 'Tôi muốn bàn bạc một chút với giáo viên.'],
      ],
    },
    {
      title: 'Sai khiến với 让 / 叫 / 请', pattern: 'S + 让 / 叫 / 请 + người + V',
      note: '让, 叫 là bảo hoặc khiến ai làm gì; 请 là mời, đề nghị lịch sự.',
      forms: { affirmative: '老师让我回答问题。', negative: '老师没让我回答问题。', question: '老师让你回答问题了吗？' },
      ex: [
        ['请你帮我开一下门。', 'Qǐng nǐ bāng wǒ kāi yíxià mén.', 'Phiền bạn mở cửa giúp tôi.'],
      ],
    },
    {
      title: 'Mục đích 为了', pattern: '为了 + mục đích，S + hành động',
      note: 'Đưa mục đích lên trước hành động.',
      forms: { affirmative: '为了考试，我每天复习。', negative: '为了考试，他周末没出去玩。', question: '你为什么每天复习？为了考试吗？' },
      ex: [
        ['为了身体健康，他每天锻炼。', 'Wèile shēntǐ jiànkāng, tā měi tiān duànliàn.', 'Vì sức khỏe, ngày nào anh ấy cũng tập thể dục.'],
      ],
    },
    {
      title: 'Giới từ 关于', pattern: '关于 + chủ đề，……',
      note: 'Nêu chủ đề đang bàn; thường đứng đầu câu hoặc trước 的 + danh từ (关于中国的书).',
      forms: { affirmative: '关于这件事，我有一个问题。', negative: '关于这件事，我没有别的问题。', question: '关于这件事，你还有问题吗？' },
      ex: [
        ['我买了一本关于中国历史的书。', 'Wǒ mǎi le yì běn guānyú Zhōngguó lìshǐ de shū.', 'Tôi mua một quyển sách về lịch sử Trung Quốc.'],
      ],
    },
    {
      title: 'Nhấn mạnh 连……都 / 也……', pattern: '连 + thành phần nhấn mạnh + 都 / 也 + vị ngữ',
      note: 'Nêu một trường hợp cực đoan để nhấn mạnh: đến cả… cũng…. Hàm ý các trường hợp khác càng như vậy.',
      forms: { affirmative: '他连这么难的字都会写。', negative: '他连自己的名字都不会写。', question: '你连这个字也不认识吗？' },
      ex: [
        ['我忙得连一杯水都没喝。', 'Wǒ máng de lián yì bēi shuǐ dōu méi hē.', 'Tôi bận đến mức một cốc nước cũng chưa uống.'],
      ],
    },
    {
      title: 'Câu hỏi chính phản A不A', pattern: 'V / tính từ + 不 + V / tính từ？',
      note: 'Ghép dạng khẳng định và phủ định để hỏi có hay không. Đã dùng A不A thì không thêm 吗.',
      forms: { affirmative: '你想去。', negative: '你不想去。', question: '你想不想去？' },
      ex: [
        ['这个办法好不好？', 'Zhège bànfǎ hǎo bu hǎo?', 'Cách này có tốt không?'],
      ],
    },
    {
      title: 'Phân biệt 的 / 得 / 地', pattern: 'Định ngữ + 的 + danh từ；V + 得 + bổ ngữ；trạng ngữ + 地 + V',
      note: '的 nối phần bổ nghĩa với danh từ; 得 dẫn bổ ngữ sau động từ; 地 nối trạng ngữ với động từ. Ba chữ cùng đọc là de.',
      forms: { affirmative: '这是我买的书。', negative: '他说得不清楚。', question: '你认真地听了吗？' },
      ex: [
        ['她高兴地笑了。', 'Tā gāoxìng de xiào le.', 'Cô ấy cười vui vẻ.'],
      ],
    },
    {
      title: 'Góc nhìn 对……来说', pattern: '对 + người + 来说，……',
      note: 'Đặt người đánh giá ở đầu câu: đối với ai đó thì….',
      forms: { affirmative: '对我来说，中文不难。', negative: '对我来说，中文一点儿也不难。', question: '对你来说，中文难吗？' },
      ex: [
        ['对孩子来说，睡眠很重要。', 'Duì háizi lái shuō, shuìmián hěn zhòngyào.', 'Đối với trẻ em, giấc ngủ rất quan trọng.'],
      ],
    },
    {
      title: 'Trạng từ 终于', pattern: 'S + 终于 + V / tính từ (+ 了)',
      note: 'Sau một thời gian chờ đợi hoặc cố gắng, sự việc cuối cùng đã xảy ra. Thường đi với 了 ở cuối.',
      forms: { affirmative: '我们终于到了。', negative: '我们终于不用排队了。', question: '你终于考完试了吗？' },
      ex: [
        ['他终于找到工作了。', 'Tā zhōngyú zhǎodào gōngzuò le.', 'Cuối cùng anh ấy cũng tìm được việc.'],
      ],
    },
    {
      title: 'Động từ năng nguyện 会 / 能 / 可以', pattern: 'S + 会 / 能 / 可以 + V',
      note: '会 là kỹ năng đã học được; 能 là khả năng hoặc điều kiện cho phép; 可以 là được phép. Hỏi xin phép thì dùng 可以.',
      forms: { affirmative: '我会开车。', negative: '我不会开车。', question: '我可以坐这儿吗？' },
      ex: [
        ['今天我不能去。', 'Jīntiān wǒ bù néng qù.', 'Hôm nay tôi không đi được.'],
      ],
    },
    {
      title: 'Trợ từ 了 biểu thị thay đổi', pattern: 'Câu miêu tả + 了',
      note: '了 cuối câu báo hiệu tình trạng mới hoặc sự thay đổi; khác với 了 đứng sau động từ (hoàn thành).',
      forms: { affirmative: '天冷了。', negative: '天还没冷。', question: '天冷了吗？' },
      ex: [
        ['我现在不忙了。', 'Wǒ xiànzài bù máng le.', 'Bây giờ tôi không bận nữa.'],
      ],
    },
    {
      title: 'Kinh nghiệm 过', pattern: 'S + V + 过 + O',
      note: 'Diễn tả trải nghiệm đã từng có; phủ định dùng 没(有) + V + 过.',
      forms: { affirmative: '我去过北京。', negative: '我没去过北京。', question: '你去过北京吗？' },
      ex: [
        ['你吃过北京烤鸭吗？', 'Nǐ chīguo Běijīng kǎoyā ma?', 'Bạn từng ăn vịt quay Bắc Kinh chưa?'],
      ],
    },
    {
      title: 'Đang diễn ra 在 / 正在……呢', pattern: 'S + (正)在 + V + (呢)',
      note: '在/正在 trước động từ nhấn mạnh hành động đang diễn ra; phủ định dùng 没(在).',
      forms: { affirmative: '我正在看书呢。', negative: '我没在看电视。', question: '你在做什么呢？' },
      ex: [
        ['妈妈在厨房做饭。', 'Māma zài chúfáng zuò fàn.', 'Mẹ đang nấu cơm trong bếp.'],
      ],
    },
    {
      title: 'Phỏng đoán 可能', pattern: 'S + 可能 + V / tính từ',
      note: '可能 nêu khả năng theo phỏng đoán; đứng trước động từ hoặc tính từ, cũng có thể đứng đầu câu.',
      forms: { affirmative: '他可能在家。', negative: '他可能不在家。', question: '他可能去哪儿了？' },
      ex: [
        ['明天可能会下雨。', 'Míngtiān kěnéng huì xià yǔ.', 'Ngày mai có thể sẽ mưa.'],
      ],
    },
  ],
  4: [
    {
      title: '不仅……而且……',
      pattern: '不仅 + A，而且 + B',
      note: 'Không những… mà còn…. B thường ở mức cao hơn A. Hai vế cùng chủ ngữ thì 不仅 đứng sau chủ ngữ.',
      ex: [
        ['她不仅漂亮，而且很聪明。', 'Tā bùjǐn piàoliang, érqiě hěn cōngming.', 'Cô ấy không những đẹp mà còn thông minh.'],
        ['这个方法不仅简单，而且有效。', 'Zhège fāngfǎ bùjǐn jiǎndān, érqiě yǒuxiào.', 'Cách này không chỉ đơn giản mà còn hiệu quả.'],
      ],
    },
    {
      title: '无论……都……',
      pattern: '无论 + từ để hỏi / A 还是 B，都 + kết quả',
      note: 'Bất kể điều kiện thế nào, kết quả cũng không đổi. Sau 无论 phải có từ để hỏi hoặc các lựa chọn.',
      ex: [
        ['无论多忙，他都坚持跑步。', 'Wúlùn duō máng, tā dōu jiānchí pǎobù.', 'Dù bận đến đâu anh ấy vẫn kiên trì chạy bộ.'],
        ['无论谁来，我都不见。', 'Wúlùn shéi lái, wǒ dōu bú jiàn.', 'Bất kể ai đến tôi cũng không gặp.'],
      ],
    },
    {
      title: '尽管……还是……',
      pattern: '尽管 + sự thật，(chủ ngữ) + 还是 / 仍然 + kết quả',
      note: 'Mặc dù… nhưng vẫn…. Vế đầu là sự thật đã có, không phải giả định.',
      ex: [
        ['尽管很累，他还是完成了工作。', 'Jǐnguǎn hěn lèi, tā háishi wánchéng le gōngzuò.', 'Dù rất mệt, anh ấy vẫn hoàn thành công việc.'],
        ['尽管失败了，我们还是很骄傲。', 'Jǐnguǎn shībài le, wǒmen háishi hěn jiāo’ào.', 'Dù thất bại, chúng tôi vẫn rất tự hào.'],
      ],
    },
    {
      title: '连……都 / 也……',
      pattern: '连 + đối tượng nhấn mạnh + 都 / 也 + động từ',
      note: 'Đến cả… cũng…. Nêu trường hợp cực đoan để nhấn mạnh.',
      ex: [
        ['他连一个汉字都不认识。', 'Tā lián yí ge Hànzì dōu bú rènshi.', 'Anh ấy đến một chữ Hán cũng không biết.'],
        ['这个问题连孩子也懂。', 'Zhège wèntí lián háizi yě dǒng.', 'Vấn đề này đến trẻ con cũng hiểu.'],
      ],
    },
    {
      title: '只要……就……',
      pattern: '只要 + điều kiện，就 + kết quả',
      note: 'Chỉ cần… thì…. Điều kiện là đủ để có kết quả.',
      ex: [
        ['只要你努力，就一定能成功。', 'Zhǐyào nǐ nǔlì, jiù yídìng néng chénggōng.', 'Chỉ cần bạn cố gắng thì nhất định sẽ thành công.'],
        ['只要有时间，我就去游泳。', 'Zhǐyào yǒu shíjiān, wǒ jiù qù yóuyǒng.', 'Cứ có thời gian là tôi đi bơi.'],
      ],
    },
    {
      title: '既然……就……',
      pattern: '既然 + sự thật đã biết，就 + đề nghị / kết luận',
      note: 'Đã… thì…. Dựa vào một sự thật đã rõ để đưa ra lời khuyên hoặc kết luận.',
      ex: [
        ['既然你不舒服，就早点儿休息吧。', 'Jìrán nǐ bù shūfu, jiù zǎo diǎnr xiūxi ba.', 'Bạn đã thấy không khỏe thì nghỉ sớm đi.'],
        ['既然决定了，就别放弃。', 'Jìrán juédìng le, jiù bié fàngqì.', 'Đã quyết định rồi thì đừng bỏ cuộc.'],
      ],
    },
    {
      title: 'Phó từ chuyển ý 却',
      pattern: 'Chủ ngữ + 却 + vị ngữ',
      note: '却 là "nhưng lại", nêu điều trái với mong đợi. 却 là phó từ nên đứng sau chủ ngữ, không đứng đầu câu như 但是.',
      ex: [
        ['我很想去，却没有时间。', 'Wǒ hěn xiǎng qù, què méiyǒu shíjiān.', 'Tôi rất muốn đi nhưng lại không có thời gian.'],
        ['他学了三年汉语，却还不会写汉字。', 'Tā xué le sān nián Hànyǔ, què hái bú huì xiě Hànzì.', 'Anh ấy học tiếng Trung ba năm rồi mà vẫn chưa biết viết chữ Hán.'],
      ],
    },
    {
      title: 'Nếu không thì 否则',
      pattern: 'Vế 1 (điều cần làm)，否则 + hậu quả',
      note: '否则 là "nếu không thì". Vế trước nêu việc cần làm, vế sau nêu hậu quả nếu không làm.',
      ex: [
        ['快点儿走，否则要迟到了。', 'Kuài diǎnr zǒu, fǒuzé yào chídào le.', 'Đi nhanh lên, không thì muộn mất.'],
        ['你得多穿点儿衣服，否则会感冒的。', 'Nǐ děi duō chuān diǎnr yīfu, fǒuzé huì gǎnmào de.', 'Bạn phải mặc thêm áo, không thì sẽ bị cảm đấy.'],
      ],
    },
    {
      title: 'Hỏi dồn 到底',
      pattern: '到底 + câu hỏi có từ để hỏi / A不A',
      note: '到底 là "rốt cuộc", dùng khi muốn biết câu trả lời dứt khoát. Không dùng 到底 trong câu hỏi có 吗.',
      ex: [
        ['你到底去不去？', 'Nǐ dàodǐ qù bu qù?', 'Rốt cuộc bạn có đi hay không?'],
        ['这到底是怎么回事？', 'Zhè dàodǐ shì zěnme huí shì?', 'Rốt cuộc chuyện này là thế nào?'],
      ],
    },
    {
      title: '由于……因此……',
      pattern: '由于 + nguyên nhân，因此 / 所以 + kết quả',
      note: '由于 là "do, vì", mang tính văn viết hơn 因为. 由于 đi được với 因此, còn 因为 thường không đi với 因此.',
      ex: [
        ['由于天气原因，航班推迟了。', 'Yóuyú tiānqì yuányīn, hángbān tuīchí le.', 'Do thời tiết, chuyến bay bị hoãn.'],
        ['由于准备得很充分，因此他通过了考试。', 'Yóuyú zhǔnbèi de hěn chōngfèn, yīncǐ tā tōngguò le kǎoshì.', 'Do chuẩn bị rất kỹ nên anh ấy đã thi đỗ.'],
      ],
    },
    {
      title: '不是……而是……',
      pattern: '不是 + A，而是 + B',
      note: 'Không phải A mà là B: phủ nhận A để khẳng định B.',
      ex: [
        ['他不是不想来，而是没有时间。', 'Tā bú shì bù xiǎng lái, ér shì méiyǒu shíjiān.', 'Không phải anh ấy không muốn đến, mà là không có thời gian.'],
        ['问题不是钱，而是时间。', 'Wèntí bú shì qián, ér shì shíjiān.', 'Vấn đề không phải là tiền mà là thời gian.'],
      ],
    },
    {
      title: 'Phân biệt 以为 và 认为',
      pattern: 'Chủ ngữ + 以为 / 认为 + mệnh đề',
      note: '以为 là "cứ tưởng", thường cho thấy suy nghĩ đó sai. 认为 là "cho rằng", nêu quan điểm một cách nghiêm túc.',
      ex: [
        ['我以为你已经走了。', 'Wǒ yǐwéi nǐ yǐjīng zǒu le.', 'Tôi cứ tưởng bạn đi rồi.'],
        ['我认为这个办法很好。', 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', 'Tôi cho rằng cách này rất tốt.'],
      ],
    },
    {
      title: 'Bị động khẩu ngữ 叫 / 让',
      pattern: 'Chủ ngữ + 叫 / 让 + người gây ra + động từ + thành phần khác',
      note: 'Giống 被 nhưng dùng trong khẩu ngữ. Khác với 被, sau 叫/让 bắt buộc phải có người gây ra hành động.',
      ex: [
        ['我的自行车叫人骑走了。', 'Wǒ de zìxíngchē jiào rén qízǒu le.', 'Xe đạp của tôi bị người ta lấy đi mất rồi.'],
        ['杯子让弟弟打破了。', 'Bēizi ràng dìdi dǎpò le.', 'Cái cốc bị em trai làm vỡ rồi.'],
      ],
    },
    {
      title: 'Nhấn mạnh phủ định 并不 / 并没有',
      pattern: '并 + 不 / 没(有) + vị ngữ',
      note: 'Phủ định điều người khác nghĩ hoặc tưởng là đúng: "hoàn toàn không, thật ra không".',
      ex: [
        ['这个问题并不难。', 'Zhège wèntí bìng bù nán.', 'Vấn đề này thật ra không khó.'],
        ['我并没有说过这句话。', 'Wǒ bìng méiyǒu shuōguo zhè jù huà.', 'Tôi hoàn toàn chưa từng nói câu này.'],
      ],
    },
    {
      title: 'Cùng với 随着',
      pattern: '随着 + sự thay đổi，chủ ngữ + kết quả thay đổi theo',
      note: 'Một sự việc thay đổi kéo theo sự việc khác thay đổi. 随着 thường đứng đầu câu.',
      ex: [
        ['随着经济的发展，人们的生活越来越好了。', 'Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó yuèláiyuè hǎo le.', 'Cùng với sự phát triển kinh tế, đời sống người dân ngày càng tốt hơn.'],
        ['随着天气变冷，感冒的人多了起来。', 'Suízhe tiānqì biàn lěng, gǎnmào de rén duō le qilai.', 'Trời trở lạnh, người bị cảm cũng nhiều lên.'],
      ],
    },
    {
      title: '既……又……',
      pattern: '既 + A + 又 + B',
      note: 'Vừa A vừa B, nêu hai đặc điểm cùng tồn tại. Trang trọng hơn 又……又…….',
      ex: [
        ['他既是我的老师，又是我的朋友。', 'Tā jì shì wǒ de lǎoshī, yòu shì wǒ de péngyou.', 'Ông ấy vừa là thầy giáo vừa là bạn của tôi.'],
        ['这件衣服既便宜又好看。', 'Zhè jiàn yīfu jì piányi yòu hǎokàn.', 'Chiếc áo này vừa rẻ vừa đẹp.'],
      ],
    },
    {
      title: 'Đành phải 只好',
      pattern: 'Tình huống bất đắc dĩ，chủ ngữ + 只好 + động từ',
      note: 'Không còn cách nào khác nên đành làm như vậy.',
      ex: [
        ['没有出租车了，我们只好走回去。', 'Méiyǒu chūzūchē le, wǒmen zhǐhǎo zǒu huiqu.', 'Hết taxi rồi, chúng tôi đành đi bộ về.'],
        ['商店关门了，他只好明天再来。', 'Shāngdiàn guānmén le, tā zhǐhǎo míngtiān zài lái.', 'Cửa hàng đóng cửa rồi, anh ấy đành mai quay lại.'],
      ],
    },
    {
      title: 'Bổ ngữ xu hướng nghĩa mở rộng 起来 / 下去 / 出来',
      pattern: 'Động từ / tính từ + 起来 / 下去 / 出来',
      note: '起来: bắt đầu và tiếp diễn (热起来). 下去: tiếp tục làm (说下去). 出来: nhận ra (听出来, 看出来).',
      ex: [
        ['天气热起来了。', 'Tiānqì rè qilai le.', 'Trời bắt đầu nóng lên rồi.'],
        ['请你说下去。', 'Qǐng nǐ shuō xiaqu.', 'Mời bạn nói tiếp.'],
        ['我听出来了，是你！', 'Wǒ tīng chulai le, shì nǐ!', 'Tôi nghe ra rồi, là bạn!'],
      ],
    },
    {
      title: 'Đang… thì… V着V着',
      pattern: 'Động từ + 着 + động từ + 着 + 就……',
      note: 'Đang làm một việc thì bất ngờ chuyển sang trạng thái khác.',
      ex: [
        ['他说着说着就哭了。', 'Tā shuōzhe shuōzhe jiù kū le.', 'Anh ấy đang nói thì bật khóc.'],
        ['孩子看着看着就睡着了。', 'Háizi kànzhe kànzhe jiù shuìzháo le.', 'Đứa trẻ đang xem thì ngủ thiếp đi.'],
      ],
    },
    {
      title: 'Thậm chí 甚至',
      pattern: '……，甚至 + trường hợp mức cao hơn',
      note: 'Đưa ra một trường hợp nổi bật hơn để nhấn mạnh mức độ.',
      ex: [
        ['他忙得甚至没时间吃饭。', 'Tā máng de shènzhì méi shíjiān chī fàn.', 'Anh ấy bận đến mức thậm chí không có thời gian ăn cơm.'],
        ['这首歌不仅大人喜欢，甚至孩子也会唱。', 'Zhè shǒu gē bùjǐn dàrén xǐhuan, shènzhì háizi yě huì chàng.', 'Bài hát này không chỉ người lớn thích, thậm chí trẻ con cũng biết hát.'],
      ],
    },
  ],
  5: [
    {
      title: '与其……不如……',
      pattern: '与其 + A，不如 + B',
      note: 'Làm A chẳng bằng làm B. Người nói chọn B.',
      ex: [
        ['与其在家等，不如出去找。', 'Yǔqí zài jiā děng, bùrú chūqu zhǎo.', 'Ở nhà chờ chẳng bằng ra ngoài tìm.'],
        ['与其抱怨，不如想办法。', 'Yǔqí bàoyuàn, bùrú xiǎng bànfǎ.', 'Than phiền chẳng bằng nghĩ cách.'],
      ],
    },
    {
      title: '即使……也……',
      pattern: '即使 + giả định，也 + kết quả không đổi',
      note: 'Cho dù… cũng…. Vế đầu là giả định, khác với 虽然 (sự thật).',
      ex: [
        ['即使下雨，比赛也不会取消。', 'Jíshǐ xià yǔ, bǐsài yě bú huì qǔxiāo.', 'Cho dù mưa, trận đấu cũng không bị hủy.'],
        ['即使很难，我也要试试。', 'Jíshǐ hěn nán, wǒ yě yào shìshi.', 'Dù khó, tôi cũng muốn thử.'],
      ],
    },
    {
      title: '宁可……也不……',
      pattern: '宁可 + A，也不 + B',
      note: 'Thà A chứ không B. Nhấn mạnh sự lựa chọn dứt khoát.',
      ex: [
        ['我宁可走路，也不坐他的车。', 'Wǒ nìngkě zǒulù, yě bú zuò tā de chē.', 'Tôi thà đi bộ chứ không đi xe của anh ta.'],
        ['他宁可少赚钱，也不加班。', 'Tā nìngkě shǎo zhuàn qián, yě bù jiābān.', 'Anh ấy thà kiếm ít tiền chứ không làm thêm giờ.'],
      ],
    },
    {
      title: 'Câu phản vấn 难道……吗',
      pattern: '难道 + câu + 吗？',
      note: 'Hỏi để khẳng định ý ngược lại: lẽ nào…?',
      ex: [
        ['难道你不知道吗？', 'Nándào nǐ bù zhīdào ma?', 'Lẽ nào bạn không biết sao?'],
        ['难道这是我的错吗？', 'Nándào zhè shì wǒ de cuò ma?', 'Chẳng lẽ đây là lỗi của tôi?'],
      ],
    },
    {
      title: '以……为……',
      pattern: '以 + A + 为 + B',
      note: 'Lấy A làm B. Dùng nhiều trong văn viết.',
      ex: [
        ['我们以学生为中心。', 'Wǒmen yǐ xuésheng wéi zhōngxīn.', 'Chúng tôi lấy học sinh làm trung tâm.'],
        ['他以帮助别人为乐。', 'Tā yǐ bāngzhù biérén wéi lè.', 'Anh ấy lấy việc giúp người khác làm niềm vui.'],
      ],
    },
    {
      title: '何况',
      pattern: 'Mệnh đề 1，何况 + mệnh đề 2',
      note: 'Huống hồ, huống chi. Vế sau là trường hợp càng hiển nhiên hơn.',
      ex: [
        ['大人都搬不动，何况孩子呢？', 'Dàrén dōu bān bu dòng, hékuàng háizi ne?', 'Người lớn còn không khiêng nổi, huống hồ trẻ con?'],
        ['这么简单的题他都不会，何况难题呢？', 'Zhème jiǎndān de tí tā dōu bú huì, hékuàng nántí ne?', 'Câu dễ thế này anh ấy còn không làm được, huống chi câu khó.'],
      ],
    },
    {
      title: '哪怕……也……',
      pattern: '哪怕 + giả định (thường là cực đoan)，也 + kết quả',
      note: 'Cho dù… cũng…, mang tính khẩu ngữ và nhấn mạnh hơn 即使.',
      ex: [
        ['哪怕再忙，我也要去看你。', 'Nǎpà zài máng, wǒ yě yào qù kàn nǐ.', 'Dù bận đến mấy, tôi cũng sẽ đến thăm bạn.'],
        ['哪怕只有一点儿希望，我们也不会放弃。', 'Nǎpà zhǐyǒu yìdiǎnr xīwàng, wǒmen yě bú huì fàngqì.', 'Dù chỉ còn một chút hy vọng, chúng tôi cũng không bỏ cuộc.'],
      ],
    },
    {
      title: '不但不 / 没……反而……',
      pattern: '不但 + 不 / 没 + A，反而 + B',
      note: 'Không những không A mà ngược lại còn B. Kết quả trái hẳn với điều mong đợi.',
      ex: [
        ['雨不但没停，反而越下越大了。', 'Yǔ búdàn méi tíng, fǎn’ér yuè xià yuè dà le.', 'Mưa không những không tạnh mà còn càng lúc càng to.'],
        ['吃了药，他的病不但没好，反而更重了。', 'Chī le yào, tā de bìng búdàn méi hǎo, fǎn’ér gèng zhòng le.', 'Uống thuốc rồi mà bệnh anh ấy không đỡ, ngược lại còn nặng hơn.'],
      ],
    },
    {
      title: '一旦……就……',
      pattern: '一旦 + điều kiện，就 + kết quả',
      note: 'Một khi điều gì đó xảy ra thì kéo theo kết quả, thường là kết quả quan trọng hoặc khó thay đổi.',
      ex: [
        ['一旦决定了，就不要后悔。', 'Yídàn juédìng le, jiù búyào hòuhuǐ.', 'Một khi đã quyết định thì đừng hối hận.'],
        ['一旦失去健康，就什么都没有了。', 'Yídàn shīqù jiànkāng, jiù shénme dōu méiyǒu le.', 'Một khi mất sức khỏe thì chẳng còn gì cả.'],
      ],
    },
    {
      title: 'Dù sao thì 毕竟',
      pattern: 'Chủ ngữ + 毕竟 + sự thật',
      note: 'Nhấn mạnh một sự thật không thể bỏ qua, dùng để giải thích hoặc thuyết phục.',
      ex: [
        ['他毕竟还是个孩子，你别生气了。', 'Tā bìjìng hái shì ge háizi, nǐ bié shēngqì le.', 'Dù sao nó vẫn còn là trẻ con, bạn đừng giận nữa.'],
        ['毕竟是第一次，做得不好也很正常。', 'Bìjìng shì dì-yī cì, zuò de bù hǎo yě hěn zhèngcháng.', 'Dù sao cũng là lần đầu, làm chưa tốt cũng là bình thường.'],
      ],
    },
    {
      title: 'Phản vấn 何必',
      pattern: '何必 + động từ / tính từ + 呢？',
      note: 'Hỏi để nói rằng không cần thiết: "cần gì phải…?".',
      ex: [
        ['你何必这么着急呢？', 'Nǐ hébì zhème zháojí ne?', 'Bạn cần gì phải vội vàng thế?'],
        ['坐地铁就行了，何必打车呢？', 'Zuò dìtiě jiù xíng le, hébì dǎchē ne?', 'Đi tàu điện là được rồi, cần gì phải gọi taxi?'],
      ],
    },
    {
      title: 'Dù… đến mấy 再……也……',
      pattern: '再 + tính từ / động từ，也 + kết quả',
      note: 'Dù mức độ cao đến đâu, kết quả vẫn không đổi.',
      ex: [
        ['再忙也要吃饭。', 'Zài máng yě yào chī fàn.', 'Bận đến mấy cũng phải ăn cơm.'],
        ['这个问题再难，我也要解决。', 'Zhège wèntí zài nán, wǒ yě yào jiějué.', 'Vấn đề này khó đến mấy tôi cũng phải giải quyết.'],
      ],
    },
    {
      title: 'Để tiện 以便',
      pattern: 'Hành động，以便 + mục đích',
      note: 'Làm việc ở vế trước để việc ở vế sau được dễ dàng. Dùng nhiều trong văn viết.',
      ex: [
        ['请留下您的电话，以便我们联系您。', 'Qǐng liúxià nín de diànhuà, yǐbiàn wǒmen liánxì nín.', 'Xin để lại số điện thoại để chúng tôi tiện liên lạc với ngài.'],
      ],
    },
    {
      title: 'Lỡ như 万一',
      pattern: '万一 + tình huống xấu ít khả năng xảy ra',
      note: 'Giả định một tình huống không mong muốn, khả năng thấp.',
      ex: [
        ['带上伞吧，万一下雨呢？', 'Dàishang sǎn ba, wànyī xià yǔ ne?', 'Mang ô theo đi, lỡ trời mưa thì sao?'],
        ['万一迟到了，怎么办？', 'Wànyī chídào le, zěnme bàn?', 'Lỡ đến muộn thì làm thế nào?'],
      ],
    },
    {
      title: 'Phân biệt 果然 và 竟然',
      pattern: 'Chủ ngữ + 果然 / 竟然 + vị ngữ',
      note: '果然: quả nhiên, đúng như đã đoán. 竟然: không ngờ, trái với dự đoán.',
      ex: [
        ['天气预报说今天有雨，果然下雨了。', 'Tiānqì yùbào shuō jīntiān yǒu yǔ, guǒrán xià yǔ le.', 'Dự báo nói hôm nay có mưa, quả nhiên trời mưa thật.'],
        ['这么简单的题，他竟然做错了。', 'Zhème jiǎndān de tí, tā jìngrán zuòcuò le.', 'Câu dễ như vậy mà anh ấy lại làm sai.'],
      ],
    },
    {
      title: 'Quả thực 简直',
      pattern: '简直 + vị ngữ (thường là cách nói phóng đại)',
      note: 'Nhấn mạnh mức độ gần như tuyệt đối, hay đi với 太……了 hoặc 像…….',
      ex: [
        ['这里的风景简直太美了！', 'Zhèlǐ de fēngjǐng jiǎnzhí tài měi le!', 'Phong cảnh ở đây quả thực quá đẹp!'],
        ['他简直不敢相信自己的眼睛。', 'Tā jiǎnzhí bù gǎn xiāngxìn zìjǐ de yǎnjing.', 'Anh ấy quả thực không dám tin vào mắt mình.'],
      ],
    },
  ],
  6: [
    {
      title: '之所以……是因为……',
      pattern: 'Chủ ngữ + 之所以 + kết quả，是因为 + nguyên nhân',
      note: 'Sở dĩ… là vì…. Nêu kết quả trước, nhấn mạnh nguyên nhân ở sau.',
      ex: [
        ['他之所以成功，是因为他一直坚持。', 'Tā zhīsuǒyǐ chénggōng, shì yīnwèi tā yìzhí jiānchí.', 'Sở dĩ anh ấy thành công là vì luôn kiên trì.'],
        ['我之所以选择这里，是因为环境好。', 'Wǒ zhīsuǒyǐ xuǎnzé zhèlǐ, shì yīnwèi huánjìng hǎo.', 'Sở dĩ tôi chọn nơi này là vì môi trường tốt.'],
      ],
    },
    {
      title: '非……不可',
      pattern: '非 + động từ / người + 不可',
      note: 'Nhất định phải, không thể không.',
      ex: [
        ['这件事非你去不可。', 'Zhè jiàn shì fēi nǐ qù bùkě.', 'Việc này nhất định phải là bạn đi.'],
        ['这部电影我非看不可。', 'Zhè bù diànyǐng wǒ fēi kàn bùkě.', 'Bộ phim này tôi nhất định phải xem.'],
      ],
    },
    {
      title: '不至于',
      pattern: '不至于 + mức độ / kết quả',
      note: 'Chưa đến mức, không đến nỗi.',
      ex: [
        ['他不至于连这个都不知道吧。', 'Tā bú zhìyú lián zhège dōu bù zhīdào ba.', 'Anh ấy chắc không đến nỗi cái này cũng không biết.'],
        ['问题不至于这么严重。', 'Wèntí bú zhìyú zhème yánzhòng.', 'Vấn đề chưa đến mức nghiêm trọng như vậy.'],
      ],
    },
    {
      title: '固然……但……',
      pattern: 'A 固然 + đánh giá，但 / 可是 + B',
      note: 'Thừa nhận A đúng, nhưng nhấn mạnh B quan trọng hơn.',
      ex: [
        ['钱固然重要，但健康更重要。', 'Qián gùrán zhòngyào, dàn jiànkāng gèng zhòngyào.', 'Tiền tất nhiên quan trọng, nhưng sức khỏe còn quan trọng hơn.'],
        ['这个方法固然好，但成本太高。', 'Zhège fāngfǎ gùrán hǎo, dàn chéngběn tài gāo.', 'Cách này tuy tốt nhưng chi phí quá cao.'],
      ],
    },
    {
      title: '以免',
      pattern: 'Hành động，以免 + kết quả xấu',
      note: 'Để tránh, kẻo. Đứng ở đầu vế sau.',
      ex: [
        ['出门带伞，以免淋雨。', 'Chūmén dài sǎn, yǐmiǎn lín yǔ.', 'Ra ngoài mang ô để khỏi bị ướt mưa.'],
        ['请提前出发，以免迟到。', 'Qǐng tíqián chūfā, yǐmiǎn chídào.', 'Hãy xuất phát sớm để khỏi đến muộn.'],
      ],
    },
    {
      title: 'Thành ngữ bốn chữ (成语)',
      pattern: 'Thành ngữ làm vị ngữ, định ngữ hoặc trạng ngữ',
      note: 'Thành ngữ xuất hiện dày ở HSK 6. Học kèm câu chuyện gốc để nhớ lâu.',
      ex: [
        ['他做事一丝不苟。', 'Tā zuò shì yìsī-bùgǒu.', 'Anh ấy làm việc tỉ mỉ, không chút qua loa.'],
        ['最后这句话有点儿画蛇添足。', 'Zuìhòu zhè jù huà yǒudiǎnr huàshé-tiānzú.', 'Câu cuối này hơi thừa, như vẽ rắn thêm chân.'],
      ],
    },
    {
      title: '与其说……不如说……',
      pattern: '与其说 + A，不如说 + B',
      note: 'Nói là A thì không bằng nói là B: B diễn tả đúng bản chất hơn.',
      ex: [
        ['与其说他是我的老师，不如说他是我的朋友。', 'Yǔqí shuō tā shì wǒ de lǎoshī, bùrú shuō tā shì wǒ de péngyou.', 'Nói ông ấy là thầy tôi thì không bằng nói ông ấy là bạn tôi.'],
      ],
    },
    {
      title: 'Xét thấy 鉴于',
      pattern: '鉴于 + tình hình，……',
      note: 'Dựa vào tình hình đã nêu để đưa ra quyết định. Dùng trong văn bản trang trọng.',
      ex: [
        ['鉴于天气原因，比赛推迟举行。', 'Jiànyú tiānqì yuányīn, bǐsài tuīchí jǔxíng.', 'Xét tình hình thời tiết, trận đấu được hoãn lại.'],
      ],
    },
    {
      title: 'Không kìm được 不禁',
      pattern: 'Chủ ngữ + 不禁 + động từ',
      note: 'Tự nhiên làm điều gì đó mà không kìm được, thường là cảm xúc.',
      ex: [
        ['听到这个消息，她不禁哭了起来。', 'Tīngdào zhège xiāoxi, tā bùjīn kū le qilai.', 'Nghe tin này, cô ấy không kìm được mà bật khóc.'],
      ],
    },
    {
      title: 'Chưa chắc 未必',
      pattern: 'Chủ ngữ + 未必 + vị ngữ',
      note: 'Chưa chắc đã…, phủ định một cách nhẹ nhàng.',
      ex: [
        ['贵的东西未必就好。', 'Guì de dōngxi wèibì jiù hǎo.', 'Đồ đắt chưa chắc đã tốt.'],
        ['他说的未必是真的。', 'Tā shuō de wèibì shì zhēn de.', 'Điều anh ta nói chưa chắc đã là thật.'],
      ],
    },
    {
      title: 'Xét về 就……而言',
      pattern: '就 + phương diện + 而言，……',
      note: 'Giới hạn phạm vi nhận xét: "xét về… mà nói".',
      ex: [
        ['就质量而言，这个产品很不错。', 'Jiù zhìliàng ér yán, zhège chǎnpǐn hěn búcuò.', 'Xét về chất lượng, sản phẩm này rất tốt.'],
      ],
    },
    {
      title: 'Phản vấn 何尝',
      pattern: 'Chủ ngữ + 何尝 + 不 + vị ngữ + (呢)？',
      note: 'Dùng câu hỏi để khẳng định: "đâu phải là không…", tức là rất muốn hoặc có làm.',
      ex: [
        ['我何尝不想去呢？', 'Wǒ hécháng bù xiǎng qù ne?', 'Tôi đâu phải không muốn đi?'],
      ],
    },
    {
      title: 'Không tiếc 不惜',
      pattern: '不惜 + cái giá phải trả',
      note: 'Sẵn sàng trả bất cứ giá nào để đạt mục đích.',
      ex: [
        ['为了救孩子，他不惜冒生命危险。', 'Wèile jiù háizi, tā bùxī mào shēngmìng wēixiǎn.', 'Để cứu đứa trẻ, anh ấy không ngại nguy hiểm tính mạng.'],
      ],
    },
    {
      title: 'Đến nỗi 以至于',
      pattern: 'Nguyên nhân，以至于 + kết quả (thường ngoài ý muốn)',
      note: 'Vì mức độ ở vế trước quá cao nên dẫn đến kết quả ở vế sau.',
      ex: [
        ['他太投入了，以至于忘了时间。', 'Tā tài tóurù le, yǐzhìyú wàng le shíjiān.', 'Anh ấy quá say mê đến nỗi quên cả thời gian.'],
      ],
    },
    {
      title: 'Hơi một tí là 动不动就',
      pattern: 'Chủ ngữ + 动不动就 + động từ',
      note: 'Rất dễ, rất hay làm điều gì (thường là điều không tốt). Mang sắc thái phê phán.',
      ex: [
        ['他动不动就发脾气。', 'Tā dòngbudòng jiù fā píqi.', 'Anh ấy hơi một tí là nổi nóng.'],
      ],
    },
  ],
}
