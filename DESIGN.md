# o9studio — Design reference

Mốc ghi nhận: 16/12/2026. Tài liệu mô tả website trong repository và những quyết định đã chốt. CSS và template là nguồn kiểm tra chi tiết triển khai; yêu cầu mới của người dùng có thể thay đổi các quy chuẩn dưới đây.

## Hướng thiết kế

Portfolio kiến trúc và nội thất, nền trắng, chữ đen, hình ảnh lớn, khoảng trắng rộng và bố cục lệch nhịp. Giữ hình chữ nhật, đường nét mảnh và tương tác tối giản. Dùng ảnh/video, typography và vị trí cột để tạo phân cấp.

Website dùng layout desktop từ 1024px. Home, Studio, Work, project detail, Services và Contact đã có layout mobile ở viewport dưới 1024px theo frame 446:778, 454:940, 490:1354, 461:1171, 462:1183 và 482:1195. Đừng diễn giải các media query trong `project.css` thành khả năng responsive của toàn website: file này thuộc bộ trang riêng.

## Nguồn tham chiếu

- [File Figma O9 Studio](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio).
- [Gallery Home — node 419:652](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=419-652).
- [Home mobile — node 446:778](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=446-778), mốc cho giao diện Home dưới 1024px.
- [Work mobile — node 490:1354](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=490-1354), mốc cho giao diện Work dưới 1024px.
- [Studio mobile — node 454:940](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=454-940), mốc cho giao diện Studio dưới 1024px.
- [Awards — node 419:970](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=419-970).
- [Footer — node 38:676](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=38-676).
- [Contact — node 459:2012](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=459-2012), đã đồng bộ design theo web trong phiên làm việc trước.
- [Work detail Bare Han — node 459:1862](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=459-1862), đã đồng bộ design theo web trong phiên làm việc trước.

Các node còn lại là tham chiếu thiết kế, không phải cam kết rằng toàn bộ file Figma luôn giống code mới nhất. Khi đồng bộ, đọc trạng thái hiện tại của cả hai phía và tuân theo hướng người dùng chỉ định.

## Tokens nền tảng

Nguồn: `styles.css`, `:root`.

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `--ink` | `#212121` | Chữ và trạng thái chính |
| `--secondary` | `#646464` | Nhãn metadata, mô tả accordion, hover link trong header project cũ |
| `--muted` | `#929292` | Placeholder, filter Work/tab Contact chưa chọn, năm/kết quả Awards, chữ phụ |
| `--line` | `#dcd8d0` | Viền và đường phân cách |
| `--paper` | `#ffffff` | Nền và chữ trắng trên hero, ảnh, nút |
| `--error` | `#9c2525` | Thông báo lỗi form |
| `--side` | `20px` | Padding ngang container |
| `--gap` | `20px` | Khoảng cách cột mặc định |
| `--section-gap` | `300px` desktop, `120px` mobile | Khoảng cách giữa các section chính |
| `--canvas` | `2366px` | Chiều rộng tối đa container |
| `--header-height` | `86px` | Header và offset của filter sticky |
| `--desktop-row-height` | `92px` | Chiều cao tối thiểu của hàng Accordion và CTA trên desktop |
| `--ease` | `cubic-bezier(.22,.61,.36,1)` | Nhịp chuyển động dùng chung |

### Spacing mobile

Áp dụng dưới 1024px cho Home, Studio, Work, Services, Project detail và Contact.

| Token | Giá trị | Vai trò |
| --- | --- | --- |
| `--section-gap` | `120px` | Giữa các section chính, từ nội dung cuối tới logo footer |
| `--subsection-gap` | `48px` | Nhóm nội dung liên quan, card dự án xếp dọc, nhóm footer |
| `--content-gap` | `32px` | Heading tới gallery, filter tới gallery, tabs tới form |
| `--component-gap` | `24px` | Heading tới mô tả, CTA, nhóm form |
| `--body-gap` | `20px` | Giữa các đoạn văn |
| `--small-gap` | `16px` | Metadata, nút, các thành phần gần nhau |
| `--caption-gap` | `8px` | Ảnh tới caption và các thành phần nhỏ |
| `--page-content-start` | `153px` | Header / Default 105px cộng khoảng cách 48px tới nội dung |

Footer đặt khoảng cách 120px ở padding-top chung; các section cuối trang kết thúc tại nội dung. Các nhóm footer cách nhau 48px, padding đáy 24px. Kích thước tương tác, tỷ lệ gallery, offset ảnh và mật độ bên trong các component có quy chuẩn riêng.

