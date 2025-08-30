# 🔧 Hướng dẫn cập nhật Google Apps Script (Đã sửa lỗi)

## ✅ **Các lỗi đã được sửa:**

### **❌ Lỗi cũ:**
- `.setHeaders(headers)` không tồn tại → **Đã loại bỏ**
- Xử lý preflight sai → **Đã sửa bằng form-encoded data**
- `JSON.parse()` lỗi với form-encoded → **Đã thêm parser linh hoạt**
- `.trim()` lỗi với non-string → **Đã thêm `safeTrim()`**
- `getActiveSheet()` không ổn định → **Đã dùng `getSheetByName('Responses')`**
- Code lặp lại → **Đã thêm helper functions**
- Timestamp không nhất quán → **Đã format theo Vietnam timezone**

### **✅ Cải tiến mới:**
- **Hỗ trợ cả JSON và form-encoded data**
- **Tránh CORS preflight** bằng form-encoded
- **Auto tạo sheet** nếu chưa có
- **Validation chi tiết** với error messages rõ ràng
- **Timezone Vietnam** cho timestamp
- **Error handling** tốt hơn
- **Test functions** để debug

## 🔄 **Bước 1: Cập nhật Google Apps Script**

1. **Mở Google Apps Script:**
   - Truy cập [script.google.com](https://script.google.com)
   - Tìm project của bạn

2. **Thay thế toàn bộ code:**
   - Copy toàn bộ code từ file `FIXED_GOOGLE_APPS_SCRIPT.gs`
   - Paste vào Google Apps Script editor
   - Lưu lại (Ctrl+S)

## 🔄 **Bước 2: Redeploy Script**

1. **Deploy mới:**
   - Click "Deploy" > "Manage deployments"
   - Click "Edit" (biểu tượng bút chì)
   - Click "New version"
   - Set "Execute as": "Me"
   - Set "Who has access": "Anyone"
   - Click "Deploy"

2. **Lấy URL mới:**
   - Copy URL mới được tạo ra
   - Cập nhật trong file `src/utils/googleForm.ts`

## 🧪 **Bước 3: Test Script**

### **Test trong Google Apps Script:**
1. Chọn function `testScript`
2. Click "Run"
3. Kiểm tra logs và sheet

### **Test từ browser:**
```javascript
// Test GET request (health check)
fetch('YOUR_SCRIPT_URL')
  .then(response => response.json())
  .then(data => console.log('Health check:', data))
  .catch(error => console.error('Health check failed:', error));
```

## 📊 **Bước 4: Kiểm tra Google Sheet**

1. **Mở Google Sheet:**
   - Sheet sẽ tự động tạo tab "Responses"
   - Headers đã được setup sẵn

2. **Cấu trúc dữ liệu:**
   ```
   A: Timestamp (Vietnam timezone)
   B: Họ và tên
   C: Tên trường
   D: Khoa
   E: Mã số sinh viên
   F: Số điện thoại
   G: Email liên hệ
   H: Link Facebook
   I: Giới tính
   J: Ngày sinh
   K: Quê quán
   L: Giới thiệu bản thân
   M: Lý do tham gia
   N: Vai trò mong muốn
   O: Cơ sở phỏng vấn
   ```

## 🚀 **Bước 5: Test Form**

1. **Chạy dự án:**
   ```bash
   cd project
   npm run dev
   ```

2. **Test form:**
   - Điền đầy đủ thông tin
   - Submit form
   - Kiểm tra Google Sheet
   - Kiểm tra console logs

## 🔍 **Debug nếu có lỗi:**

### **Kiểm tra Network tab:**
- Status code: 200 = OK
- Request payload: form-encoded data
- Response: JSON với success/error

### **Kiểm tra Console:**
- Logs từ `submitToGoogleSheets`
- Error messages chi tiết

### **Kiểm tra Google Apps Script logs:**
- Mở Google Apps Script
- Click "Executions"
- Xem logs của lần chạy gần nhất

## 🎯 **Kết quả mong đợi:**

✅ **Form submit thành công:**
```json
{
  "success": true,
  "message": "Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.",
  "timestamp": "2024-01-15 14:30:25"
}
```

✅ **Dữ liệu được lưu vào Google Sheet:**
- Timestamp theo giờ Việt Nam
- Tất cả fields được validate
- Sheet tự động tạo nếu chưa có

✅ **Không còn lỗi CORS:**
- Sử dụng form-encoded data
- Không cần CORS headers
- Hoạt động ổn định

## 🛠️ **Tính năng bổ sung:**

### **Health Check:**
```javascript
// Kiểm tra script có hoạt động không
fetch('YOUR_SCRIPT_URL')
  .then(response => response.json())
  .then(data => console.log('Status:', data.status));
```

### **Cleanup Function:**
```javascript
// Dọn dẹp dữ liệu cũ (giữ 1000 submissions gần nhất)
function cleanupOldSubmissions() {
  // Chạy trong Google Apps Script
}
```

## 📋 **Checklist hoàn thành:**

- [ ] Google Apps Script đã được cập nhật với code mới
- [ ] Script đã được redeploy với quyền "Anyone"
- [ ] URL trong `googleForm.ts` đã được cập nhật
- [ ] Test function chạy thành công
- [ ] Form submit thành công
- [ ] Dữ liệu được lưu vào Google Sheet
- [ ] Không có lỗi CORS
- [ ] Timestamp hiển thị đúng giờ Việt Nam

## 🆘 **Nếu vẫn gặp vấn đề:**

1. **Kiểm tra URL deployment** có đúng không
2. **Kiểm tra Google Sheet permissions**
3. **Chạy test function** trong Google Apps Script
4. **Xem logs** trong Google Apps Script Executions
5. **Kiểm tra Network tab** trong browser Developer Tools

Bây giờ form của bạn sẽ hoạt động ổn định và không còn lỗi CORS! 🎉
