// Google Sheet > Extensions > Apps Script. Paste, then Deploy > New deployment > Web app
// Execute as: Me.  Who has access: Anyone.
// Sheet columns: Time | Name | Wish | Approved  (type "yes" in Approved to show a wish)
function doPost(e) {
  const clean = (v, n) => { v = String(v || "").slice(0, n); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([new Date(), clean(e.parameter.name, 60), clean(e.parameter.wish, 300), ""]);
  return ContentService.createTextOutput("ok");
}
function doGet() {
  const rows = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getValues().slice(1);
  const list = rows.filter(r => String(r[3]).toLowerCase() === "yes").reverse()
    .map(r => ({ name: r[1], wish: r[2] }));
  return ContentService.createTextOutput(JSON.stringify(list)).setMimeType(ContentService.MimeType.JSON);
}
