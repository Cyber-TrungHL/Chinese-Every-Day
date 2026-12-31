// Lộ trình 10 chặng cho người đứng quầy: việc nào gặp ngay ca đầu thì học trước.
// go: các mục cần học, mỗi mục là [tab, id nhóm (hoặc bài nghe), nhãn]
export const ROADMAP = [
  {
    id: 'chao', hz: '迎', title: 'Chào khách và xin nói lại',
    goal: 'Khách vào là chào được. Nghe không kịp thì biết xin khách nói chậm hoặc dịch bằng điện thoại.',
    go: [['talk', 'chao', 'Câu chào & tiễn'], ['word', 'khach-hoi', 'Từ khách hay hỏi']],
  },
  {
    id: 'gia', hz: '价', title: 'Đọc giá tiền won',
    goal: 'Nhìn số trên máy tính tiền là đọc được ngay, nghe giá là biết bao nhiêu.',
    go: [['price', null, 'Đọc giá tiền'], ['ear', 'price', 'Nghe giá']],
  },
  {
    id: 'tinh-tien', hz: '付', title: 'Tính tiền',
    goal: 'Hỏi được thẻ hay tiền mặt, xử lý Alipay, WeChat Pay, thối tiền và hóa đơn.',
    go: [['word', 'tra-tien', 'Từ về trả tiền'], ['talk', 'tinh-tien', 'Câu tính tiền']],
  },
  {
    id: 'tui', hz: '热', title: 'Túi, hâm nóng, ăn tại chỗ',
    goal: 'Hỏi được ba câu gần như khách nào cũng cần: túi, hâm nóng, đũa thìa.',
    go: [['talk', 'tui-ham-nong', 'Câu về túi & hâm nóng'], ['shelf', 'dich-vu', 'Đồ trong cửa hàng']],
  },
  {
    id: 'an-uong', hz: '吃', title: 'Đồ ăn và đồ uống',
    goal: 'Nghe tên món là biết kệ nào: cơm nắm, mì ly, sữa chuối, nước suối.',
    go: [['shelf', 'com', 'Cơm & đồ nóng'], ['shelf', 'mi', 'Mì & đồ khô'], ['shelf', 'do-uong', 'Đồ uống'], ['ear', 'photo', 'Nhìn ảnh, chọn tên'], ['ear', 'item', 'Nghe tên món']],
  },
  {
    id: 'tim-hang', hz: '找', title: 'Chỉ chỗ và khuyến mãi',
    goal: 'Chỉ được hàng ở đâu, báo hết hàng, giải thích 1+1 và 2+1, đếm đúng số lượng.',
    go: [['talk', 'tim-hang', 'Câu tìm hàng'], ['talk', 'khuyen-mai', 'Câu khuyến mãi'], ['word', 'dem-hang', 'Từ đếm hàng']],
  },
  {
    id: 'giay-to', hz: '证', title: 'Rượu, thuốc lá và kiểm tra tuổi',
    goal: 'Hỏi giấy tờ lịch sự và từ chối đúng luật khi khách không có.',
    go: [['shelf', 'ruou-thuoc-la', 'Rượu bia & thuốc lá'], ['talk', 'ruou-thuoc-la', 'Câu kiểm tra tuổi']],
  },
  {
    id: 'ke-khac', hz: '货', title: 'Các kệ còn lại',
    goal: 'Biết tên bánh kẹo, trái cây, đồ dùng và mấy loại thuốc được bán ở cửa hàng.',
    go: [['shelf', 'banh-keo', 'Bánh kẹo & kem'], ['shelf', 'trai-cay', 'Trái cây'], ['shelf', 'ca-nhan', 'Đồ cá nhân'], ['shelf', 'gia-dung', 'Đồ điện & gia dụng'], ['shelf', 'thuoc', 'Thuốc']],
  },
  {
    id: 'su-co', hz: '换', title: 'Nạp thẻ, đổi trả, sự cố',
    goal: 'Nạp thẻ giao thông, xử lý trả hàng, nhắc khách xếp hàng mà vẫn lịch sự.',
    go: [['word', 'viec-o-quay', 'Từ về việc ở quầy'], ['talk', 'dich-vu', 'Câu nạp thẻ & dịch vụ'], ['talk', 'doi-tra', 'Câu đổi trả & sự cố']],
  },
  {
    id: 'thuc-chien', hz: '说', title: 'Đứng quầy thử',
    goal: 'Nói trọn vai nhân viên trong 5 hội thoại và nghe khách đúng từ 8/10 câu.',
    go: [['dialog', null, 'Tập nói vai nhân viên'], ['ear', 'guest', 'Nghe khách nói']],
  },
]