## Typography

Font web: `Acumin`, từ các file Acumin Pro OTF trong `assets/fonts/`. Font trong Figma: `Acumin Pro`. Fallback web: Arial, sans-serif.

| Vai trò | Size / line-height | Weight |
| --- | --- | --- |
| Body, caption dự án, facts, counter | `20 / 25px` | Regular 400 |
| Heading `.display` | `40 / 46px` | Regular 400 |
| Intro lớn Home/Work/Studio, founder quote | `40 / 46px` | Regular 400 |
| Caption hero Home và Studio | `60 / 69px` | Regular 400 |
| Filter Work: All / Stay / Live | `70 / 84px` | Light 300 |
| Accordion summary | `36 / 42px` | Regular 400 |
| Form helper và placeholder | `16 / 20px` | Regular 400 |
| Footer copyright | `12px` | Regular 400 |

Quyết định đã chốt: các heading trước đây 70px Light chuyển sang 40px Regular; filter All / Stay / Live là ngoại lệ giữ 70px Light. Không thay mọi kích thước chữ khác bằng 40px.

## Header, footer và link

- Header dùng một template với ba biến thể Header / Hero, Header / Default và Header / Sticky. Hero áp dụng cho Home và Studio; Default áp dụng cho Work, Services, project detail và Contact; Sticky dùng chung toàn site, xuất hiện theo cơ chế cuộn trong `app.js`.
- Trên desktop, Default và Sticky dùng wordmark `58332.svg`, 118 × 35.33px. Hero dùng wordmark trắng `b45c8.svg`, khoảng 400.75 × 120px. Menu, VI/EN và Get in touch thuộc template chung. Gạch chân VI/EN nằm dưới ngôn ngữ có thể chuyển sang, ngôn ngữ đang dùng không gạch chân.
- Footer dùng biểu tượng `footer-symbol.svg`, 93 × 71.12px, đặt riêng ở phía trên khối contact/navigation. Footer hiện có min-height 779px, logo ở left 17px/top 141.8px; khối thông tin bắt đầu sau padding-top 342px.
- Footer navigation có padding-left 20px. Copyright ở trái và Back to top ở phải phía đáy.
- Link dùng đường gạch 1px, cùng vị trí nền `0 96%`, có animation sweep khi hover/focus. Contact Us dùng cùng cơ chế để khoảng cách underline nhất quán với footer.
- Caption dự án và các tên báo ở Media chỉ hiện underline khi hover/focus. Media dẫn tới bài báo cụ thể, mở tab mới với `rel="noopener noreferrer"`.

### Header mobile

Áp dụng dưới 1024px. Cả ba biến thể dùng lề ngang 16px, nút menu 44 × 44px với icon rộng 28px. VI/EN và Get in touch nằm trong drawer.

| Biến thể | Chiều cao | Rộng logo | Top logo | Top menu |
| --- | --- | --- | --- | --- |
| Hero | 105px | 188.516px (Studio), tối đa 267.166px (Home) | 28px | 16px |
| Default | 105px | 150px | 28px | 16px |
| Sticky | 86px | 118px | 25px | 21px |

Logo Home cao 80px khi đủ chiều ngang, co theo tỷ lệ gốc với lề 16px mỗi bên ở màn hình nhỏ hơn. Tại viewport từ 359px trở xuống, logo nằm ở top 64px, dưới vùng bấm menu.

## Gallery Home và Work

Home và Work dùng chung `.project-grid`/`.project-tile`, bố cục từ vùng nội dung thiết kế 1400px. Tọa độ và kích thước dưới đây là đơn vị tham chiếu, được scale bằng container units `cqw`.

| Slot | x | y | width | height ảnh |
| --- | --- | --- | --- | --- |
| 1 | 0 | 278 | 453 | 302 |
| 2 | 710 | 134 | 690 | 540 |
| 3 | 0 | 910 | 690 | 540 |
| 4 | 947 | 1113 | 453 | 302 |
| 5 | 710 | 1756 | 690 | 540 |
| 6 | 0 | 1686 | 453 | 610 |
| 7 | 0 | 2531 | 690 | 540 |
| 8 | 947 | 2769 | 453 | 302 |

Desktop chỉ dùng ba tỷ lệ: ngang nhỏ 453 × 302, ngang lớn 690 × 540 và dọc 453 × 610.

Home dùng 6 slot đầu (`projects.slice(0, 6)`), Work hiện cả 8 dự án. Slot 1, 3, 6, 7 nằm bên trái, slot 2, 4, 5, 8 bên phải; slot 5–6 và 7–8 thẳng đáy.

