// Google Apps Script Integration for Form Submission
// This file handles sending form data to Google Sheets via Google Apps Script

interface FormData {
  fullName: string;
  school: string;
  faculty: string;
  studentId: string;
  phone: string;
  email: string;
  facebook?: string;
  gender?: string;
  birthDate?: string;
  hometown?: string;
  selfIntro: string;
  motivation: string;
  leadership?: string;
  interviewLocation: string;
}

interface SubmitResponse {
  success: boolean;
  message: string;
  timestamp?: string;
}

const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzd9eBL2Mb4dWeVGHRMDB5rUTIuay19LY8MIt3WDTA68G9mrwdQYLo6KOayWk1YmmTMXQ/exec';

// Convert form data to form-encoded string
function formDataToFormEncoded(formData: FormData): string {
  const params: string[] = [];
  
  Object.entries(formData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      // Encode both key and value properly
      const encodedKey = encodeURIComponent(key);
      const encodedValue = encodeURIComponent(String(value));
      params.push(`${encodedKey}=${encodedValue}`);
    }
  });
  
  return params.join('&');
}

export const submitToGoogleSheets = async (formData: FormData): Promise<SubmitResponse> => {
  try {
    console.log('Submitting form data:', formData);
    
    // Convert to form-encoded data to avoid CORS preflight
    const formEncodedData = formDataToFormEncoded(formData);
    
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formEncodedData
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers);

    if (response.ok) {
      const result = await response.json();
      console.log('Success response:', result);
      return { 
        success: true, 
        message: result.message || 'Đăng ký thành công!',
        timestamp: result.timestamp
      };
    } else {
      const errorText = await response.text();
      console.error('Error response:', errorText);
      
      // Try to parse as JSON for better error handling
      try {
        const errorJson = JSON.parse(errorText);
        throw new Error(errorJson.message || `HTTP ${response.status}: ${errorText}`);
      } catch {
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    
    // Check for specific CORS errors
    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      return { 
        success: false, 
        message: 'Lỗi kết nối. Vui lòng kiểm tra lại URL Google Apps Script hoặc thử lại sau.' 
      };
    }
    
    return { 
      success: false, 
      message: `Có lỗi xảy ra: ${error instanceof Error ? error.message : 'Lỗi không xác định'}` 
    };
  }
};

// Test function to check if the script is accessible
export const testGoogleAppsScript = async (): Promise<boolean> => {
  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'GET',
      mode: 'cors',
    });
    
    console.log('Test response status:', response.status);
    return response.ok;
  } catch (error) {
    console.error('Test failed:', error);
    return false;
  }
};

// Alternative: Using Google Forms API (requires setup)
export const submitToGoogleForms = async (formData: FormData): Promise<SubmitResponse> => {
  // This would require Google Forms API setup
  // More complex but more control
  console.log('Google Forms API integration would go here');
  return { success: false, message: 'Chưa được cấu hình' };
};
