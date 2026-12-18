/**
 * Amara & Iyke wedding: RSVP + QR entry pass + check-in
 *
 * Paste this whole file into Extensions > Apps Script (replace everything),
 * change STAFF_PIN below, then Deploy > Manage deployments > Edit (pencil)
 * > Version: New version > Deploy. (Access: "Anyone".)
 *
 * Sheet "RSVPs" columns:
 * A Timestamp | B Name | C Phone | D Attending | E Guests | F Message | G Codes | H Checked in | I Checked-in at | J Arrived
 */
var SHEET_NAME = 'RSVPs';
var STAFF_PIN = '2027';              // <<< CHANGE THIS. Ushers type it on the check-in page.
var CODE_PREFIX = 'AI27';            // must match CONFIG.rsvp.codePrefix in script.js
var HEADERS = ['Timestamp', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Codes', 'Checked in', 'Checked-in at', 'Arrived'];
var COL = { TS: 1, NAME: 2, PHONE: 3, ATT: 4, GUESTS: 5, MSG: 6, CODES: 7, IN: 8, INAT: 9, ARR: 10 };

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#3B261D').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.getRange('A:J').setNumberFormat('@');   // plain text everywhere: keeps leading zeros, blocks formulas
  }
  return sh;
}

/** Run once by hand (Run > setup) to create the sheet and authorise the script. */
function setup() { sheet_(); }

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(v)) v = ' ' + v;      // formula-injection guard for exports
  return v;
}
function phone_(v) {
  v = String(v == null ? '' : v).replace(/[^\d+]/g, '').slice(0, 20);
  return v;
}
function key_(p) { return String(p).replace(/\D/g, '').slice(-10); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function stamp_() { return Utilities.formatDate(new Date(), 'Africa/Lagos', 'dd MMM yyyy, HH:mm'); }

/** Receives the RSVP from the website. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (d.company) return json_({ ok: true });                       // honeypot: silently ignore bots
    var name = clean_(d.name, 100), phone = phone_(d.phone);
    if (name.length < 2 || phone.replace(/\D/g, '').length < 7) return json_({ ok: false, error: 'invalid' });
    var att = d.attending === 'Yes' ? 'Yes' : 'No';
    var guests = att === 'Yes' ? Math.max(1, Math.min(10, parseInt(d.guests, 10) || 1)) : 0;
    var msg = clean_(d.message, 400);
    var code = String(d.code || '').toUpperCase();
    if (att === 'Yes' && !new RegExp('^' + CODE_PREFIX + '-[A-Z0-9]{6}$').test(code)) return json_({ ok: false, error: 'code' });
    if (att === 'No') code = '';

    var sh = sheet_(), last = sh.getLastRow(), row = 0, i;
    if (last > 1) {
      var data = sh.getRange(2, 1, last - 1, 10).getValues();
      for (i = 0; i < data.length; i++) {                              // same phone = same guest: update their row
        if (key_(data[i][COL.PHONE - 1]) === key_(phone)) { row = i + 2; break; }
      }
    }
    if (row) {
      var codes = String(sh.getRange(row, COL.CODES).getValue());
      if (code && codes.indexOf(code) === -1) codes = (codes + ' ' + code).trim();
      sh.getRange(row, 1, 1, 7).setValues([[stamp_(), name, phone, att, guests, msg, codes]]);
    } else {
      sh.appendRow([stamp_(), name, phone, att, guests, msg, code, '', '', '']);
      sh.getRange(sh.getLastRow(), 1, 1, 10).setNumberFormat('@');
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/** Used by checkin.html: ?action=verify|checkin|stats &code=... &pin=... */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'ping') return json_({ ok: true });
  if (String(p.pin || '') !== String(STAFF_PIN)) return json_({ ok: false, error: 'pin' });
  var sh = sheet_(), last = sh.getLastRow();
  var data = last > 1 ? sh.getRange(2, 1, last - 1, 10).getValues() : [];

  if (p.action === 'stats') {
    var exp = 0, arr = 0, parties = 0;
    data.forEach(function (r) { if (r[COL.ATT - 1] === 'Yes') { parties++; exp += Number(r[COL.GUESTS - 1]) || 0; if (r[COL.IN - 1] === 'Yes') arr += Number(r[COL.ARR - 1]) || 0; } });
    return json_({ ok: true, parties: parties, expectedGuests: exp, arrivedGuests: arr });
  }

  var code = String(p.code || '').toUpperCase().trim();
  if (!code) return json_({ ok: false, error: 'code' });
  var found = -1;
  for (var i = 0; i < data.length; i++) {
    if (String(data[i][COL.CODES - 1]).split(' ').indexOf(code) !== -1) { found = i; break; }
  }
  if (found < 0) return json_({ ok: true, found: false });
  var r = data[found], rowNum = found + 2;
  var info = { ok: true, found: true, name: r[COL.NAME - 1], attending: r[COL.ATT - 1], guests: Number(r[COL.GUESTS - 1]) || 0,
               checkedIn: r[COL.IN - 1] === 'Yes', checkedInAt: String(r[COL.INAT - 1]) };

  if (p.action === 'checkin') {
    if (info.attending !== 'Yes') return json_({ ok: false, error: 'This guest declined.' });
    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
      var now = sh.getRange(rowNum, COL.IN).getValue();               // re-read inside the lock
      if (now === 'Yes') return json_({ ok: true, already: true, checkedInAt: String(sh.getRange(rowNum, COL.INAT).getValue()) });
      sh.getRange(rowNum, COL.IN, 1, 3).setValues([['Yes', stamp_(), info.guests]]);
      return json_({ ok: true, done: true });
    } finally { try { lock.releaseLock(); } catch (x) {} }
  }
  return json_(info);   // verify
}