- Kích thước Home gallery tham chiếu: aspect ratio `1400/2333`. Heading Selected Works đặt ở đầu bên trái, nằm trong khoảng trắng phía trên ảnh đầu.
- Work filter All / Stay / Live luôn dùng cùng hệ slot. Sau khi lọc, các card đang hiện được gán lại `tile-1`, `tile-2`… theo thứ tự liên tục, không giữ lỗ trống của danh sách All. Chiều cao grid được tính lại theo slot cuối đang dùng.
- Caption đặt tên và location cạnh nhau. Slot 1, 4, 6 và 8 giữ caption một dòng với cột location `max-content`, tránh ngắt “Ho Chi Minh City, Vietnam”; từ 1024px đến 1200px địa điểm được xuống dòng để không tràn.
- Con trỏ khi hover thumbnail là dấu cộng đi theo chuột. Trên thiết bị dùng chuột, không hiện thêm dấu cộng cố định ở giữa ảnh. Dưới 1024px và trên thiết bị cảm ứng không hiện dấu cộng khi chạm. Giữ trạng thái focus bàn phím.
- Ảnh/video fill khung bằng `object-fit:cover`; hover có lớp tối nhẹ và zoom 1.03 khi không yêu cầu reduced motion.
- Bare Han dùng `bare-han-thumbnail.mp4` làm thumbnail autoplay, muted, loop, có poster `b5cf1.jpg`.
- Chi-Bu Resort mặc định là ảnh `451c0.jpg`, hover/focus chuyển sang cùng video `bare-han-thumbnail.mp4` theo yêu cầu đã chốt. Không tự suy đoán đổi asset vì tên file.
- See All Projects căn theo đầu cột ảnh lớn bên phải (slot 2, x 710). Read more about us có margin-right 50px theo styling hiện tại.

## Hero và Services slider

- Home hero có 5 slide; video `bare-han-video.mp4` ở vị trí thứ 2. Caption: “Interior Architecture Studio”, 60px.
- Studio hero dùng ảnh `1fa56.jpg`, caption “We make meanings for spaces”, 60px.
- Hero Home và slider Services không hiện pagination indicator. Hero Home dùng nửa trái/phải của ảnh với con trỏ mũi tên tương ứng để chuyển slide; slider Services không có mũi tên.
- Mũi tên điều hướng ảnh, con trỏ, dropdown và nút gửi form dùng mẫu chevron từ Figma node 518:2006 (`arrow-prev.svg`, `arrow-next.svg` và bản xoay cho CSS cursor `cursor-next.svg`). Các nút ảnh dùng SVG gốc theo hướng tương ứng; dropdown xoay xuống/lên, nút gửi dùng chevron phải. Dưới 1024px, chevron và dấu cộng trên ảnh cao/rộng 28px (nhỏ hơn 10% so với 31px trên desktop), vùng bấm giữ tối thiểu 44px.
- Hero autoplay; điều khiển pause vẫn truy cập được bằng bàn phím. Tôn trọng reduced motion và logic tạm dừng khi trang không hoạt động.
- Services Stay hiện có 5 ảnh; Live hiện có 3 ảnh trong `servicePhotos` ở `pages.js`. Không mô tả cả hai là 5 ảnh nếu chưa bổ sung asset.
- Service copy và nhóm ảnh What we do trên Home có padding-top 0.

## Home mobile

Scope layout trong `@media(max-width:1023px)` và `body.home`, tương ứng ranh giới layout desktop hiện có 1024px. Header dùng các biến thể chung; drawer, body token và footer mobile dùng chung với các trang còn lại. Khung tham chiếu rộng 390px, padding ngang 16px, nội dung 358px; chiều rộng ảnh co giãn theo container.

