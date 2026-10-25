# Kế Hoạch Triển Khai Trang Chủ 3L Garden

Thiết kế và bổ sung hoàn chỉnh các phân mục cốt lõi trên Trang chủ theo yêu cầu: Sản phẩm, Giới thiệu, Liên hệ, Tìm kiếm sản phẩm, Giỏ hàng và Thanh 3 gạch ngang điều hướng (tích hợp hệ thống Đăng ký, Đăng nhập, Đăng xuất).

### User Review & Critical Decisions

> [!IMPORTANT]
> - **Cơ chế tài khoản người dùng**: Triển khai hệ thống quản lý tài khoản thành viên trực tiếp trên trình duyệt (`localStorage`) hỗ trợ đầy đủ các tính năng: Đăng ký tài khoản mới (Họ tên, SĐT, Email, Mật khẩu), Đăng nhập an toàn, Xem thông tin tài khoản, và Đăng xuất 1 chạm.
> - **Thanh 3 gạch ngang (Hamburger Menu)**: Đặt tại vị trí trực quan trên Header (cả máy tính và di động). Khi nhấn sẽ mở Slide-over Drawer chứa: Trạng thái tài khoản người dùng (nút Đăng nhập/Đăng ký khi chưa đăng nhập, hoặc Thẻ thành viên kèm nút Đăng xuất khi đã đăng nhập) và các liên kết chuyển hướng nhanh (Trang chủ, Sản phẩm, Giới thiệu, Liên hệ, Sổ tay, Tra cứu đơn).
> - **Bố cục Trang chủ**: Sắp xếp logic theo hành trình người dùng: Header (thanh 3 gạch, tìm kiếm, giỏ hàng) → Hero Banner → Phân mục Giới Thiệu Vườn 3L Garden → Khu vực Tìm Kiếm & Bộ Sưu Tập Sản Phẩm → Phân mục Liên Hệ & Bản Đồ Showroom → Footer.

---

### 1. Overview & Core Concept

- **Mục tiêu**: Xây dựng một trang chủ chuẩn mực thương mại điện tử cây cảnh cao cấp, nơi khách hàng có thể khám phá sản phẩm, tìm kiếm tức thì, đọc câu chuyện giới thiệu vườn ươm, liên hệ tư vấn, đặt hàng qua giỏ hàng và quản lý tài khoản qua thanh menu 3 gạch.
- **Đối tượng**: Gia chủ, kiến trúc sư, nhân viên văn phòng và người yêu cây cảnh muốn tìm kiếm cây trồng nội thất, bonsai nghệ thuật với dịch vụ tư vấn và giao nhận chuyên nghiệp.

---

### 2. User Experience & Visual Design

- **Hệ thống điều hướng & Thanh 3 gạch ngang**:
  - Biểu tượng 3 gạch ngang (`Menu` icon) đặt trên Header cạnh Logo hoặc góc tiện ích.
  - Khi bấm, mở ngăn kéo sành điệu với hiệu ứng làm mờ nền (backdrop blur).
  - Trạng thái chưa đăng nhập: Hiển thị lời chào thân thiện + 2 nút nổi bật `Đăng Nhập` & `Đăng Ký`.
  - Trạng thái đã đăng nhập: Hiển thị Avatar chữ cái đầu, Tên thành viên, Email/SĐT, Danh sách đơn đã mua và nút `Đăng Xuất`.
- **Khu vực Tìm Kiếm Sản Phẩm**:
  - Thanh tìm kiếm sản phẩm trực tiếp với gợi ý tức thì (theo tên cây, dáng bonsai, tác dụng lọc không khí, bản mệnh phong thủy).
- **Phân mục Giới Thiệu (About 3L Garden)**:
  - Câu chuyện khởi nguồn từ vườn ươm Hải Phòng (Số 11 đường số 10, Phường Lưu Kiếm).
  - Triết lý chọn cây thuần khí hậu, giá thể vi sinh hữu cơ và chậu gốm sa sành thủ công Bát Tràng.
  - Các chỉ số cam kết: 100% cây thuần khí hậu, bảo hành sống khỏe 30 ngày, đổi trả tận nơi.
- **Phân mục Liên Hệ (Contact & Support)**:
  - Form liên hệ nhanh: Họ tên, Số điện thoại, Nội dung cần tư vấn cây cảnh / gửi ảnh cây bệnh.
  - Thông tin showroom thực tế: Địa chỉ Hải Phòng, Hotline 1900 8829, Email `vuon@3lgarden.vn`.
  - Hộp thông tin giờ mở cửa và hỗ trợ trực tuyến 24/7.
