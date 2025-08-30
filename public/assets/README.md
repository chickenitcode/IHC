# 📁 Assets Directory

Thư mục này chứa tất cả tài nguyên tĩnh của dự án CLB Healing IHC landing page.

## 📂 Cấu trúc thư mục

```
assets/
└── images/
    ├── hero/           # Ảnh hero section
    ├── about/          # Ảnh giới thiệu
    ├── team/           # Ảnh thành viên
    ├── activities/     # Ảnh hoạt động
    ├── icons/          # Icons và graphics
    ├── logo/           # Logo chính của CLB
    └── backgrounds/    # Ảnh nền
```

## 🎯 Mục đích từng thư mục

### `hero/`
- Ảnh chính của landing page
- Kích thước: 1920x1080px
- Dung lượng: < 500KB

### `about/`
- Ảnh cho section "Giới thiệu"
- Kích thước: 800x600px
- Dung lượng: < 300KB
- Định dạng: PNG, JPG

### `team/`
- Ảnh đại diện thành viên
- Kích thước: 400x400px (hình vuông)
- Dung lượng: < 200KB

### `activities/`
- Ảnh các hoạt động của CLB
- Kích thước: 600x400px
- Dung lượng: < 400KB

### `icons/`
- Icons và graphics nhỏ
- Kích thước: 64x64px đến 256x256px
- Dung lượng: < 100KB
- Định dạng: SVG (ưu tiên), PNG

### `logo/`
- Logo chính của CLB Healing IHC
- Logo Hội Sinh Viên Việt Nam
- Kích thước: 200x200px đến 400x400px
- Dung lượng: < 300KB
- Định dạng: PNG, SVG

### `backgrounds/`
- Ảnh nền cho các section
- Kích thước: 1920x1080px
- Dung lượng: < 800KB

## 📋 Quy tắc đặt tên

- Sử dụng kebab-case: `hero-main.jpg`
- Mô tả rõ ràng: `mission-about.jpg`
- Không dùng ký tự đặc biệt
- Không dùng dấu cách

## 🔗 Cách sử dụng

```jsx
// Trong React component
<img src="/assets/images/hero/hero-main.jpg" alt="CLB Healing IHC" />
<img src="/assets/images/about/su-menh-min.png" alt="Sứ mệnh CLB Healing IHC" />
<img src="/assets/images/about/tam-nhin-min.png" alt="Tầm nhìn CLB Healing IHC" />

// Logo
<img src="/assets/images/logo/logo.png" alt="CLB Healing IHC Logo" />
<img src="/assets/images/logo/logo-hsv.png" alt="Hội Sinh Viên Việt Nam Logo" />

// Trong CSS
background-image: url('/assets/images/backgrounds/pattern-1.jpg');
```

## 📖 Xem thêm

Chi tiết hơn tại: [IMAGE_GUIDE.md](../../IMAGE_GUIDE.md)