- Hero cao `100svh`, tối thiểu 600px, caption 50/52px cách đáy 37px. Dùng Header / Hero.
- Intro 32/38px, padding trên/dưới 120px theo `--section-gap`, chiều cao section tự tăng theo nội dung. Link 16/20px căn trái, cách đoạn văn 24px. Selected Works cách Intro 120px và heading 32/38px, cách ảnh đầu 32px.
- Gallery xếp dọc, gap 48px; caption 16/20px, cách ảnh 8px và tự tăng chiều cao khi nội dung cần xuống dòng. Gallery so le: card lẻ căn trái, card chẵn căn phải; card ngang rộng 5/6 vùng nội dung, card dọc rộng 2/3. Tỷ lệ ảnh lặp theo vị trí, giống desktop: ngang nhỏ 453:302, ngang lớn 690:540, dọc 453:610. Caption chia hai cột bằng nhau. Thứ tự mobile giống desktop. See All Projects căn trái, cách card cuối 48px.
- Giữ tên, địa điểm và route dự án từ `content.js`; không sao chép các tên/địa điểm placeholder trong bản thiết kế. Bare Han vẫn phát thumbnail video; Chi-Bu vẫn có hover video theo quyết định trước.
- Awards, Featured và What we do cách section trước 120px. Heading 32/38px, cách nội dung 24px. Awards dùng hai cột theo tỷ lệ 140:171, gap tham chiếu 47px, hàng tối thiểu 64px và gap 16px; tên 16/20px, năm/kết quả 16/20px màu `--muted`.
- Featured giữ hai cột, gap 16px, chữ 16/20px. Hai nút Our Services và Our Company Profile căn về hai mép đoạn giới thiệu, cách đoạn 24px. Hai nút là link gạch chân với vùng bấm cao tối thiểu 44px và tự xuống hàng khi thiếu chỗ. Label dùng hiệu ứng gạch chân chung. Hai service xếp một cột, khoảng cách từ nhóm heading tới ảnh 32px và giữa hai service 48px. Ảnh theo tỷ lệ 358/228, tiêu đề 28/32px cách ảnh 16px; mô tả 16/20px và Read More căn trái, cách cuối đoạn mô tả 56px như nhãn Contact Us. Dùng nội dung tương ứng của từng service trong `content.js`; có link phủ ảnh để thao tác bằng chạm.
- Connect cách section trước 120px, heading 28/32px, copy 16/20px; khoảng cách giữa heading, copy và Contact Us 24px. Contact Us 16/20px có nhãn gạch chân.
- Footer padding-top 120px/bottom 24px, biểu tượng 64 × 48.94px; contact, navigation, social xếp thành cột ở vùng phải, offset theo tỷ lệ 149/358. Các nhóm cách nhau 48px; copyright/Back to top cách nhóm social 100px.
- Body, caption, button và link mobile dùng chung `--mobile-body-size:16px`; line-height thống nhất 20px; giữ khoảng cách giữa các phần đã chốt. Intro 32px, heading, hero và copyright 12px là các cấp chữ riêng. Mũi tên Contact giữ 24px.
- Dùng lại ảnh/logo local đang có, giữ slideshow, video, drawer, đổi ngôn ngữ và Company Profile. Không thêm pagination mobile.

## Studio mobile

Scope layout trong cùng breakpoint dưới 1024px, bằng `body.studio`. Tái sử dụng ảnh/logo, accordion và founder toggle đang có. Body/button là 16/20px theo yêu cầu mới nhất; các heading và đoạn lead giữ cấp chữ riêng của Figma.

- Hero `100svh`, tối thiểu 600px, ảnh `1fa56.jpg` fill khung; scrim charcoal 48%. Caption 50/52px, rộng tối đa 358px, cách đáy 22px. Dùng Header / Hero.
- About us xếp một cột, padding trên/dưới 120px theo `--section-gap`. Heading “About us” ẩn trên mobile, chỉ giữ cho trình đọc màn hình. Hai đoạn giới thiệu 32/38px, letter-spacing −.32px, khoảng cách giữa hai đoạn 20px. Mặc định hiện đoạn đầu; nút +/− căn phải bên dưới phần văn bản đang hiện, cách 16px (icon 24px, vùng bấm 44px), mở/thu đoạn còn lại với chuyển động 300ms; section tự tăng chiều cao theo nội dung. Desktop hiện đầy đủ nội dung.
- Our Approach cách About us 120px, heading 32/38px, intro 16/20px cách heading 24px và cách accordion 32px. Accordion có đường kẻ dưới từng hàng, summary 24/30px với vùng bấm tối thiểu 44px; padding hàng 8px trên/12px dưới. Nội dung 16/20px màu secondary, cách summary 8px. Mặc định đóng tất cả các mục, mỗi lần mở một mục.
- Founder cách accordion 120px, ảnh `e6067.jpg` full cột theo tỷ lệ 358/482. Quote 32/38px cách ảnh 48px (`--subsection-gap`); hàng tên và nút +/− cách quote 16px. Identity 16/20px, nút 44px và icon 24px. Đoạn mở rộng cách quote 20px, dùng cùng typography 32/38px và letter-spacing −.32px. Nút mở/thu nội dung dùng logic `aria-expanded`, `aria-hidden`, `inert` hiện có.
- Awards cách Founder 120px, heading 32/38px, gap 24px. Hai cột 140:171, gap tham chiếu 47px; hàng min-height 64px và gap 16px. Text 16/20px; năm/kết quả màu `--muted` trên mobile. Logo footer cách cuối Awards 120px.
- Footer dùng bố cục mobile chung, chữ 16/20px, copyright 12/18px; nhãn Find us on cách danh sách social 20px, các link social dùng line-height 20px như navigation.


