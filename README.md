# Hán Ngữ Mỗi Ngày

Web học tiếng Trung miễn phí cho người Việt, từ pinyin đến HSK 6.

**Dùng thử:** https://cyber-trunghl.github.io/Chinese-Every-Day/

## Tính năng

- **Giáo trình Boya Sơ cấp 1:** mục lục 30 bài; đã soạn phần Ngữ âm và lần lượt từng bài (dữ liệu trong src/data/boya/); bài nào xong thì mở được ngay trong mục lục. Mỗi bài theo đúng cấu trúc sách: bài khóa (nghe theo vai, nhập vai), từ mới, ngữ pháp và bài tập 课堂练习 giữ nguyên số mục, số trang của sách, làm trực tuyến. Phần soạn thêm ngoài sách (src/data/boya/ext/) ghi rõ “ngoài sách”: ví dụ thêm cho từng điểm ngữ pháp, câu ví dụ cho từ mới, và “Bài tập mở rộng” chia nhóm (luyện ngữ pháp, từ vựng, dịch câu, giao tiếp, đọc hiểu, ôn tập đơn nguyên), chỉ dùng chữ và ngữ pháp đã học đến bài đó.
- **Pinyin và thanh điệu:** thanh mẫu, vận mẫu, 4 thanh điệu, luyện nghe.
- **Chữ Hán:** nét cơ bản, bộ thủ, luyện viết từng nét.
- **Từ vựng HSK 1–6:** 4991 từ, có pinyin, nghĩa tiếng Việt và âm Hán Việt.
- **Ngữ pháp** trọng tâm kèm ví dụ.
- **Tiếng Trung ở cửa hàng tiện lợi** (cho người làm thêm ở Hàn Quốc): lộ trình 10 chặng, màn hình dùng ngay tại quầy (nói nhanh, đưa chữ to cho khách, tính tiền thối, nghe khách nói, khách chỉ ảnh), hơn 200 món trên kệ kèm ảnh và tên tiếng Hàn, từ vựng bán hàng, câu nói với khách, đọc giá tiền won, hội thoại tập nói vai nhân viên và luyện nghe. Dữ liệu trong src/data/store/.
- **Flashcard** ôn từ theo chu kỳ nhắc lại.
- **Kiểm tra** trắc nghiệm 10 câu.
- **Dịch** Việt – Trung và phân tích câu.
- Giao diện sáng, tối hoặc theo hệ thống. Tiến độ học lưu ngay trên trình duyệt.

## Chạy trên máy

Cần cài [Node.js](https://nodejs.org) (bản 20 trở lên).
Mở http://localhost:5173 để xem web.

## Nguồn dữ liệu

- Danh sách từ HSK: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (giấy phép MIT).
- Dữ liệu nét chữ: [Hanzi Writer](https://hanziwriter.org) (giấy phép Arphic Public License).
- Nghĩa tiếng Việt và âm Hán Việt được biên soạn thêm.
- Âm thanh Giáo trình Boya: âm tiết và từ vựng là bản ghi giọng người thật của [Audio-CMN](https://github.com/hugolpz/audio-cmn) (CC BY-SA 4.0: Chen Wang, Yue Tan, Nicolas Vion, Hugo Lopez); hội thoại và câu dùng giọng đọc neural của Microsoft Edge (edge-tts). Tạo lại bằng `node scripts/build-boya-audio.mjs` (cần `pip install edge-tts`). Âm thanh phần cửa hàng tiện lợi cũng dùng edge-tts: `node scripts/build-store-audio.mjs`.

