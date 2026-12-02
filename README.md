# G8 History Unit 2 Lab

`index.html` is a single-file practice site for Unit 2, "Why do dictatorships emerge?". It has 13 activities across the Key words tab and Lessons 1–6. Each activity matches a task in the student booklet.

## Setup (once)

1. Make a new Google Sheet, for example "G8 Unit 2 Lab results".
2. In the sheet, go to Extensions > Apps Script. Paste in all of `Code.gs` and save.
3. Deploy > New deployment > Web app. Set "Execute as" to Me and "Who has access" to Anyone. Copy the URL, which ends in `/exec`.
4. In `index.html`, find `const ENDPOINT = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";` and paste the URL between the quotes.
5. Push `index.html` to a GitHub repo and turn on GitHub Pages (Settings > Pages > Deploy from branch > main).
6. Test: sign in with your own email and finish one activity. A row should appear in the **Log** tab and in the **Progress** tab.

If you edit `Code.gs` later, use Deploy > Manage deployments > pencil > New version. A new version keeps the same URL.

## What the sheet shows

- **Log:** one row for every finished activity, including repeat tries. It records time, nickname, email, class, activity, score, %, mistakes, seconds and a detail column. For the storyboard, the detail column holds the student's six scenes and their reason.
- **Progress:** one row per student, matched by email. It shows how many of the 13 activities they have done and their best % for each one.

## Notes

- Scores are "right first time". A student must get every item right to finish, so any score below 100% means mistakes on the way there.
- "Where do you stand?" sends only "completed". Students' answers and results are never sent or saved, and the page tells them so.
- The email is what the student types. It is not checked against a school login.
- Progress is also saved on the device. If a result cannot be sent because the device is offline, the page tries again the next time it opens.
- The page cannot send results from inside the Claude preview. Use the GitHub Pages copy with students.