## Work mobile

Theo frame 490:1354 (All), 490:1443 (Stay), 490:1520 (Live), trong breakpoint dưới 1024px. Dùng chung shell mobile với Home/Studio, body và caption 16/20px.

- Dùng Header / Default. Intro bắt đầu y=153px, dùng 32/38px, padding ngang 16px.
- Filter cách intro 48px, cao 64px, ba nhãn có khoảng cách ngang bằng nhau bằng flex space-between. All ở mép trái, Live ở mép phải, chữ 54/64px Light; active màu primary, inactive muted. Khi cuộn tới mép trên, filter sticky thu gọn còn 52px với chữ 24/30px, giữ vùng bấm tối thiểu 44px và nền trắng. Nếu Header / Sticky đang hiện, filter bám ngay dưới header; khi cuộn về intro, filter trở về kích thước ban đầu. Khi đổi category từ filter sticky, cuộn về đầu kết quả tương ứng. Không có underline/border dưới filter.
- Gallery dùng chung CSS với Home, cách filter 32px, gap 48px. Bố cục so le, độ rộng card và tỷ lệ thumbnail giống Home mobile. Caption cách ảnh 8px, tên bên trái và địa điểm bên phải, tự xuống dòng khi cần.
- Thứ tự All: P Residence, Bare Han, The Nắng Suites, Bare Indochine, Chi-Bu, Bare Chic, L Residence, G Residence. Stay: Bare Han, The Nắng Suites, Bare Indochine, Chi-Bu, Bare Chic. Live: P Residence, L Residence, G Residence.
- CSS dùng class `tile-*` (gán lại khi lọc) để giữ nhịp trái/phải và tỷ lệ thumbnail. Desktop dùng thứ tự DOM, class `tile-*` và tỷ lệ gallery theo `--work-grid-ratio`.
- Giữ URL `?category=stay`/`?category=live`, `aria-pressed`, link dự án và video thumbnail hiện có. Logo footer cách cuối gallery 120px. Footer dùng cùng component mobile như Studio.

## Services mobile

Theo frame [462:1183](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=462-1183), dưới 1024px. Dùng chung header, drawer, footer và Connect mobile với project detail.

- Dùng Header / Default. Intro bắt đầu y=153px, padding ngang 16px, chữ 32/38px. Mobile dùng đoạn intro về Stay/Live theo Figma; desktop giữ nội dung hiện có. Có bản dịch VI tương ứng.
- Stay/Live xếp dọc: heading 32/38px, ảnh, mô tả 16/20px, CTA 16/22px căn trái. Khoảng cách giữa heading, ảnh và mô tả 32px; giữa đoạn văn 20px, CTA cách phần mô tả 24px. Intro tới Stay 48px, Stay tới Live và Live tới Design process 120px.
- Ảnh full cột theo tỷ lệ 358/248, dùng lại `d5609.jpg` cho Stay và `9df62.jpg` cho Live. Giữ toàn bộ slide hiện có, vuốt ngang để chuyển ảnh. Ảnh tự chuyển sau mỗi 4 giây (cả desktop), đếm lại khi người dùng tự chuyển ảnh; dừng khi ngoài vùng nhìn, khi mở menu hoặc chọn reduced motion. Ẩn pagination, không có mũi tên; nút tạm dừng chỉ hiện khi điều khiển bằng bàn phím.
- Design process và Execution Process cách nhau 120px, xếp một cột; heading 32/38px, cách intro 24px; intro cách accordion 32px. Intro Design 16/20px; intro Execution 16/20px theo frame. Accordion summary 24/30px, nội dung 16/20px secondary, icon 24px/vùng bấm 44px. Padding hàng 8px trên/12px dưới, gap nội dung 8px, đường kẻ #ccc dưới từng hàng. Mặc định đóng tất cả các mục, mỗi nhóm chỉ mở một mục.
- Các CTA dẫn tới `/work?category=stay`, `/work?category=live`; giữ menu, đổi ngôn ngữ, Contact và Back to top dùng chung.

