// Paste this into Extensions > Apps Script inside your Google Sheet.
function doPost(e) {
  const p = e.parameter;
  const closed = new Date() >= new Date("2027-07-29T00:00:00+08:00");
  const valid = p.name && ["Accepts", "Declines"].indexOf(p.attending) > -1 && !p.website;
  if (closed || !valid) return reply(false);

  // stops text from being run as a spreadsheet formula
  const clean = v => String(v || "").slice(0, 500).replace(/^[=+\-@]/, "'$&");

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName("RSVP");
    if (!sheet) {
      sheet = book.insertSheet("RSVP");
      sheet.appendRow(["Date Sent", "Full Name", "Attending", "Message"]);
    }
    sheet.appendRow([new Date(), clean(p.name), p.attending, clean(p.message)]);
  } finally {
    lock.releaseLock();
  }
  return reply(true);
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
