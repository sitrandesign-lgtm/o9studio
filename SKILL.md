---
name: o9studio
description: Chỉnh sửa website portfolio o9studio hoặc đồng bộ thiết kế Figma của project, giữ đúng hệ chữ, gallery, thông tin dự án và các tương tác đã chốt.
---

# o9studio

Đọc [DESIGN.md](DESIGN.md) trước khi thay đổi giao diện. Đây là skill lưu trong repository để dùng cho công việc của project; chưa được cài vào danh sách skill toàn cục của Codex.

## Chọn đúng nơi sửa

Website dùng HTML, CSS và JavaScript ES modules thuần, không có framework hay dependency cần cài.

| Phần việc | File sở hữu |
| --- | --- |
| Route, HTML các trang, header/footer, template card và form | `pages.js` |
| Nội dung, danh sách dự án, facts, credits, media và asset của dự án | `content.js` |
| Layout, typography, màu, crop, hover và responsive hiện tại | `styles.css` |
| Carousel, lightbox, filter, video, form và tương tác | `app.js` |
| Chuyển ngôn ngữ EN/VI | `translations.js` |
| Điểm vào website | `index.html` |
| Local server, danh sách route/file, static build và kiểm tra asset | `scripts/` |

`index.html` nạp `styles.css` và `app.js`; `app.js` gọi renderer trong `pages.js`. `project.html`, `project.css`, `project.js` là bộ trang riêng còn được đóng gói; không mặc định sửa chúng cho các route hiện tại `/work/:id`. Kiểm tra file được nạp nếu nhiệm vụ thực sự nhắm vào bộ trang riêng đó.

## Quy trình làm việc

1. Kiểm tra thay đổi đang có bằng `git status --short`; đọc template, dữ liệu và CSS liên quan trước khi sửa.
2. Xác định hướng đồng bộ. Yêu cầu “Figma follow web” nghĩa là sửa Figma theo website hiện tại. Yêu cầu “web theo Figma” nghĩa là lấy đúng node thiết kế làm tham chiếu để sửa code. Không tự đảo hướng.
3. Sửa tại nguồn sở hữu. Các phần dùng chung như project card, detail facts, awards và contact button nên đi qua template/style dùng chung, thay vì vá từng trang. Chỉ đổi thứ tự dự án khi người dùng yêu cầu đổi thứ tự; đổi form/layout không ngầm đổi nội dung.
4. Giữ cách co giãn sẵn có: desktop từ 1024px, gallery desktop dùng container units theo canvas 1400px; Home, Studio, Work, project detail, Services và Contact có layout mobile dưới 1024px. Annotation ở một viewport là tham chiếu cho kết quả, không tự động trở thành breakpoint hay kích thước cố định toàn site.
5. Với sửa giao diện, kiểm tra trên trình duyệt ở kích thước người dùng cung cấp và một kích thước desktop khác. Với phần tương tác, kiểm tra hành vi thay đổi: filter, hover, điều hướng ảnh, mở/đóng lightbox hoặc chuyển tab tương ứng. Kiểm tra EN/VI nếu thay text hay chiều rộng cột.
6. Sau sửa JavaScript hoặc asset, chạy kiểm tra của project; build khi thay đổi ảnh hưởng đóng gói/route. Với sửa tài liệu đơn thuần, kiểm tra nội dung, đường dẫn và cấu trúc Markdown là đủ.

## Chạy và kiểm tra

```sh
npm run dev
npm run check
npm run build
```

Local mặc định: `http://127.0.0.1:4188/`. Nếu môi trường có Node nhưng không có npm, chạy trực tiếp:

```sh
node scripts/serve.mjs
node --check app.js
node --check pages.js
node --check content.js
node --check translations.js
node --check scripts/serve.mjs
node --check scripts/build.mjs
node scripts/check-assets.mjs
node scripts/build.mjs
```

Không cần cài dependency để chạy site. Kiểm tra cổng trước khi tạo server thứ hai. `PORT` có thể đổi cổng.

## Dữ liệu và asset

- Dùng asset trong `assets/`, URL công khai dạng `/assets/<file>`. Đường dẫn Dropbox hoặc file tạm của người dùng chỉ là nguồn nhập, không phải URL để nhúng vào web.
- Giữ `id` và route dự án ổn định. Metadata cần đủ Year, Category, Size, Scope, Location. Giữ thông tin đã có; dữ liệu ước lượng chỉ điền khi người dùng cho phép và không gọi đó là thông tin đã xác minh.
- Video thumbnail luôn có poster và phát tắt tiếng, `playsinline`; video ngoài vùng nhìn hoặc tab ẩn cần theo cơ chế pause/resume hiện có. Không để video ẩn tiếp tục phát âm thanh.
- Contact hiện lưu submission và attachment vào IndexedDB của trình duyệt. Không mô tả là đã gửi email hoặc đã có backend nhận form.

## Khi sửa Figma

Dùng plugin Figma và skill Figma phù hợp đang có trong phiên. Xác nhận đúng file/node và đọc canvas trước khi ghi. Tái sử dụng font Acumin Pro, style, variable, logo và asset của file. Giữ text, vector và bố cục có thể chỉnh sửa; dùng auto layout cho các nhóm có quan hệ cột/hàng. Kiểm tra screenshot sau khi dựng và sau lần sửa thị giác cần thiết.

Frame tham chiếu và quy chuẩn cụ thể nằm trong [DESIGN.md](DESIGN.md). Prototype Figma có thể chưa tái hiện hết custom cursor, autoplay video và logic web; nêu đúng phần đã đồng bộ, không khẳng định hành vi chưa triển khai.

## Bàn giao

Tóm tắt phần đã sửa và kết quả kiểm tra bằng tiếng Việt. Chỉ commit/push/pull khi nhiệm vụ hiện tại có yêu cầu tương ứng. Không đưa ảnh QA trong `.playwright-mcp/` hoặc output build vào commit ngoài phạm vi yêu cầu. Khi thay đổi một quyết định thiết kế trong DESIGN.md, cập nhật tài liệu cùng thay đổi đó.