## Project detail

Dùng template chung `workDetail()` cho mọi dự án. P Residence là mốc bố cục thông tin.

### Overview và facts

- Hai cột: info `32.36%`, gallery phần còn lại, gap 54px. Gallery tham chiếu `893.32/597`.
- H1 tên dự án dùng 40/46px Regular.
- Metadata luôn có đủ Year, Category, Size, Scope, Location. Hai cột facts: trái 116px, phải phần còn lại, gap ngang 18px và dọc 15px.
- Cột trái: Year rồi Size. Cột phải: Category, Scope, Location. Nhãn màu secondary; giá trị màu primary.
- Counter dạng `01 of 11`, đặt ở dưới cột info với margin-top 56px.
- Progress bên ngoài là đường liên tục cao 1px, không khoảng cách giữa các bước. Phần đen tăng theo `(index + 1) / total`, đến slide cuối đầy 100%.

### Media và lightbox

- Trong gallery inline: ảnh dọc tự crop 4:5; video tự crop 3:2. Ảnh ngang dùng tỷ lệ gốc. Media nằm giữa khung, vùng con trỏ bám vào phần ảnh đang hiển thị. Đổi media dùng fade và dịch ngang nhẹ 280ms, fade vào theo `--ease` và fade ra chậm ở đầu để giảm nháy trắng; khung gallery giữ kích thước và reduced motion được tôn trọng.
- Vùng trái 40% là previous, giữa 20% là dấu cộng mở ảnh lớn, phải 40% là next. Trên chuột, cursor đi theo vị trí chuột, không hiện các icon cố định.
- Video được autoplay tắt tiếng khi active; pause video khi chuyển khỏi slide. Giữ vùng controls video có thể thao tác.
- Lightbox nền trắng, ảnh/video `contain` theo tỷ lệ gốc. Trên desktop, vùng trái/phải chuyển ảnh, vùng giữa dùng dấu đóng; counter ở góc trái dưới, không có progress line.
- Lightbox có padding `32px 32px 100px`, counter left 32px/bottom 24px. Đóng bằng điều khiển và Escape; điều hướng bằng bàn phím theo logic hiện có.

### Story, credits và More projects

- Story cách overview 300px, chia cột `59.5% / phần còn lại`. Tagline tối đa 670px, 40/46px; nội dung cột phải tối đa 454px, 20/25px.
- Credits chỉ hiện khi dự án có dữ liệu riêng trong `content.js`, không dùng tạm credits của dự án khác. Các đoạn mô tả cách nhau 25px. Credits cách phần mô tả 110px, các hàng cách nhau 10px; nhãn chiếm 40%, gap 4px; tất cả nhãn, giá trị và link cùng màu `--ink`.
- More projects cách đáy story/credits 300px. Heading và View all projects căn baseline; cách hàng ảnh 46px.
- More projects hiện 3 card trong viewport, gap 24px, thumbnail 3:2; danh sách liên quan có 5 card, kéo ngang theo tương tác hiện có. Khi 40% carousel đi vào vùng nhìn, tự trượt mượt một card đúng một lần trên desktop và mobile; bỏ qua nếu người dùng đã tương tác với carousel hoặc chọn reduced motion. Không áp tỷ lệ thumbnail 3:2 này lên mọi slot của gallery Home/Work.

## Project detail mobile

Theo frame [461:1171](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=461-1171), áp dụng cho mọi route `/work/:id` dưới 1024px. Dùng chung header, drawer và footer mobile. Giữ dữ liệu, thứ tự ảnh/video và các link báo của từng dự án.

