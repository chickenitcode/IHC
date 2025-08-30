# 🖼️ Hướng dẫn tổ chức và sử dụng hình ảnh

## 📁 **Cấu trúc thư mục hình ảnh**

```
project/
├── public/
│   └── assets/
│       └── images/
│           ├── hero/           # Ảnh hero section
│           ├── about/          # Ảnh giới thiệu
│           ├── team/           # Ảnh thành viên
│           ├── activities/     # Ảnh hoạt động
│           ├── icons/          # Icons và logos
│           ├── logo/           # Logo chính của CLB
│           └── backgrounds/    # Ảnh nền
```

## 🎯 **Chi tiết từng thư mục**

### **1. 📸 `hero/` - Ảnh Hero Section**
**Mục đích:** Ảnh chính của landing page
**Kích thước khuyến nghị:** 1920x1080px hoặc 1440x900px
**Định dạng:** JPG, PNG, WebP
**Dung lượng:** < 500KB

**Files cần có:**
```
hero/
├── hero-main.jpg          # Ảnh hero chính
├── hero-mobile.jpg        # Ảnh hero cho mobile (tùy chọn)
└── hero-overlay.png       # Overlay cho hero (tùy chọn)
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/hero/hero-main.jpg" alt="CLB Healing IHC" />
```

### **2. 📖 `about/` - Ảnh Giới thiệu**
**Mục đích:** Ảnh cho section "Giới thiệu"
**Kích thước khuyến nghị:** 800x600px
**Định dạng:** JPG, PNG
**Dung lượng:** < 300KB

**Files cần có:**
```
about/
├── su-menh-min.png        # Ảnh sứ mệnh
├── tam-nhin-min.png       # Ảnh tầm nhìn
├── meditation.jpg         # Ảnh thiền
├── healing.jpg            # Ảnh chữa lành
└── community.jpg          # Ảnh cộng đồng
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/about/su-menh-min.png" alt="Sứ mệnh CLB Healing IHC" />
<img src="/assets/images/about/tam-nhin-min.png" alt="Tầm nhìn CLB Healing IHC" />
```

### **3. 👥 `team/` - Ảnh Thành viên**
**Mục đích:** Ảnh đại diện thành viên
**Kích thước khuyến nghị:** 400x400px (hình vuông)
**Định dạng:** JPG, PNG
**Dung lượng:** < 200KB

**Files cần có:**
```
team/
├── member-1.jpg           # Thành viên 1
├── member-2.jpg           # Thành viên 2
├── member-3.jpg           # Thành viên 3
├── member-4.jpg           # Thành viên 4
├── member-5.jpg           # Thành viên 5
└── team-group.jpg         # Ảnh nhóm (tùy chọn)
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/team/member-1.jpg" alt="Nguyễn Văn A" />
```

### **4. 🎉 `activities/` - Ảnh Hoạt động**
**Mục đích:** Ảnh các hoạt động của CLB
**Kích thước khuyến nghị:** 600x400px
**Định dạng:** JPG, PNG
**Dung lượng:** < 400KB

**Files cần có:**
```
activities/
├── workshop-1.jpg         # Workshop thiền
├── workshop-2.jpg         # Workshop chữa lành
├── event-1.jpg            # Sự kiện 1
├── event-2.jpg            # Sự kiện 2
├── meditation-session.jpg # Buổi thiền
└── group-activity.jpg     # Hoạt động nhóm
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/activities/workshop-1.jpg" alt="Workshop thiền" />
```

### **5. 🎨 `icons/` - Icons và Graphics**
**Mục đích:** Icons và graphics nhỏ
**Kích thước khuyến nghị:** 64x64px đến 256x256px
**Định dạng:** SVG, PNG (transparent)
**Dung lượng:** < 100KB

**Files cần có:**
```
icons/
├── meditation-icon.svg    # Icon thiền
├── healing-icon.svg       # Icon chữa lành
├── community-icon.svg     # Icon cộng đồng
├── arrow-right.svg        # Icon mũi tên
└── heart-icon.svg         # Icon trái tim
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/icons/meditation-icon.svg" alt="Icon thiền" />
```

### **6. 🏷️ `logo/` - Logo chính**
**Mục đích:** Logo chính của CLB Healing IHC
**Kích thước khuyến nghị:** 200x200px đến 400x400px
**Định dạng:** PNG, SVG
**Dung lượng:** < 300KB

**Files cần có:**
```
logo/
├── logo.png               # Logo chính CLB
├── logo-hsv.png           # Logo Hội Sinh Viên Việt Nam
├── logo-white.png         # Logo trắng (cho dark background)
├── logo-black.png         # Logo đen (cho light background)
└── logo.svg               # Logo vector (tùy chọn)
```

**Cách sử dụng trong code:**
```jsx
<img src="/assets/images/logo/logo.png" alt="CLB Healing IHC Logo" />
<img src="/assets/images/logo/logo-hsv.png" alt="Hội Sinh Viên Việt Nam Logo" />
```

### **7. 🖼️ `backgrounds/` - Ảnh nền**
**Mục đích:** Ảnh nền cho các section
**Kích thước khuyến nghị:** 1920x1080px
**Định dạng:** JPG, PNG
**Dung lượng:** < 800KB

