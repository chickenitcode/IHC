# 🔧 Test Encoding/Decoding Fix

## 🐛 **Vấn đề đã được sửa:**

### **❌ Lỗi cũ:**
- Tên "Mai Tấn Giáp" hiển thị thành "Mai+Tấn+Giáp"
- Tất cả khoảng trắng bị thay thế bằng dấu `+`
- Nguyên nhân: URL encoding không được decode đúng cách

### **✅ Giải pháp:**
1. **Frontend**: Sử dụng `encodeURIComponent()` thay vì `URLSearchParams`
2. **Backend**: Decode đúng cách và thay thế `+` thành khoảng trắng

## 🧪 **Test Encoding/Decoding:**

### **Test 1: Frontend Encoding**
```javascript
// Test trong browser console
const testData = {
  fullName: 'Mai Tấn Giáp',
  school: 'Đại học Khoa học Tự nhiên',
  faculty: 'Khoa Công nghệ Thông tin',
  studentId: '22xxxxxx',
  phone: '0123456789',
  email: 'test@example.com',
  interviewLocation: 'linh-trung',
  selfIntro: 'Tôi là sinh viên năm 3',
  motivation: 'Muốn tham gia CLB để học hỏi'
};

// Test encoding function
function formDataToFormEncoded(formData) {
  const params = [];
  
  Object.entries(formData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      const encodedKey = encodeURIComponent(key);
      const encodedValue = encodeURIComponent(String(value));
      params.push(`${encodedKey}=${encodedValue}`);
    }
  });
  
  return params.join('&');
}

console.log('Encoded data:', formDataToFormEncoded(testData));
```

### **Test 2: Backend Decoding**
```javascript
// Test trong Google Apps Script
function testDecoding() {
  const testEncoded = 'fullName=Mai%20T%E1%BA%A5n%20Gi%C3%A1p&school=%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Khoa%20h%E1%BB%8Dc%20T%E1%BB%B1%20nhi%C3%AAn';
  
  const mockEvent = {
    postData: {
      type: 'application/x-www-form-urlencoded',
      contents: testEncoded
    }
  };
  
  const result = parseRequestData(mockEvent);
  console.log('Decoded data:', result);
  
  // Should show: { fullName: 'Mai Tấn Giáp', school: 'Đại học Khoa học Tự nhiên' }
}
```

## 🔄 **Cập nhật Google Apps Script:**

### **Bước 1: Cập nhật code**
1. Copy code mới từ `FIXED_GOOGLE_APPS_SCRIPT.gs`
2. Paste vào Google Apps Script
3. Lưu lại

### **Bước 2: Test function**
1. Chọn function `testScript`
2. Click "Run"
3. Kiểm tra kết quả trong sheet

### **Bước 3: Test form thực tế**
1. Điền form với tên có dấu và khoảng trắng
2. Submit form
3. Kiểm tra Google Sheet

## 📋 **Test Cases:**

### **✅ Test Cases cần pass:**
- [ ] "Mai Tấn Giáp" → "Mai Tấn Giáp" (không có dấu +)
- [ ] "Đại học Khoa học Tự nhiên" → "Đại học Khoa học Tự nhiên"
- [ ] "Khoa Công nghệ Thông tin" → "Khoa Công nghệ Thông tin"
- [ ] Textarea với nhiều dòng → Giữ nguyên format
- [ ] Ký tự đặc biệt: @#$%^&*() → Giữ nguyên

### **🔍 Kiểm tra trong Google Sheet:**
1. Mở Google Sheet
2. Tìm tab "Responses"
3. Kiểm tra cột "Họ và tên"
4. Đảm bảo không có dấu `+` thay thế khoảng trắng

## 🚨 **Nếu vẫn có lỗi:**

### **Debug Frontend:**
```javascript
// Kiểm tra data trước khi gửi
console.log('Form data before encoding:', formData);
console.log('Encoded data:', formEncodedData);
```

### **Debug Backend:**
```javascript
// Trong Google Apps Script
console.log('Raw postData:', e.postData.contents);
console.log('Parsed data:', parseRequestData(e));
```

### **Kiểm tra Network tab:**
1. Mở Developer Tools > Network
2. Submit form
3. Tìm request đến Google Apps Script
4. Kiểm tra Request payload

## 🎯 **Kết quả mong đợi:**

✅ **Trước khi sửa:**
```
fullName=Mai+T%E1%BA%A5n+Gi%C3%A1p
```

✅ **Sau khi sửa:**
```
fullName=Mai%20T%E1%BA%A5n%20Gi%C3%A1p
```

✅ **Kết quả trong Google Sheet:**
```
Mai Tấn Giáp
```

Bây giờ tên và các thông tin có khoảng trắng sẽ hiển thị đúng! 🎉
