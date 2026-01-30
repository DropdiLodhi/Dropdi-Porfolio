# Google Sheets Integration Setup Guide

## Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Contact Form Submissions" (or any name you prefer)
4. Copy the spreadsheet ID from the URL (e.g., `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`)

## Step 2: Set up Google Apps Script
1. In your Google Sheet, go to `Extensions` > `Apps Script`
2. Delete any default code and paste the contents of `google-script-code.js`
3. **IMPORTANT**: Replace `YOUR_SPREADSHEET_ID_HERE` with your actual spreadsheet ID
4. Save the script (Ctrl+S or click the floppy icon)

## Step 3: Deploy as Web App
1. Click the `Deploy` button (top right) > `New deployment`
2. Click the gear icon next to "Select type" and choose `Web app`
3. Fill in the deployment details:
   - Description: "Contact Form API"
   - Execute as: "Me (your email)"
   - Who has access: "Anyone" (required for your React app to access it)
4. Click `Deploy`
5. **Copy the Web app URL** - this is what you'll use in your React component

## Step 4: Update Your React Code
1. Open `src/Contact.jsx`
2. Replace the Google Script URL with your Web app URL from Step 3

## Step 5: Test the Integration
1. Start your React app
2. Fill out the contact form
3. Submit the form
4. Check your Google Sheet - the data should appear there!

## 🔧 Troubleshooting Common Issues

### Issue 1: Data not appearing in Google Sheet
**Possible Causes:**
- Spreadsheet ID not set in Google Apps Script
- Web app not deployed correctly
- Script permissions not configured

**Solutions:**
1. Check that you replaced `YOUR_SPREADSHEET_ID_HERE` in the script
2. Redeploy the web app with "Anyone" access
3. Check Apps Script logs for errors

### Issue 2: CORS errors
**Solution:**
- Ensure the web app is deployed with "Anyone" access
- The `mode: 'no-cors'` in your fetch should handle this

### Issue 3: Form shows success but no data in sheet
**Debugging Steps:**
1. Open browser console and look for error messages
2. Check Apps Script logs (in the script editor)
3. Run the test script: Copy and paste `test-google-sheets.js` content in browser console

### Issue 4: Permission errors
**Solution:**
1. Go to your Google Sheet > Share
2. Make sure you have edit access
3. Redeploy the Apps Script web app

## 🧪 Testing Your Setup

### Method 1: Browser Console Test
1. Open your React app in browser
2. Open Developer Tools (F12)
3. Go to Console tab
4. Copy and paste the contents of `test-google-sheets.js`
5. Press Enter to run the test
6. Check your Google Sheet for test data

### Method 2: Direct URL Test
1. Open your web app URL directly in browser
2. You should see "Contact Form API is running!"
3. This confirms the script is deployed correctly

## 📝 Important Notes
- The first submission will create the sheet headers automatically
- Make sure your Google Sheet sharing settings allow the script to write to it
- If you get CORS errors, double-check that the web app is deployed with "Anyone" access
- The script includes extensive logging for debugging
- Check both browser console and Apps Script logs for errors

## 🔒 Security Considerations
- This setup allows anyone to submit data to your sheet
- Consider adding input validation on both client and server side
- You may want to add rate limiting or CAPTCHA for production use
- Regularly check your sheet for spam submissions

## 📊 What Gets Stored
Each form submission creates a row with:
- **Submission Date**: Server timestamp when received
- **Name**: User's name from form
- **Email**: User's email from form  
- **Message**: User's message from form
- **Client Timestamp**: Timestamp from user's browser

## 🚀 Advanced Features
The updated script includes:
- ✅ Better error handling and logging
- ✅ Automatic sheet creation
- ✅ Test function for debugging
- ✅ Detailed logging for troubleshooting
- ✅ Proper JSON parsing with error handling