- Dùng Header / Default. Nội dung bắt đầu y=153px, padding ngang 16px. Tên dự án 32/38px, cách gallery 32px.
- Box gallery full cột, tỷ lệ cố định 4/5, cùng tỷ lệ ảnh dọc để không dư khoảng trắng hai bên. Ảnh dọc dùng khổ 4:5; ảnh ngang giữ tỷ lệ gốc, video 3:2. Media căn giữa box, giữ khoảng trắng phía trên/dưới và chiều cao box khi đổi slide. Counter nằm dưới ảnh cách 16px, chữ 16/24px; cách progress liên tục 12px. Khi vuốt ngang, ảnh dịch nhẹ theo ngón tay, đổi ảnh bằng easing 280ms; nếu chưa đủ ngưỡng đổi ảnh, ảnh trở về vị trí giữa. Không đặt chevron trên ảnh; hai nút chevron trái/phải nằm cùng hàng counter và căn phải: `arrow-small.svg` màu primary, cao khoảng 14px (một nửa chevron 28px), giữ nét 1.8px, vùng bấm 44px. Chạm vào ảnh mở lightbox (với video, chừa vùng controls). Slide đầu tiên (ảnh hoặc video) hiện sẵn dấu cộng trắng ở giữa, để gợi ý chạm vào. Dấu cộng phóng nhẹ hai nhịp rồi tự mờ sau 4 giây (reduced motion: đứng yên rồi mờ); vùng giữa ảnh vẫn chạm được. Quay lại slide đầu thì hiện lại; các slide sau không hiện. Controls video vẫn thao tác được.
- Facts cách progress 32px, hai cột bằng nhau, gap 16px. Year/Size bên trái, Category/Scope/Location bên phải. Nhãn và giá trị cùng body 16/20px, gap 4px; cho phép xuống dòng.
- Story cách facts 120px, heading 32/38px, gap 24px. Nội dung 16/20px, cách đoạn 20px. Credits cách mô tả 48px; hàng gap 8px, hai cột tỷ lệ 112:230 với gap 16px, chữ 16/20px.
- More projects cách credits 120px; heading 32/38px và View all projects 16/22px cùng hàng, tự xuống hàng ở viewport hẹp. Carousel cách heading 32px, card rộng 90% cột để lộ card kế bên tới mép phải màn hình, gap ngang 16px, ảnh 3:2 và caption 16/20px cách ảnh 8px, tên và địa điểm luôn trên một hàng (chữ thu nhẹ trên màn hình hẹp hơn 380px). Mobile dùng cuộn cảm ứng tự nhiên với CSS scroll snap. Không có nút mũi tên. Kéo bằng chuột, phím trái/phải và link dự án vẫn hoạt động. Desktop giữ carousel vòng lặp.
- Connect dùng component chung với Home, cách section trước 120px, heading 28/32px, copy và CTA 16/20px, gap 24px; CTA có nhãn gạch chân. Logo footer cách CTA 120px, body footer 16/20px.
- Lightbox mobile padding 24px 16px 80px, ảnh contain, counter 16/24px ở left 16px/bottom 24px; không có progress line. Ảnh nằm giữa khung 2:3 cố định; cùng hàng, thẳng đáy chữ số của counter ở đáy màn hình, luôn hiện ba nút 44px màu primary: hai chevron `arrow-small.svg` ở giữa như Project detail, nút X (`close-small.svg`, cao bằng chevron, nét 1.8px) ở ngoài cùng bên phải. Không đặt nút trên ảnh. Vị trí nút không đổi giữa ảnh dọc và ngang; gallery một ảnh chỉ có nút X. Vuốt trái/phải để chuyển ảnh hoặc video, có easing nhẹ 280ms; chạm vùng trống ngoài media để đóng. Lightbox hỗ trợ phím mũi tên, Escape và controls của video.

## Studio và Awards

