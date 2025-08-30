/**
 * CLB Healing IHC Form Handler - Fixed Version
 * Handles form submissions from static website and appends to Google Sheets
 */

// Helper function to return JSON response
function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Helper function to safely convert to string and trim
function safeTrim(value) {
  return String(value || '').trim();
}

// Helper function to get or create the responses sheet
function getResponsesSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('Responses');
  
  if (!sheet) {
    // Create new sheet if it doesn't exist
    sheet = spreadsheet.insertSheet('Responses');
    
    // Set up headers
    const headers = [
      'Timestamp',
      'Họ và tên',
      'Tên trường', 
      'Khoa',
      'Mã số sinh viên',
      'Số điện thoại',
      'Email liên hệ',
      'Link Facebook',
      'Giới tính',
      'Ngày sinh',
      'Quê quán',
      'Giới thiệu bản thân',
      'Lý do tham gia',
      'Vai trò mong muốn',
      'Cơ sở phỏng vấn'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  
  return sheet;
}

// Parse request data (supports both JSON and form-encoded)
function parseRequestData(e) {
  const contentType = e.postData.type || '';
  
  if (contentType.includes('application/json')) {
    // Handle JSON data
    return JSON.parse(e.postData.contents);
  } else {
    // Handle form-encoded data (recommended for CORS)
    const formData = {};
    const params = e.postData.contents.split('&');
    
    for (const param of params) {
      const [key, value] = param.split('=');
      if (key && value !== undefined) {
        // Decode both key and value, and replace + with spaces
        const decodedKey = decodeURIComponent(key.replace(/\+/g, ' '));
        const decodedValue = decodeURIComponent(value.replace(/\+/g, ' '));
        formData[decodedKey] = decodedValue;
      }
    }
    
    return formData;
  }
}

// Validate required fields
function validateData(data) {
  const required = ['fullName', 'school', 'faculty', 'studentId', 'phone', 'email', 'interviewLocation'];
  const missing = [];
  
  for (const field of required) {
    if (!safeTrim(data[field])) {
      missing.push(field);
    }
  }
  
  if (missing.length > 0) {
    throw new Error(`Các trường bắt buộc chưa được điền: ${missing.join(', ')}`);
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(safeTrim(data.email))) {
    throw new Error('Email không hợp lệ');
  }
  
  // Validate phone number (Vietnamese format)
  const phoneRegex = /^[0-9]{10,11}$/;
  const cleanPhone = safeTrim(data.phone).replace(/\s/g, '');
  if (!phoneRegex.test(cleanPhone)) {
    throw new Error('Số điện thoại không hợp lệ (cần 10-11 số)');
  }
  
  // Validate interview location
  const validLocations = ['linh-trung', 'nguyen-van-cu', 'online'];
  if (!validLocations.includes(safeTrim(data.interviewLocation))) {
    throw new Error('Cơ sở phỏng vấn không hợp lệ');
  }
}

// Main POST handler
function doPost(e) {
  try {
    // Parse request data
    const data = parseRequestData(e);
    
    // Validate data
    validateData(data);
    
    // Get or create responses sheet
    const sheet = getResponsesSheet();
    
    // Create timestamp in Vietnam timezone
    const timestamp = new Date();
    const vietnamTime = Utilities.formatDate(timestamp, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');
    
    // Prepare row data
    const rowData = [
      vietnamTime,                    // Timestamp (Vietnam timezone)
      safeTrim(data.fullName),       // Họ và tên
      safeTrim(data.school),         // Tên trường
      safeTrim(data.faculty),        // Khoa
      safeTrim(data.studentId),      // Mã số sinh viên
      safeTrim(data.phone),          // Số điện thoại
      safeTrim(data.email),          // Email liên hệ
      safeTrim(data.facebook || ''), // Link Facebook
      safeTrim(data.gender || ''),   // Giới tính
      safeTrim(data.birthDate || ''), // Ngày sinh
      safeTrim(data.hometown || ''), // Quê quán
      safeTrim(data.selfIntro),      // Giới thiệu bản thân
      safeTrim(data.motivation),     // Lý do tham gia
      safeTrim(data.leadership || ''), // Vai trò mong muốn
      safeTrim(data.interviewLocation) // Cơ sở phỏng vấn
    ];
    
    // Append data to sheet
    sheet.appendRow(rowData);
    
    // Log successful submission
    console.log('Form submitted successfully:', {
      timestamp: vietnamTime,
      name: safeTrim(data.fullName),
      email: safeTrim(data.email)
    });
    
    // Return success response
    return json({
      success: true,
      message: 'Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.',
      timestamp: vietnamTime
    });
    
  } catch (error) {
    console.error('Error in doPost:', error);
    
    // Return error response
    return json({
      success: false,
      message: `Có lỗi xảy ra: ${error.message}`,
      error: error.toString()
    });
  }
}

// Health check endpoint
function doGet(e) {
  try {
    // Test sheet access
    const sheet = getResponsesSheet();
    const rowCount = sheet.getLastRow();
    
    return json({
      status: 'OK',
      message: 'CLB Healing IHC Form Handler is running',
      sheetName: sheet.getName(),
      totalSubmissions: Math.max(0, rowCount - 1), // Subtract header row
      timestamp: Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss')
    });
    
  } catch (error) {
    console.error('Error in doGet:', error);
    
    return json({
      status: 'ERROR',
      message: 'Service is running but encountered an error',
      error: error.toString()
    });
  }
}

// Test function for manual testing
function testScript() {
  const testData = {
    fullName: 'Test User',
    school: 'Test School',
    faculty: 'Test Faculty',
    studentId: '123456789',
    phone: '0123456789',
    email: 'test@example.com',
    interviewLocation: 'online',
    selfIntro: 'Test introduction',
    motivation: 'Test motivation'
  };
  
  try {
    // Simulate POST request
    const mockEvent = {
      postData: {
        type: 'application/x-www-form-urlencoded',
        contents: Object.entries(testData)
          .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
          .join('&')
      }
    };
    
    const result = doPost(mockEvent);
    console.log('Test result:', result.getContent());
    return true;
    
  } catch (error) {
    console.error('Test failed:', error);
    return false;
  }
}

// Clean up function (optional)
function cleanupOldSubmissions() {
  const sheet = getResponsesSheet();
  const data = sheet.getDataRange().getValues();
  
  // Keep only last 1000 submissions
  if (data.length > 1001) { // 1000 + header
    const rowsToDelete = data.length - 1001;
    sheet.deleteRows(2, rowsToDelete); // Start from row 2 (after header)
    console.log(`Cleaned up ${rowsToDelete} old submissions`);
  }
}
