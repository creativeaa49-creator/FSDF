
/**
 * GOOGLE SHEETS DATABASE SCRIPT FOR S2P STUDIO
 * Pasang kode ini di Extensions > Apps Script pada Google Sheets Anda.
 */

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("projects");
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var rows = data.slice(1);
  
  var json = rows.map(function(row) {
    var obj = {};
    headers.forEach(function(header, i) {
      var val = row[i];
      // Cek jika field technicalDetails, parse JSON jika perlu
      if (header === "technicalDetails" && val) {
        try {
          obj[header] = JSON.parse(val);
        } catch (e) {
          obj[header] = val;
        }
      } else {
        obj[header] = val;
      }
    });
    return obj;
  });
  
  return ContentService.createTextOutput(JSON.stringify(json))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var params = JSON.parse(e.postData.contents);
  var action = params.action;
  var payload = params.payload;
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("projects");
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  
  if (action === "upsert") {
    var id = payload.id;
    var rowIndex = -1;
    
    // Cari apakah ID sudah ada
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        rowIndex = i + 1;
        break;
      }
    }
    
    var rowData = headers.map(function(h) {
      var val = payload[h];
      if (h === "technicalDetails") return JSON.stringify(val);
      return val || "";
    });
    
    if (rowIndex > -1) {
      sheet.getRange(rowIndex, 1, 1, headers.length).setValues([rowData]);
    } else {
      sheet.appendRow(rowData);
    }
    return ContentService.createTextOutput(JSON.stringify({status: "success"})).setMimeType(ContentService.MimeType.JSON);
  }
  
  if (action === "delete") {
    var id = payload.id;
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        sheet.deleteRow(i + 1);
        break;
      }
    }
    return ContentService.createTextOutput(JSON.stringify({status: "deleted"})).setMimeType(ContentService.MimeType.JSON);
  }
}
