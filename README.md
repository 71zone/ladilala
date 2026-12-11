# Ladilala

[Tiếng Việt](README.md) | [English](README.en.md)

[![Tải cho Windows](https://img.shields.io/badge/T%E1%BA%A3i_cho_Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/71zone/ladilala/releases/latest/download/ladilala-setup.exe)

Ladilala là ứng dụng Windows làm hai việc.

- **Hồ sơ trình duyệt.** Mỗi hồ sơ là một trình duyệt riêng, có proxy riêng, danh tính riêng và đăng nhập riêng. Các hồ sơ không lẫn vào nhau.
- **Macro web.** Ghi một thao tác một lần trên trình duyệt. Ladilala lặp lại thao tác đó cho từng dòng dữ liệu của bạn. Dữ liệu có thể là file Excel, CSV, JSON, hoặc lấy từ một địa chỉ web (API, kiểu REST, dành cho người có dịch vụ cung cấp dữ liệu qua mạng). Dùng để điền biểu mẫu.

Ứng dụng mặc định bằng tiếng Việt. Có sẵn tiếng Anh.

## Hình ảnh

<img src="docs/img/screens/vi-profiles.png" alt="Danh sách hồ sơ" width="800">

Danh sách hồ sơ trình duyệt.

<img src="docs/img/screens/vi-macro.png" alt="Trình chỉnh macro" width="800">

Macro gồm các bước. Mỗi cột dữ liệu điền vào một ô của biểu mẫu.

<img src="docs/img/screens/vi-run.png" alt="Màn hình chạy" width="800">

Lượt chạy theo dõi từng dòng dữ liệu.

<img src="docs/img/screens/vi-engines.png" alt="Màn hình engine" width="800">

Engine là trình duyệt mà Ladilala mở.

## Tải về

Phiên bản 1.1.1, Windows 64-bit. Bấm nút ở trên, hoặc mở [bản phát hành mới nhất](https://github.com/71zone/ladilala/releases/latest).

- `ladilala-1.1.1-windows-amd64-setup.exe`: bộ cài đặt. Hãy dùng file này trước.
- `ladilala-1.1.1-windows-amd64.exe`: bản chạy trực tiếp. Không cần cài đặt.

Windows có thể hiện cảnh báo SmartScreen. Các file chưa được ký số. Hai trong 71 phần mềm diệt virus đánh dấu chương trình là có thể nguy hiểm. Cả hai cảnh báo đến từ luật học máy và nhiều khả năng là báo nhầm. Xem [kết quả VirusTotal của bản 1.1.0](https://www.virustotal.com/gui/file/4e8db0d2e8350dea35cef32c2eade86702f3b783d8e75904936236bb54c23164). Mã kiểm tra (checksum) nằm trong `SHA256SUMS.txt` của bản phát hành.

## Lưu ý

- Đã thử trên Windows 11. Chưa thử trên Windows 10.
- Google Sheets chưa dùng được. Hộp thoại nguồn dữ liệu có thẻ Google Sheets, nhưng kết nối chưa xong và sẽ báo cần thiết lập. Cách tạm: tải bảng về dưới dạng Excel hoặc CSV rồi nhập file đó.
- Cập nhật: vào Cài đặt để kiểm tra bản mới. Nếu Cài đặt báo "Chưa đặt nguồn cập nhật", hãy tải bản mới từ trang [Releases](https://github.com/71zone/ladilala/releases/latest) và cài đè lên bản cũ.

## Dành cho lập trình viên

Xem [docs/development.md](docs/development.md) (tiếng Anh) để biết cấu trúc mã, cách build và cách chạy test.
