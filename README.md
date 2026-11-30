# Quest Life ⚔️

Web RPG đời thường: tự đặt nhiệm vụ → hoàn thành để nhận xu → đổi xu lấy trang phục cho nhân vật.
Không cần cài đặt hay build, chỉ gồm HTML / CSS / JS thuần. Dữ liệu lưu trên trình duyệt (localStorage).

## Đưa lên GitHub Pages (miễn phí)

1. Tạo tài khoản tại https://github.com (nếu chưa có).
2. Bấm **New repository**, đặt tên (vd: `quest-life`), chọn **Public**, bấm **Create repository**.
3. Bấm **uploading an existing file**, kéo cả 3 file `index.html`, `style.css`, `app.js` (và `README.md`) vào, bấm **Commit changes**.
4. Vào **Settings → Pages**. Ở mục **Build and deployment**, chọn **Source: Deploy from a branch**, **Branch: main**, thư mục **/ (root)**, bấm **Save**.
5. Chờ 1–2 phút, link web sẽ hiện ở đầu trang Pages: `https://TEN-CUA-BAN.github.io/quest-life/`

Muốn sửa gì thì mở file trên GitHub, bấm biểu tượng cây bút ✏️, sửa rồi **Commit**; web tự cập nhật.

## Thêm trang phục mới

Mở `app.js`, mỗi món là một dòng, ví dụ thêm tóc:

    hair("h9","Tóc ngắn tím",1,"#8b6bd9","short");

Đối số: `id` (không trùng), tên, độ hiếm (0 Thường, 1 Hiếm, 2 Cao cấp, 3 VIP; giá lấy từ bảng `PR`), màu, kiểu. Áo, quần, đầm, giày có hàm tương tự (`top`, `bot`, `dress`, `shoe`). Muốn đổi giá, sửa mảng `PR` hoặc truyền thêm giá riêng ở đối số cuối.

## Dùng ảnh PNG riêng cho từng món (tuỳ chọn)

1. Tạo thư mục `img/` cạnh `app.js`, bỏ ảnh PNG nền trong suốt vào, kích thước tỉ lệ **200 × 300** (cùng khung với nhân vật, đặt đúng vị trí trên cơ thể).
2. Thêm một dòng trong `app.js`, ví dụ:

       add("x1","top","Áo của tôi",2,{img:"img/ao1.png"});

Món có `img` sẽ vẽ bằng ảnh thay cho hình vector. Hãy chỉ dùng ảnh bạn tự vẽ hoặc có quyền sử dụng.

## Lưu ý

Trang phục trong dự án này là hình vẽ gốc (SVG), không dùng hình của game nào. Nếu bạn dùng ảnh của game hay thương hiệu khác, hãy chắc chắn bạn có quyền sử dụng chúng.