- **Phân mục Sản Phẩm & Giỏ Hàng**:
  - Danh mục Bonsai, Cây trong nhà, Cây phong thủy, Chậu phụ kiện.
  - Giỏ hàng trượt mượt mà với tính năng tính tổng tiền, mã giảm giá và thanh toán online.

---

### 3. Key Product Decisions & Trade-Offs

- **Hệ thống Quản lý Người dùng (Auth)**:
  - *Lựa chọn*: Xây dựng `AuthContext` quản lý người dùng với lưu trữ trạng thái đăng nhập tự động vào `localStorage`.
  - *Lý do*: Đảm bảo hoạt động tức thì, không bị chặn bởi các rào cản kết nối server, khách hàng có thể trải nghiệm toàn bộ quy trình tạo tài khoản, đăng nhập, tự động điền thông tin khi thanh toán đơn hàng và đăng xuất an toàn.
- **Menu 3 Gạch Ngang (Hamburger Drawer)**:
  - *Lựa chọn*: Tích hợp cả trên thanh Header cho máy tính (desktop) và thanh điện thoại (mobile).
  - *Lý do*: Đáp ứng chính xác yêu cầu của người dùng, mang lại giao diện tinh gọn, thoáng đãng chuẩn phong cách tối giản hiện đại.

---

### 4. Technical Architecture & Data Strategy

```
┌────────────────────────────────────────────────────────────────────────┐
│                              App.tsx                                   │
│  ┌─────────────────────────┐  ┌─────────────────────────────────────┐  │
│  │       CartProvider      │  │             AuthProvider            │  │
│  └────────────┬────────────┘  └──────────────────┬──────────────────┘  │
│               │                                  │                     │
│               ▼                                  ▼                     │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ Header (Logo 3L Garden · Tìm Kiếm · Giỏ Hàng · Nút Menu 3 Gạch) │  │
│  └───────────────────────────────────┬──────────────────────────────┘  │
│                                      │                                 │
│  ┌───────────────────────────────────┴──────────────────────────────┐  │
│  │ 1. Hero Campaign Banner                                          │  │
│  │ 2. Giới Thiệu (About 3L Garden & Story)                          │  │
│  │ 3. Tìm Kiếm & Bộ Sưu Tập Sản Phẩm (Product Catalog + Filters)    │  │
│  │ 4. Tiện Ích Trực Tiếp (Voucher, Tra Cứu Đơn, Bác Sĩ Cây, VietQR)│  │
│  │ 5. Liên Hệ (Contact Form & Showroom Hải Phòng)                   │  │
│  │ 6. Footer                                                        │  │
│  └───────────────────────────────────┬──────────────────────────────┘  │
│                                      │                                 │
│  ┌───────────────────────────────────┴──────────────────────────────┐  │
│  │ Modals & Drawers:                                                │  │
│  │ - Menu 3 Gạch Drawer (Đăng ký, Đăng nhập, Đăng xuất, Điều hướng) │  │
│  │ - AuthModal (Form Đăng nhập / Đăng ký tài khoản)                 │  │
│  │ - CartDrawer (Giỏ hàng & Khuyến mãi)                             │  │
│  │ - CheckoutModal (Thanh toán trực tuyến VietQR/MoMo/Thẻ/COD)      │  │
│  │ - ProductModal (Chi tiết sản phẩm)                               │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

- **Các thành phần mới & cập nhật**:
  1. `src/context/AuthContext.tsx`: Quản lý state tài khoản người dùng (`currentUser`, `login`, `register`, `logout`).
  2. `src/components/AuthModal.tsx`: Hộp thoại tương tác Đăng nhập & Đăng ký tài khoản với form nhập thông tin, kiểm tra tính hợp lệ và thông báo trực quan.
  3. `src/components/MenuDrawer.tsx`: Thanh menu 3 gạch ngang slide-over chứa thông tin người dùng, nút Đăng nhập / Đăng ký / Đăng xuất và các liên kết phân mục.
  4. `src/components/AboutSection.tsx`: Phân mục Giới thiệu câu chuyện vườn 3L Garden, nghệ nhân bonsai và quy chuẩn cây thuần khí hậu.
  5. `src/components/ContactSection.tsx`: Phân mục Liên hệ với form gửi phản hồi/tư vấn, số hotline 1900 8829 và địa chỉ showroom Hải Phòng.
  6. `src/components/Header.tsx`: Bổ sung nút 3 gạch ngang cạnh giỏ hàng và tích hợp trạng thái tài khoản.
  7. `src/App.tsx`: Tích hợp các phân mục vào mạch trang chủ hoàn chỉnh.
