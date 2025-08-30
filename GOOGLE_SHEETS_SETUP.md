# 🚀 Hướng dẫn kết nối Form với Google Sheets

## 📋 **Bước 1: Tạo Google Sheet**

1. **Tạo Google Sheet mới:**
   - Truy cập [Google Sheets](https://sheets.google.com)
   - Tạo sheet mới với tên "CLB Healing IHC - Đăng ký thành viên"

2. **Thiết lập cột dữ liệu:**
   ```
   A1: Timestamp
   B1: Họ và tên
   C1: Tên trường
   D1: Khoa
   E1: Mã số sinh viên
   F1: Số điện thoại
   G1: Email liên hệ
   H1: Link Facebook
   I1: Giới tính
   J1: Ngày sinh
   K1: Quê quán
   L1: Giới thiệu bản thân
   M1: Lý do tham gia
   N1: Vai trò mong muốn
   O1: Cơ sở phỏng vấn
   ```

## 🔧 **Bước 2: Tạo Google Apps Script**

1. **Mở Google Apps Script:**
   - Truy cập [script.google.com](https://script.google.com)
   - Tạo project mới

2. **Thay thế code mặc định bằng code sau:**

```javascript
function doPost(e) {
  try {
    // Parse JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Create timestamp
    const timestamp = new Date();
    
         // Prepare row data
     const rowData = [
       timestamp,                    // Timestamp
       data.fullName || '',         // Họ và tên
       data.school || '',           // Tên trường
       data.faculty || '',          // Khoa
       data.studentId || '',        // Mã số sinh viên
       data.phone || '',            // Số điện thoại
       data.email || '',            // Email liên hệ
       data.facebook || '',         // Link Facebook
       data.gender || '',           // Giới tính
       data.birthDate || '',        // Ngày sinh
       data.hometown || '',         // Quê quán
       data.selfIntro || '',        // Giới thiệu bản thân
       data.motivation || '',       // Lý do tham gia
       data.leadership || '',       // Vai trò mong muốn
       data.interviewLocation || '' // Cơ sở phỏng vấn
     ];
    
    // Append data to the sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Đăng ký thành công!' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        message: 'Có lỗi xảy ra: ' + error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Add CORS headers for web requests
function doGet(e) {
  return ContentService
    .createTextOutput('CLB Healing IHC Form Handler')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

## 🌐 **Bước 3: Deploy Google Apps Script**

1. **Deploy script:**
   - Click "Deploy" > "New deployment"
   - Chọn "Web app"
   - Set "Execute as": "Me"
   - Set "Who has access": "Anyone"
   - Click "Deploy"

2. **Lấy URL:**
   - Copy URL được tạo ra
   - URL sẽ có dạng: `https://script.google.com/macros/s/.../exec`

## 🔗 **Bước 4: Cập nhật code trong dự án**

1. **Cập nhật file `src/utils/googleForm.ts`:**
   ```typescript
   const GOOGLE_APPS_SCRIPT_URL = 'YOUR_ACTUAL_SCRIPT_URL_HERE';
   ```

2. **Thay thế `YOUR_ACTUAL_SCRIPT_URL_HERE` bằng URL thực từ bước 3**

## ✅ **Bước 5: Test**

1. **Chạy dự án:**
   ```bash
   npm run dev
   ```

2. **Test form:**
   - Điền form và submit
   - Kiểm tra Google Sheet xem dữ liệu có được lưu không

## 🔒 **Bảo mật (Tùy chọn)**

### **Thêm validation trong Apps Script:**
```javascript
// Add this function to validate data
function validateData(data) {
  const required = ['fullName', 'school', 'faculty', 'studentId', 'phone', 'email', 'interviewLocation'];
  
  for (const field of required) {
    if (!data[field] || data[field].trim() === '') {
      throw new Error(`Trường ${field} là bắt buộc`);
    }
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    throw new Error('Email không hợp lệ');
  }
  
  // Validate phone number
  const phoneRegex = /^[0-9]{10,11}$/;
  if (!phoneRegex.test(data.phone.replace(/\s/g, ''))) {
    throw new Error('Số điện thoại không hợp lệ');
  }
  
  // Validate interview location
  const validLocations = ['linh-trung', 'nguyen-van-cu', 'online'];
  if (!validLocations.includes(data.interviewLocation)) {
    throw new Error('Cơ sở phỏng vấn không hợp lệ');
  }
}
```

### **Thêm rate limiting:**
```javascript
// Add rate limiting to prevent spam
function checkRateLimit(email) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  // Check last 24 hours
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recentSubmissions = data.filter(row => {
    return row[6] === email && new Date(row[0]) > oneDayAgo;
  });
  
  if (recentSubmissions.length >= 3) {
    throw new Error('Bạn đã đăng ký quá nhiều lần trong 24h qua');
  }
}
```

## 📧 **Thông báo Email (Tùy chọn)**

### **Gửi email xác nhận:**
```javascript
// Add email notification
function sendConfirmationEmail(data) {
  const subject = 'Xác nhận đăng ký CLB Healing IHC';
  const body = `
    Xin chào ${data.fullName},
    
    Cảm ơn bạn đã đăng ký tham gia CLB Healing IHC!
    
    Thông tin đăng ký:
    - Họ và tên: ${data.fullName}
    - Trường: ${data.school}
    - Khoa: ${data.faculty}
    - Email: ${data.email}
    
    Chúng tôi sẽ liên hệ với bạn sớm nhất!
    
    Trân trọng,
    Ban điều hành CLB Healing IHC
  `;
  
  GmailApp.sendEmail(data.email, subject, body);
}
```

## 🎯 **Kết quả**

Sau khi hoàn thành, form của bạn sẽ:
- ✅ Lưu dữ liệu vào Google Sheets
- ✅ Hiển thị thông báo thành công/thất bại
- ✅ Reset form sau khi submit thành công
- ✅ Có thể export dữ liệu từ Google Sheets
- ✅ Có thể chia sẻ quyền truy cập Google Sheets

## 🔧 **Troubleshooting**

**Lỗi CORS:**
- Đảm bảo đã set "Who has access" thành "Anyone"
- Kiểm tra URL deployment có đúng không

**Lỗi 403:**
- Kiểm tra quyền truy cập Google Sheet
- Đảm bảo script có quyền ghi vào sheet

**Dữ liệu không lưu:**
- Kiểm tra console browser để xem lỗi
- Kiểm tra Apps Script logs
- Đảm bảo tên cột trong sheet khớp với code
