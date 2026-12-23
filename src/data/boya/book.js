// Giáo trình Hán ngữ Boya · Sơ cấp tập 1 (bản thứ ba, bản tiếng Việt)
// Mục lục đủ 30 bài theo sách. Bài nào đã soạn nội dung thì có trong LESSONS (src/data/boya/index.js).

export const BOOK = {
  zh: '博雅汉语 · 初级起步篇 I',
  vi: 'Giáo trình Hán ngữ Boya · Sơ cấp tập 1',
  edition: 'Bản thứ ba',
}

// [số bài, chữ Hán, nghĩa tiếng Việt, điểm ngữ pháp, trang]
const TOC = [
  [1, '你好', 'Xin chào', ['“是”字句', 'Câu hỏi với “吗”'], 35],
  [2, '你是哪国人', 'Bạn là người nước nào?', ['们', '也', '呢 (1)'], 40],
  [3, '那是你的书吗', 'Kia là sách của bạn phải không?', ['这 / 那', 'Câu nghi vấn đặc biệt', 'Định ngữ (1)'], 47],
  [4, '图书馆在哪儿', 'Thư viện ở đâu?', ['在 / 是', '哪儿', 'Danh từ phương vị (1)'], 53],
  [5, '我是北京大学的留学生', 'Tôi là du học sinh của Đại học Bắc Kinh', ['Tổng kết ngữ pháp đơn nguyên 1'], 60],
  [6, '现在几点', 'Bây giờ là mấy giờ?', ['Cách nói giờ', 'Cách nói số'], 66],
  [7, '明天你有课吗', 'Ngày mai bạn có tiết học không?', ['Câu chữ “有”', '吧 (1)', 'Danh từ phương vị (2)', 'Số thứ tự', 'Danh từ thời gian làm trạng ngữ'], 72],
  [8, '你的电话号码是多少', 'Số điện thoại của bạn là bao nhiêu?', ['吧 (2)', '呢 (2)', 'Cách đọc số hiệu', '“几” và “多少” (1)'], 80],
  [9, '多少钱一瓶', 'Bao nhiêu tiền một chai?', ['“几” và “多少” (2)', '“二” và “两”', 'Lượng từ', 'Cách nói tiền'], 87],
  [10, '你家有几口人', 'Nhà bạn có mấy người?', ['Tổng kết ngữ pháp đơn nguyên 2'], 95],
  [11, '北京的冬天比较冷', 'Mùa đông ở Bắc Kinh tương đối lạnh', ['怎么样', '不 A 不 B', 'Vị ngữ tính từ'], 102],
  [12, '你在干什么', 'Bạn đang làm gì?', ['S + 在 + VP (呢)', '每……都……', 'Cách nói thứ trong tuần', '从……到……'], 109],
  [13, '我去图书馆还书', 'Tôi đi thư viện trả sách', ['Câu liên động', '先……，然后……', '“咱们” và “我们”', '“A 不 A” và “V 不 V”'], 116],
  [14, '我喜欢浅颜色的', 'Tôi thích cái màu nhạt', ['挺 + adj.', 'Định ngữ (2)', 'Cụm chữ “的”', '有 (一) 点儿'], 123],
  [15, '明天是我朋友的生日', 'Ngày mai là sinh nhật của bạn tôi', ['Tổng kết ngữ pháp đơn nguyên 3'], 130],
  [16, '周末你干什么', 'Cuối tuần bạn làm gì?', ['太……了', 'Lặp lại động từ', 'Trạng ngữ địa điểm'], 137],
  [17, '做客 (一)', 'Làm khách (1)', ['(是) A 还是 B', '就是', '会 (1)'], 143],
  [18, '做客 (二)', 'Làm khách (2)', ['Liệt kê', '得 (děi)', 'Câu phản vấn (1)', '如果……(的话)，就……'], 150],
  [19, '现在习惯了', 'Bây giờ đã quen rồi', ['了 (1): V (+ NP) + 了', '“就” và “才”', '还', 'Cách nói tuổi'], 157],
  [20, '看病人', 'Thăm bệnh nhân', ['Tổng kết ngữ pháp đơn nguyên 4'], 165],
  [21, '我喝了半斤白酒', 'Tôi đã uống 1/4 cân rượu trắng', ['又', '了 (2): V + 了 + số lượng từ + NP', '好像'], 172],
  [22, '他感冒了', 'Anh ấy bị cảm rồi', ['能', '了 (3): 不 + VP + 了', '最好', 'Cách nói ngày tháng'], 178],
  [23, '你学了多长时间汉语', 'Bạn học tiếng Trung bao lâu rồi?', ['了 (4): V + 了 + từ thời gian (+ NP)', '了 (5): adj. + 了', 'Tổng kết “就”'], 184],
  [24, '你吃了早饭来找我', 'Bạn ăn sáng xong thì đến tìm tôi', ['Câu cầu khiến', 'Câu phản vấn (2)', '了 (6): V₁ + 了 + NP + V₂', 'Trật tự trạng ngữ thời gian, địa điểm'], 191],
  [25, '你该多锻炼锻炼了', 'Bạn nên luyện tập nhiều hơn', ['Tổng kết trợ động từ', '了 (7): 该 + VP + 了', '了 (8): 别 + VP + 了', '了 (9): 没 + NP + 了', 'Tổng kết ngữ pháp đơn nguyên 5'], 198],
  [26, '快考试了', 'Sắp thi rồi', ['快 / 要 / 快要……了', '只好', '可能', '再'], 206],
  [27, '爸爸妈妈让我回家', 'Bố mẹ bảo tôi về nhà', ['极了', '想 / 要', 'Động lượng từ'], 213],
  [28, '考得怎么样', 'Thi cử như thế nào?', ['还 / 再……就……了', 'Bổ ngữ trạng thái với “得”'], 219],
  [29, '我们已经买好票了', 'Chúng tôi đã mua được vé rồi', ['Bổ ngữ kết quả (1)', '会 (2)'], 226],
  [30, '我要参加联欢会', 'Tôi muốn tham gia buổi liên hoan', ['Tổng kết ngữ pháp đơn nguyên 6'], 233],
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
  学生: 'zh-CN-YunxiaNeural',
  学生A: 'zh-CN-XiaoxiaoNeural',
  学生B: 'zh-CN-YunjianNeural',
  A: 'zh-CN-YunxiNeural',
  B: 'zh-CN-XiaoyiNeural',
}

export const voiceOf = (who) => VOICES[who] || VOICES.default
