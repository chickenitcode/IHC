# 🖼️ Template thêm hình ảnh mới

## 📋 Checklist trước khi thêm hình ảnh

### **1. Chuẩn bị hình ảnh**
- [ ] **Kích thước** đúng theo yêu cầu
- [ ] **Dung lượng** trong giới hạn cho phép
- [ ] **Định dạng** phù hợp (JPG/PNG/SVG)
- [ ] **Chất lượng** tốt, không bị mờ

### **2. Đặt tên file**
- [ ] **Tên file** theo quy tắc kebab-case
- [ ] **Mô tả rõ ràng** nội dung hình ảnh
- [ ] **Không dùng** ký tự đặc biệt
- [ ] **Không dùng** dấu cách

### **3. Chọn thư mục phù hợp**
- [ ] **hero/** - Ảnh chính landing page
- [ ] **about/** - Ảnh giới thiệu
- [ ] **team/** - Ảnh thành viên
- [ ] **activities/** - Ảnh hoạt động
- [ ] **icons/** - Icons và graphics
- [ ] **logo/** - Logo chính của CLB
- [ ] **backgrounds/** - Ảnh nền

## 🎯 Template cho từng loại hình ảnh

### **Hero Images**
```
File: hero/hero-main.jpg
Kích thước: 1920x1080px
Dung lượng: < 500KB
Định dạng: JPG
Alt text: "CLB Healing IHC - Không gian thiền và chữa lành"
```

### **About Images**
```
File: about/su-menh-min.png
Kích thước: 800x600px
Dung lượng: < 300KB
Định dạng: PNG
Alt text: "Sứ mệnh CLB Healing IHC - Không gian thiền và chữa lành cho sinh viên"
```

```
File: about/tam-nhin-min.png
Kích thước: 800x600px
Dung lượng: < 300KB
Định dạng: PNG
Alt text: "Tầm nhìn CLB Healing IHC - Hệ sinh thái thiền chữa lành trong môi trường đại học"
```

### **Team Images**
```
File: team/member-1.jpg
Kích thước: 400x400px
Dung lượng: < 200KB
Định dạng: JPG
Alt text: "Nguyễn Văn A - Thành viên CLB Healing IHC"
```

### **Activity Images**
```
File: activities/workshop-1.jpg
Kích thước: 600x400px
Dung lượng: < 400KB
Định dạng: JPG
Alt text: "Workshop thiền định - CLB Healing IHC"
```

### **Icons**
```
File: icons/meditation-icon.svg
Kích thước: 64x64px
Dung lượng: < 100KB
Định dạng: SVG
Alt text: "Icon thiền định"
```

### **Logo**
```
File: logo/logo.png
Kích thước: 200x200px đến 400x400px
Dung lượng: < 300KB
Định dạng: PNG
Alt text: "CLB Healing IHC Logo"
```

### **Logo Hội sinh viên**
```
File: logo/logo-hsv.png
Kích thước: 200x200px đến 400x400px
Dung lượng: < 300KB
Định dạng: PNG
Alt text: "Hội Sinh Viên Việt Nam Logo"
```

### **Backgrounds**
```
File: backgrounds/pattern-1.jpg
Kích thước: 1920x1080px
Dung lượng: < 800KB
Định dạng: JPG
Alt text: "Pattern nền cho section"
```

## 🔧 Cách sử dụng trong code

### **React Component**
```jsx
<img 
  src="/assets/images/about/mission.jpg" 
  alt="Sứ mệnh CLB Healing IHC - Không gian thiền và chữa lành cho sinh viên"
  className="w-full h-auto rounded-lg shadow-lg"
  loading="lazy"
/>
```

### **CSS Background**
```css
.hero-section {
  background-image: url('/assets/images/hero/hero-main.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
```

### **Responsive Image**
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
    className="w-full h-auto"
  />
</picture>
```

## 📝 Ghi chú quan trọng

1. **Luôn backup** file gốc trước khi optimize
2. **Test responsive** trên mobile và desktop
3. **Kiểm tra hiệu suất** sau khi thêm hình ảnh
4. **Sử dụng alt text** mô tả rõ ràng
5. **Optimize dung lượng** để tải nhanh

## 🛠️ Công cụ hỗ trợ

### **Online Optimization:**
- TinyPNG: https://tinypng.com/
- Squoosh: https://squoosh.app/
- Compressor.io: https://compressor.io/

### **Resize Images:**
- Canva: https://canva.com/
- GIMP: https://gimp.org/
- Photoshop: https://adobe.com/photoshop

### **Convert Formats:**
- CloudConvert: https://cloudconvert.com/
- Convertio: https://convertio.co/

## ✅ Checklist hoàn thành

- [ ] Hình ảnh đã được resize đúng kích thước
- [ ] Dung lượng file trong giới hạn cho phép
- [ ] Tên file theo quy tắc đặt tên
- [ ] Đặt vào thư mục phù hợp
- [ ] Alt text mô tả rõ ràng
- [ ] Test responsive trên mobile
- [ ] Kiểm tra hiệu suất tải trang
- [ ] Backup file gốc

---

**Lưu ý:** Luôn tham khảo [IMAGE_GUIDE.md](./IMAGE_GUIDE.md) để biết thêm chi tiết!
