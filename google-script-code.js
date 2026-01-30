const SHEET_ID = "1jrUlpNhPUpJnOmRHtdl9_eEzKj92EetlDPduR476Rdg";
const SHEET_NAME = "Sheet1";

function doPost(e) {
  const lock = LockService.getScriptLock();
  
  try {
    lock.waitLock(30000); // wait up to 30 sec

    const sheet = SpreadsheetApp
      .openById(SHEET_ID)
      .getSheetByName(SHEET_NAME);

    const data = JSON.parse(e.postData.contents);

    const rowData = [
      new Date(),
      data.name || "",
      data.email || "",
      data.message || ""
    ];

    sheet.appendRow(rowData);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "success",
        message: "Data saved successfully"
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: "error",
        message: err.message
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}