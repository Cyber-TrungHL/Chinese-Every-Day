// Giáo trình Hán ngữ Boya · Sơ cấp tập 1 (bản thứ ba, bản tiếng Việt)
// Mục lục đủ 30 bài theo sách. Bài nào đã soạn nội dung thì có trong LESSONS (src/data/boya/index.js).

export const BOOK = {
  zh: '博雅汉语 · 初级起步篇 I',
  vi: 'Giáo trình Hán ngữ Boya · Sơ cấp tập 1',
  edition: 'Bản thứ ba',
}

// [số bài, chữ Hán, nghĩa tiếng Việt, điểm ngữ pháp (语言点, nguyên văn mục lục sách), trang]
const TOC = [
  [1, '你好', 'Xin chào', ['“是”字句', '用“吗”的疑问句'], 35],
  [2, '你是哪国人', 'Bạn là người nước nào?', ['们', '也', '呢（1）'], 40],
  [3, '那是你的书吗', 'Kia là sách của bạn phải không?', ['这 / 那', '特殊疑问句', '定语（1）'], 47],
  [4, '图书馆在哪儿', 'Thư viện ở đâu?', ['在 / 是', '哪儿', '方位名词（1）'], 53],
  [5, '我是北京大学的留学生', 'Tôi là du học sinh của Đại học Bắc Kinh', ['单元语言点小结'], 60],
  [6, '现在几点', 'Bây giờ là mấy giờ?', ['钟点表达法', '数字表达法'], 66],
  [7, '明天你有课吗', 'Ngày mai bạn có tiết học không?', ['“有”字句', '吧（1）', '方位名词（2）', '序数表达法', '时间名词做状语'], 72],
  [8, '你的电话号码是多少', 'Số điện thoại của bạn là bao nhiêu?', ['吧（2）', '呢（2）', '号码表达法', '“几”和“多少”（1）'], 80],
  [9, '多少钱一瓶', 'Bao nhiêu tiền một chai?', ['“几”和“多少”（2）', '“二”和“两”', '量词', '钱数表达法'], 87],
  [10, '你家有几口人', 'Nhà bạn có mấy người?', ['单元语言点小结'], 95],
  [11, '北京的冬天比较冷', 'Mùa đông ở Bắc Kinh tương đối lạnh', ['怎么样', '不 A 不 B', '形容词谓语'], 102],
  [12, '你在干什么', 'Bạn đang làm gì?', ['S + 在 + VP（呢）', '每……都……', '星期的表达法', '从……到……'], 109],
  [13, '我去图书馆还书', 'Tôi đi thư viện trả sách', ['连动句', '先……，然后……', '“咱们”和“我们”', '“A 不 A”和“V 不 V”'], 116],
  [14, '我喜欢浅颜色的', 'Tôi thích cái màu nhạt', ['挺 + adj.', '定语（2）', '“的”字词组', '有（一）点儿'], 123],
  [15, '明天是我朋友的生日', 'Ngày mai là sinh nhật của bạn tôi', ['单元语言点小结'], 130],
  [16, '周末你干什么', 'Cuối tuần bạn làm gì?', ['太……了', '动词重叠', '地点状语'], 137],
  [17, '做客 (一)', 'Làm khách (1)', ['（是）A 还是 B', '就是', '会（1）'], 143],
  [18, '做客 (二)', 'Làm khách (2)', ['列举', '得（děi）', '反问句（1）', '如果……（的话），就……'], 150],
  [19, '现在习惯了', 'Bây giờ đã quen rồi', ['了（1）：V（+ NP）+ 了', '“就”和“才”', '还', '年龄表达法'], 157],
  [20, '看病人', 'Thăm bệnh nhân', ['单元语言点小结'], 165],
  [21, '我喝了半斤白酒', 'Tôi đã uống 1/4 cân rượu trắng', ['又', '了（2）：V + 了 + 数量词 + NP', '好像'], 172],
  [22, '他感冒了', 'Anh ấy bị cảm rồi', ['能', '了（3）：不 + VP + 了', '最好', '日期表达法'], 178],
  [23, '你学了多长时间汉语', 'Bạn học tiếng Trung bao lâu rồi?', ['了（4）：V + 了 + 时间词（+ NP）', '了（5）：adj. + 了', '“就”的小结'], 184],
  [24, '你吃了早饭来找我', 'Bạn ăn sáng xong thì đến tìm tôi', ['祈使句', '反问句（2）', '了（6）：V₁ + 了 + NP + V₂（+ NP）', '时间状语、地点状语的语序'], 191],
  [25, '你该多锻炼锻炼了', 'Bạn nên luyện tập nhiều hơn', ['助动词小结', '了（7）：该 + VP + 了', '了（8）：别 + VP + 了', '了（9）：没 + NP + 了', '单元语言点小结'], 198],
  [26, '快考试了', 'Sắp thi rồi', ['快 / 要 / 快要……了', '只好', '可能', '再'], 206],
  [27, '爸爸妈妈让我回家', 'Bố mẹ bảo tôi về nhà', ['极了', '想 / 要', '动量词'], 213],
  [28, '考得怎么样', 'Thi cử như thế nào?', ['还 / 再……就……了', '带“得”的状态补语'], 219],
  [29, '我们已经买好票了', 'Chúng tôi đã mua được vé rồi', ['结果补语（1）', '会（2）'], 226],
  [30, '我要参加联欢会', 'Tôi muốn tham gia buổi liên hoan', ['单元语言点小结'], 233],
]

export const TOC_LESSONS = TOC.map(([n, zh, vi, points, page]) => ({ n, zh, vi, points, page }))

// 6 đơn nguyên (单元), mỗi đơn nguyên 5 bài
export const UNITS = [1, 2, 3, 4, 5, 6].map((u) => ({
  n: u,
  zh: `第${'一二三四五六'[u - 1]}单元`,
  lessons: TOC_LESSONS.slice((u - 1) * 5, u * 5),
}))

// Giọng đọc cho từng nhân vật (giọng neural zh-CN của Microsoft Edge, tạo sẵn thành file mp3)
export const VOICES = {
  default: 'zh-CN-XiaoxiaoNeural',
  大卫: 'zh-CN-YunxiNeural',
  李军: 'zh-CN-YunjianNeural',
  刘老师: 'zh-CN-YunyangNeural',
  王老师: 'zh-CN-XiaoxiaoNeural',
  玛丽: 'zh-CN-XiaoyiNeural',
  中村: 'zh-CN-XiaoxiaoNeural',
  张红: 'zh-CN-XiaoxiaoNeural',
  售货员: 'zh-CN-XiaoxiaoNeural',
  同学: 'zh-CN-YunjianNeural',
  学生: 'zh-CN-YunxiaNeural',
  学生A: 'zh-CN-XiaoxiaoNeural',
  学生B: 'zh-CN-YunjianNeural',
  A: 'zh-CN-YunxiNeural',
  B: 'zh-CN-XiaoyiNeural',
}

export const voiceOf = (who) => VOICES[who] || VOICES.default
