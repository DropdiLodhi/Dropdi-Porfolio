// Simple test script to verify Google Apps Script works
// Run this in your browser console to test the connection

async function testGoogleSheetsIntegration() {
  const testUrl = "https://script.google.com/macros/s/AKfycbwgO2cAphnawc9F57HQjUBp0jekqdhWWt_ioY6CljgBGQrf8PE_ThFYCsPvKNAevZvV/exec";
  
  const testData = {
    name: "Test User",
    email: "test@example.com",
    message: "This is a test message",
    timestamp: new Date().toISOString()
  };
  
  console.log('Testing Google Sheets integration...');
  console.log('Test data:', testData);
  
  try {
    const response = await fetch(testUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    console.log('Request sent successfully');
    console.log('Check your Google Sheet for the test data');
    
  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Run the test
testGoogleSheetsIntegration();

// Also test the GET endpoint to see if the script is deployed
fetch(testUrl)
  .then(response => response.text())
  .then(data => console.log('GET response:', data))
  .catch(error => console.error('GET test failed:', error));
