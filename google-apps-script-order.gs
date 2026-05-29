const SHEET_NAME = 'Orders';

function doPost(e) {
  const sheet = getOrderSheet();
  const data = JSON.parse(e.postData.contents || '{}');
  const headers = getHeaders();

  ensureHeaders(sheet, headers);
  sheet.appendRow(headers.map((key) => data[key] || ''));

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'SHIHAD_Project order endpoint active' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrderSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function getHeaders() {
  return [
    'submittedAt',
    'pageUrl',
    'buyerName',
    'buyerPhone',
    'selectedPackage',
    'selectedTemplate',
    'brideName',
    'groomName',
    'brideParents',
    'groomParents',
    'weddingDate',
    'eventTime',
    'venueName',
    'venueAddress',
    'mapsLink',
    'coverPhoto',
    'galleryPhotos',
    'driveLink',
    'musicRequest',
    'digitalEnvelope',
    'bankAccount',
    'dressCode',
    'domainRequest',
    'loveStory',
    'designNotes'
  ];
}

function ensureHeaders(sheet, headers) {
  const current = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  const isEmpty = current.every((value) => value === '');

  if (isEmpty) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
}