**Files cần có:**
```
backgrounds/
├── pattern-1.jpg          # Pattern nền 1
├── pattern-2.jpg          # Pattern nền 2
├── gradient-bg.jpg        # Gradient background
├── texture-bg.jpg         # Texture background
└── overlay-bg.png         # Overlay background
```

**Cách sử dụng trong code:**
```css
background-image: url('/assets/images/backgrounds/pattern-1.jpg');
```

## 📋 **Quy tắc đặt tên file**

### **✅ Tên file tốt:**
- `hero-main.jpg`
- `mission-about.jpg`
- `member-1-team.jpg`
- `workshop-meditation.jpg`
- `logo-clb.svg`

### **❌ Tên file không tốt:**
- `IMG_001.jpg`
- `photo1.png`
- `image.jpg`
- `DSC_1234.JPG`

## 🎨 **Tiêu chuẩn hình ảnh**

### **📐 Kích thước khuyến nghị:**
- **Hero images:** 1920x1080px
- **Section images:** 800x600px
- **Team photos:** 400x400px
- **Activity images:** 600x400px
- **Icons:** 64x64px đến 256x256px
- **Logo:** 200x200px đến 400x400px
- **Backgrounds:** 1920x1080px

### **💾 Định dạng file:**
- **Photos:** JPG (cho ảnh thật), PNG (cho ảnh cần trong suốt)
- **Icons:** SVG (ưu tiên), PNG (fallback)
- **Backgrounds:** JPG (cho ảnh lớn), PNG (cho ảnh cần chất lượng cao)

### **📊 Dung lượng tối đa:**
- **Hero images:** 500KB
- **Section images:** 300KB
- **Team photos:** 200KB
- **Activity images:** 400KB
- **Icons:** 100KB
- **Logo:** 300KB
- **Backgrounds:** 800KB

## 🔧 **Cách thêm hình ảnh mới**

### **Bước 1: Chuẩn bị hình ảnh**
1. **Resize** hình ảnh theo kích thước khuyến nghị
2. **Optimize** dung lượng file
3. **Đặt tên** file theo quy tắc
4. **Chọn định dạng** phù hợp

### **Bước 2: Thêm vào thư mục**
```bash
# Copy hình ảnh vào thư mục phù hợp
cp your-image.jpg project/public/assets/images/about/mission.jpg
```

### **Bước 3: Sử dụng trong code**
```jsx
// Trong React component
<img 
  src="/assets/images/about/mission.jpg" 
  alt="Sứ mệnh CLB Healing IHC"
  className="w-full h-auto rounded-lg"
/>
```

## 🛠️ **Công cụ tối ưu hóa hình ảnh**

### **Online Tools:**
- **TinyPNG:** https://tinypng.com/
- **Squoosh:** https://squoosh.app/
- **Compressor.io:** https://compressor.io/

### **Desktop Apps:**
- **GIMP** (miễn phí)
- **Photoshop** (có phí)
- **Affinity Photo** (có phí)

### **Command Line:**
```bash
# Sử dụng ImageMagick
convert input.jpg -resize 800x600 output.jpg

# Sử dụng jpegoptim
jpegoptim --max=300 input.jpg
```

## 📱 **Responsive Images**

### **Sử dụng srcset:**
```jsx
<img 
  src="/assets/images/hero/hero-main.jpg"
  srcSet="/assets/images/hero/hero-mobile.jpg 768w,
          /assets/images/hero/hero-main.jpg 1200w"
  sizes="(max-width: 768px) 100vw, 1200px"
  alt="CLB Healing IHC"
/>
```

### **Sử dụng picture element:**
```jsx
<picture>
  <source 
    media="(max-width: 768px)" 
    srcSet="/assets/images/hero/hero-mobile.jpg" 
  />
  <source 
    media="(min-width: 769px)" 
    srcSet="/assets/images/hero/hero-main.jpg" 
  />
  <img 
    src="/assets/images/hero/hero-main.jpg" 
    alt="CLB Healing IHC" 
  />
</picture>
```

## 🎯 **Checklist khi thêm hình ảnh**

- [ ] **Kích thước** phù hợp với mục đích sử dụng
- [ ] **Dung lượng** trong giới hạn cho phép
- [ ] **Tên file** theo quy tắc đặt tên
- [ ] **Định dạng** phù hợp (JPG/PNG/SVG)
- [ ] **Alt text** mô tả rõ ràng
- [ ] **Responsive** cho mobile và desktop
- [ ] **Optimized** để tải nhanh
- [ ] **Backup** file gốc

## 🚀 **Lazy Loading**

### **Sử dụng loading="lazy":**
```jsx
<img 
  src="/assets/images/activities/workshop-1.jpg"
  alt="Workshop thiền"
  loading="lazy"
  className="w-full h-auto"
/>
```

### **Sử dụng Intersection Observer:**
```jsx
const [isLoaded, setIsLoaded] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setIsLoaded(true);
      }
    });
  });

  observer.observe(imageRef.current);
}, []);
```

## 📝 **Ghi chú quan trọng**

1. **Luôn sử dụng đường dẫn tương đối** từ thư mục `public/`
2. **Kiểm tra hiệu suất** sau khi thêm hình ảnh
3. **Test trên mobile** để đảm bảo responsive
4. **Backup file gốc** trước khi optimize
5. **Sử dụng CDN** cho production (nếu có)

Bây giờ bạn đã có cấu trúc hoàn chỉnh để tổ chức và sử dụng hình ảnh trong dự án! 🎉
