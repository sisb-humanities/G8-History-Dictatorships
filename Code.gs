/**
 * G8 History Unit 2 Lab: results collector
 *
 * One-time setup (about 5 minutes):
 * 1. Make a new Google Sheet, e.g. "G8 Unit 2 Lab results".
 * 2. Extensions > Apps Script. Delete what is there and paste in this whole file. Save.
 * 3. Deploy > New deployment > type: Web app.
 *      Execute as: Me.   Who has access: Anyone.
 *    Click Deploy and allow access. Copy the Web app URL (it ends in /exec).
 * 4. In index.html, find  const ENDPOINT = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";
 *    and paste the URL between the quotes. Push index.html to GitHub.
 * 5. Open the URL in your browser: it should say "G8 Unit 2 Lab endpoint is live."
 *
 * If you change this code later: Deploy > Manage deployments > pencil > Version: New version.
 * (A brand-new deployment gives a new URL, and the page would need the new URL.)
 *
 * The sheet gets two tabs, made automatically the first time a result arrives:
 *   Log       one row for every finished activity (every try)
 *   Progress  one row per student, with their BEST % for each activity
 * "Where do you stand?" only ever sends "completed". Students' answers are never sent.
 */

var ACTIVITIES = [
  ["kw", "Key words"],
  ["dedi", "L1 De or Di"],
  ["stand", "L1 Where do you stand"],
  ["spectrum", "L1 Spectrum"],
  ["pesc", "L2 PESC sort"],
  ["chain", "L2 Money chain"],
  ["life", "L3 Early life"],
  ["ruins", "L3 Germany in ruins"],
  ["stations", "L4 Stations order"],
  ["votes", "L5 Vote chart"],
  ["story", "L5 Storyboard plan"],
  ["images", "L6 Eight images"],
  ["pt", "L6 Propaganda or terror"]
];

function doGet() {
  return ContentService.createTextOutput("G8 Unit 2 Lab endpoint is live.");
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = new Date();
    var email = String(d.email || "").toLowerCase().trim();

    var log = ss.getSheetByName("Log") || makeLog_(ss);
    log.appendRow([now, d.nickname || "", email, d.cls || "", d.lesson || "", d.activity || "", d.title || "",
      Number(d.score) || 0, Number(d.max) || 0, Number(d.pct) || 0, Number(d.mistakes) || 0, Number(d.seconds) || 0, String(d.detail || "").slice(0, 1000)]);

    var prog = ss.getSheetByName("Progress") || makeProgress_(ss);
    var col = -1;
    for (var i = 0; i < ACTIVITIES.length; i++) if (ACTIVITIES[i][0] === d.activity) col = 5 + i;
    if (col > 0 && email) {
      var last = prog.getLastRow();
      var emails = last > 1 ? prog.getRange(2, 3, last - 1, 1).getValues() : [];
      var row = -1;
      for (var r = 0; r < emails.length; r++) if (String(emails[r][0]).toLowerCase() === email) row = r + 2;
      if (row < 0) {
        row = last + 1;
        prog.getRange(row, 1, 1, 4).setValues([[d.nickname || "", d.cls || "", email, 0]]);
      } else {
        prog.getRange(row, 1, 1, 2).setValues([[d.nickname || "", d.cls || ""]]);
      }
      var cell = prog.getRange(row, col);
      var old = Number(cell.getValue());
      var pct = Number(d.pct) || 0;
      if (cell.getValue() === "" || pct > old) cell.setValue(pct);
      var vals = prog.getRange(row, 5, 1, ACTIVITIES.length).getValues()[0];
      var done = vals.filter(function (v) { return v !== ""; }).length;
      prog.getRange(row, 4).setValue(done);
      prog.getRange(row, 5 + ACTIVITIES.length).setValue(now);
    }
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error: " + err);
  } finally {
    lock.releaseLock();
  }
}

function makeLog_(ss) {
  var sh = ss.insertSheet("Log");
  sh.appendRow(["Time", "Nickname", "Email", "Class", "Lesson", "Activity", "Title", "Score", "Max", "%", "Mistakes", "Seconds", "Detail"]);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, 13).setFontWeight("bold");
  return sh;
}

function makeProgress_(ss) {
  var sh = ss.insertSheet("Progress");
  var head = ["Nickname", "Class", "Email", "Done (of " + ACTIVITIES.length + ")"];
  ACTIVITIES.forEach(function (a) { head.push(a[1] + " %"); });
  head.push("Last seen");
  sh.appendRow(head);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, head.length).setFontWeight("bold").setWrap(true);
  return sh;
}
