# Hán Hành · ứng dụng học HSK cá nhân

Ứng dụng được chia thành các trang riêng để dễ dùng và sửa nội dung:

- `index.html` — tổng quan và liên kết tới từng công cụ.
- `vocabulary.html` — tra từ, lọc, xem popup chi tiết.
- `grammar.html` — duyệt bài ngữ pháp.
- `study.html` — flashcard.
- `quiz.html` — tạo lượt trắc nghiệm cá nhân.
- `progress.html` — thống kê từ đã thuộc, danh sách ôn và lịch sử quiz.
- `assets/app.css`, `assets/js/` — giao diện và JavaScript dùng chung/theo trang.

## Quản lý dữ liệu

Dữ liệu đang được ứng dụng sử dụng chia theo từng cấp, mỗi JSON có thể mở và chỉnh sửa riêng:

```text
data/
├── vocabulary/
│   ├── hsk1.json
│   ├── hsk2.json
│   ├── hsk3.json
│   ├── hsk4.json
│   ├── hsk5.json
│   └── hsk6.json
└── grammar/
    ├── hsk1.json
    ├── hsk2.json
    ├── hsk3.json
    ├── hsk4.json
    ├── hsk5.json
    └── hsk6.json
```

Mỗi từ vựng có `level` tương ứng với tệp HSK của nó; ứng dụng tải sáu tệp và ghép dữ liệu khi cần. Có thể tải riêng từng tệp ở trang Tổng quan hoặc trang Từ vựng/Ngữ pháp. `archive/` giữ bản HTML và JSON một tệp cũ để dự phòng; đây không phải dữ liệu mà các trang mới sử dụng.

## Mở ứng dụng

Do các trang tải dữ liệu JSON riêng qua `fetch`, cần mở qua máy chủ HTTP thay vì nhấp đúp mở file HTML. Trong thư mục dự án, chạy:

```bash
python -m http.server 8000
```

Sau đó mở `http://localhost:8000/`. Trên Arena, bản xem trước dùng máy chủ đã chạy sẵn.

## Nội dung và lưu dữ liệu

- Có 5.400 từ HSK 1–6 (300 / 200 / 500 / 1.000 / 1.600 / 1.800) và 173 mục ngữ pháp.
- Tiến trình và ghi chú cá nhân lưu trong `localStorage` của trình duyệt hiện tại; ứng dụng không tạo tài khoản hay đồng bộ đám mây.
- Hán-Việt được ghép theo âm từng chữ nên đôi khi khác âm đọc của từ trong ngữ cảnh. Gợi ý cấu tạo là dữ liệu từ điển, không phải kết luận tự nguyên.
- Các ví dụ Tatoeba có liên kết câu gốc/bản dịch và ghi tên người đóng góp khi có. Dòng tiếng Anh là bản dịch cộng đồng, không phải bản dịch tiếng Việt. Một số câu phồn thể được chuyển sang giản thể để hiển thị; nguyên văn được lưu kèm.
- Nghĩa tiếng Việt là tài liệu tham khảo học tập và có thể cần hiệu đính.

## Ghi công dữ liệu

- [OpenCidian data](https://github.com/OpenCidian/opencidian-data), dữ liệu từ và ký tự Trung–Việt (CC BY-SA 4.0; xem kho dữ liệu để biết nguồn thành phần và điều khoản tương ứng).
- [Tatoeba](https://tatoeba.org/), câu ví dụ tiếng Trung và các bản dịch liên kết (CC BY 2.0 FR). Mỗi ví dụ hiển thị liên kết và tên người đóng góp khi có.
- Danh mục cấp HSK dựa trên đề cương HSK 3.0; bộ ngữ pháp hiện là tuyển chọn tóm tắt.
