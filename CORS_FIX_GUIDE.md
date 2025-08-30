# 🔧 Hướng dẫn khắc phục lỗi CORS (5173)

## 🚨 **Lỗi 5173 thường gặp:**

### **Nguyên nhân:**
1. **CORS Policy**: Google Apps Script chặn request từ domain khác
2. **Script chưa được deploy đúng cách**
3. **URL không đúng hoặc script bị lỗi**

## 🔧 **Bước 1: Cập nhật Google Apps Script**

### **Thay thế toàn bộ code trong Google Apps Script:**

```javascript
function doPost(e) {
  // Add CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  try {
    // Handle preflight OPTIONS request
    if (e.parameter.method === 'OPTIONS') {
      return ContentService
        .createTextOutput('')
        .setMimeType(ContentService.MimeType.TEXT)
        .setHeaders(headers);
    }

    // Parse JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Validate required fields
    const required = ['fullName', 'school', 'faculty', 'studentId', 'phone', 'email', 'interviewLocation'];
    for (const field of required) {
      if (!data[field] || data[field].trim() === '') {
        throw new Error(`Trường ${field} là bắt buộc`);
      }
    }
    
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
    
    // Return success response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        message: 'Đăng ký thành công!' 
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
      
  } catch (error) {
    console.error('Error in doPost:', error);
    
    // Return error response with CORS headers
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        message: 'Có lỗi xảy ra: ' + error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders(headers);
  }
}

// Handle GET requests (for testing)
function doGet(e) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };

  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: 'OK', 
      message: 'CLB Healing IHC Form Handler is running' 
    }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}

// Test function to verify script is working
function testScript() {
  const testData = {
    fullName: 'Test User',
    school: 'Test School',
    faculty: 'Test Faculty',
    studentId: '123456789',
    phone: '0123456789',
    email: 'test@example.com',
    interviewLocation: 'online'
  };
  
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const timestamp = new Date();
    
    const rowData = [
      timestamp,
      testData.fullName,
      testData.school,
      testData.faculty,
      testData.studentId,
      testData.phone,
      testData.email,
      '', // facebook
      '', // gender
      '', // birthDate
      '', // hometown
      '', // selfIntro
      '', // motivation
      '', // leadership
      testData.interviewLocation
    ];
    
    sheet.appendRow(rowData);
    console.log('Test successful - data added to sheet');
    return true;
  } catch (error) {
    console.error('Test failed:', error);
    return false;
  }
}
```

## 🔄 **Bước 2: Redeploy Script**

1. **Trong Google Apps Script:**
   - Click "Deploy" > "Manage deployments"
   - Click "Edit" (biểu tượng bút chì) trên deployment hiện tại
   - Click "New version"
   - Set "Execute as": "Me"
   - Set "Who has access": "Anyone"
   - Click "Deploy"

2. **Lấy URL mới:**
   - Copy URL mới được tạo ra
   - Cập nhật trong file `src/utils/googleForm.ts`

## 🧪 **Bước 3: Test Script**

### **Test trong Google Apps Script:**
1. Mở Google Apps Script
2. Chọn function `testScript`
3. Click "Run"
4. Kiểm tra logs để xem có lỗi không

### **Test từ browser:**
1. Mở Developer Tools (F12)
2. Vào tab Console
3. Chạy lệnh test:
```javascript
// Test GET request
fetch('YOUR_SCRIPT_URL')
  .then(response => response.json())
  .then(data => console.log('GET test:', data))
  .catch(error => console.error('GET test failed:', error));
```

## 🔍 **Bước 4: Debug trong Browser**

### **Kiểm tra Network tab:**
1. Mở Developer Tools > Network
2. Submit form
3. Tìm request đến Google Apps Script
4. Kiểm tra:
   - **Status code**: 200 = OK, 403 = Forbidden, 500 = Server Error
   - **Response**: Xem có lỗi gì không
   - **Headers**: Kiểm tra CORS headers

### **Kiểm tra Console:**
- Xem có lỗi JavaScript nào không
- Kiểm tra logs từ `submitToGoogleSheets` function

## 🛠️ **Bước 5: Alternative Solutions**

### **Nếu vẫn lỗi CORS, thử:**

1. **Sử dụng JSONP (không khuyến nghị cho production):**
```javascript
// Thay đổi method từ POST sang GET
const url = `${GOOGLE_APPS_SCRIPT_URL}?data=${encodeURIComponent(JSON.stringify(formData))}`;
```

2. **Sử dụng proxy server:**
```javascript
// Sử dụng CORS proxy
const PROXY_URL = 'https://cors-anywhere.herokuapp.com/';
const response = await fetch(PROXY_URL + GOOGLE_APPS_SCRIPT_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

3. **Sử dụng Google Forms API (advanced):**
- Cần setup Google Cloud Project
- Phức tạp hơn nhưng ổn định hơn

## 📋 **Checklist khắc phục:**

- [ ] Google Apps Script đã được cập nhật với CORS headers
- [ ] Script đã được redeploy với quyền "Anyone"
- [ ] URL trong code đã được cập nhật
- [ ] Google Sheet đã được tạo và có quyền ghi
- [ ] Test function chạy thành công
- [ ] Network tab không có lỗi CORS
- [ ] Console không có lỗi JavaScript

## 🆘 **Nếu vẫn lỗi:**

1. **Kiểm tra Google Apps Script logs:**
   - Mở Google Apps Script
   - Click "Executions" trong menu bên trái
   - Xem logs của lần chạy gần nhất

2. **Kiểm tra Google Sheet permissions:**
   - Đảm bảo script có quyền truy cập sheet
   - Thử tạo sheet mới và test

3. **Contact support:**
   - Chia sẻ error message cụ thể
   - Screenshot của Network tab
   - Logs từ Google Apps Script