- About us và cột nội dung cùng bắt đầu trên một hàng; cột text có padding-top 0.
- Heading Our Approach căn theo Focus. Design process căn theo Discover the brief. Execution Process căn theo Develop technical drawings. Styling hiện dùng padding-top 23px cho cột trái của editorial section.
- Founder: ảnh ở trái, quote ở phải; tên Long Tran / Principal & Founder nằm dưới quote. Nút mở rộng là dấu +/− ở bên phải hàng tên, nét biểu tượng 24px, vùng bấm 44px, cùng kích thước biểu tượng accordion phía trên.
- Awards Home và Studio dùng cùng template và CSS cho desktop/mobile, xếp tên giải và năm thành một khối, tên dự án và kết quả ở cột bên cạnh. Tên giải và dự án màu primary, năm và kết quả màu muted (#929292) trên cả hai trang.

## Contact

- Layout hai cột: contact address `32.36%`, form phần còn lại, gap 20px; padding-top 187px hiện tại.
- Work with us và Join us cùng size Contact: 40/46px Regular. Tab active màu primary với đường đáy đen; tab inactive `#929292`.
- Address căn top với tiêu đề phần nội dung form “New project enquiries”, không nằm sát ngay dưới Contact.
- Các field xếp hai cột; nhãn/placeholder 16px, border dưới 1px. Giữ selected value, validation, upload và trạng thái gửi.
- Cả Send enquiry và Send application dùng nút viền chữ nhật rộng 280px, min-height 64px, padding 16px 20px; label trái, mũi tên phải. Mặc định nền trong suốt/chữ primary; hover và focus nền đen/chữ trắng/mũi tên trắng.
- Upload tối đa 5 file, tổng 25MB. Hiện form lưu dữ liệu vào IndexedDB, chưa có email/backend submission.

## Contact mobile

Theo frame [482:1195](https://www.figma.com/design/PDkiHZtJdrnSX4hLAbZVBm/O9-Studio?node-id=482-1195) và tab Join us 482:1349, áp dụng dưới 1024px.

- Dùng Header / Default. Nội dung padding ngang 20px, Contact bắt đầu y=153px. Cụm Contact xếp hai cột bằng nhau, gap 16px, heading 32/38px bên trái và address 16/20px bên phải căn top, tự xuống dòng khi cần.
- Cụm Contact có margin-bottom 120px trên mobile/tablet, kết hợp gap 48px của layout, tổng khoảng cách đến tabs 168px. Tabs chia hai cột đều nhau, chữ 24/30px; chiều cao 44.5px gồm border, giảm 50% khoảng trống từ line box chữ tới đường kẻ. Active primary/underline, inactive muted. Giữ keyboard navigation, trạng thái form khi đổi tab và URL `?tab=join`.
- Form intro cách tabs 32px; heading 20/25px, mô tả 16/20px cách heading 24px. Cách nhóm input đầu 48px. Fields một cột, cao 56px, gap 16px; các nhóm cách 24px.
- Nhóm dropdown cách nhóm input 24px. Dropdown padding-block 16px, chữ 16/20px, chevron 16px; cho phép nhãn nhiều dòng và giá trị đã chọn. Textarea tối thiểu 144px; nhập liệu 16px để tránh tự zoom trên điện thoại.
- Attachment gap 16px, helper 16/20px; dropzone tối thiểu 72px, chữ 16/20px. Giữ giới hạn 5 file/25 MB và thao tác xóa file.
- Cả hai nút gửi full chiều rộng cột, cao tối thiểu 64px, label 16/20px và mũi tên 25×24px. Cách attachment 24px, hover/focus nền đen/chữ trắng. Validation và lưu IndexedDB dùng logic hiện có.
- Logo footer cách cuối form 120px. Footer dùng layout mobile chung với padding ngang 16px; cuối trang thêm 32px theo frame.

## Connect và chuyển động

- Connect with us là section dùng chung cho Home, Services, mọi project detail và trang `project.html`. Contact Us dẫn tới `/contact`. Desktop cách section trước 300px, cao tối thiểu 300px và tự tăng theo nội dung; heading trái, đoạn mời liên hệ và Contact Us ở cột phải.
- Copy tối đa 600px, margin-top 9px, cách Contact Us 46px. Heading dùng 40/46px, copy và CTA 20/25px. Contact Us cao tối thiểu 92px theo `--cta-row-height`, có nhãn gạch chân. Hàng CTA rộng hết cột phải, thẳng hàng với cột ảnh Live trên Home. Hai nút Our Services và Our Company Profile căn về hai mép đoạn giới thiệu Services rộng tối đa 572px, cách đoạn 32px, vùng bấm cao tối thiểu 44px.
- Mobile/tablet dưới 1024px dùng chung layout một cột, cách section trước 120px, spacing nội dung 24px; heading 28/32px, copy và Contact Us 16/20px, CTA full cột cao tối thiểu 84px với nhãn gạch chân. Mỗi trang sử dụng cùng CSS component và nội dung EN/VI.
- Ưu tiên các duration/easing hiện có; thumbnail zoom 450ms, underline sweep 520ms, fade carousel 900ms. Không thêm animation không phục vụ điều hướng hay feedback.
- Giữ `prefers-reduced-motion`, focus-visible và các nhãn điều khiển; custom cursor không thay thế khả năng thao tác bằng bàn phím.

## Cập nhật tài liệu

Khi người dùng đổi quy chuẩn, cập nhật mục tương ứng thay vì thêm một quyết định mâu thuẫn vào cuối file. Phân biệt rõ giá trị tham chiếu thiết kế, giá trị CSS hiện có và tính năng chưa triển khai. Đặc biệt kiểm tra crop media, ngắt dòng caption, các trạng thái filter và tab Contact sau khi sửa style dùng chung.

Địa chỉ trên mobile (footer và Contact) luôn xuống dòng trước “Saigon Ward,”.

Footer mobile: nhãn Find us on có margin-bottom 20px trước các link mạng xã hội. Các link có line-height 20px giống nhóm Studio / Work / Services / Contact; khoảng cách giữa các nhóm là 48px.
