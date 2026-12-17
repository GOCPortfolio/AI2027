# Amara & Iyke: Wedding Invitation Website (#Amaike2027)

Plain HTML, CSS and JavaScript. No build step. Open `index.html` with any web server (or just host the folder).

## 1. What is in the folder
| File | What it is |
|---|---|
| `index.html` | The invitation page |
| `styles.css` | All styling. Colours are at the very top (`:root`) |
| `script.js` | **`CONFIG` at the top holds ALL text and settings.** Edit only that part |
| `checkin.html` | Page the ushers use on the wedding day to scan QR passes |
| `google-apps-script.gs` | The code you paste into Google Sheets (RSVPs, QR codes, check-in) |
| `assets/` | Photos, florals, fonts, music, icons, link-preview image |

## 2. Things still waiting for you (search `TO CONFIRM` in `script.js`)
- Reception venue name and address (`venues` > reception; set `tba:false`)
- Parking and accommodation answers (`faq`)
- Your WhatsApp number for the "Chat with us on WhatsApp" button (`credit.whatsapp`, format `2348012345678`, no +)
- Other vendors (`vendors` list; yours is already there)
- 3 real hero photos (replace `assets/hero-1.webp`, `hero-2.webp`, `hero-3.webp`; the current 2nd and 3rd are only crops of the one photo you sent)
- Story photos (optional; put a path in each moment's `photo:`; until then a floral frame is shown)
- Gallery photos (optional; the Gallery section stays hidden until you add some to `gallery`)
- A staff PIN in `google-apps-script.gs` (`STAFF_PIN`)

## 3. Editing text
Open `script.js` and change values inside `CONFIG`. Save, upload again. Nothing below the CONFIG block needs editing.
Quick tests (add to the web address): `?nointro` skips the envelope; `?guest=Chioma%20Obi` greets a guest by name
(spaces are `%20`, `&` is `%26`); `?now=2027-01-30T10:30:00%2B01:00` pretends it is that moment (to preview the "Today is the day!" and "We are married!" messages).

## 4. Photos
- Hero slider: 3 images listed in `CONFIG.hero.slides`. They cross-fade every 6 seconds, with dots and swipe. Use portrait photos about 900px wide.
- Envelope photo: `assets/envelope-card.webp` (3:4 crop, about 900px wide).
- Convert photos to WebP before adding (for example https://squoosh.app), keep each under about 150KB.
- Gallery entry example: `{ full:'assets/gallery-01.webp', thumb:'assets/gallery-01-sm.webp', w:900, h:1200, alt:'Describe the photo' }`

## 5. RSVP, QR entry pass and check-in (Google Sheet)
How it works: a guest who accepts gets a personal QR code on screen (they can save it as an image). The code is saved in your sheet with their name and party size. On the day, the usher scans it on `checkin.html`, sees the guest's name and party size, and taps "Check in". A second scan shows "Already checked in".

Set up (do this again because the script has changed):
1. Open your Google Sheet. **Extensions > Apps Script**.
2. Delete everything there and paste all of `google-apps-script.gs`.
3. Change `STAFF_PIN` to a number only your ushers know.
4. Click **Run > setup** once and allow permissions (this creates the "RSVPs" tab).
5. **Deploy > Manage deployments > pencil icon > Version: New version > Deploy.** Access must be **Anyone**.
6. Paste the Web App URL into `rsvp.endpoint` in `script.js` (already filled with your current URL; keep it if you edited the existing deployment, otherwise replace it).
7. Test: open the site, accept the RSVP, check the sheet; then open `checkin.html`, enter the PIN and type or scan the code.
After any change to the script, always redeploy a **New version**.

Check-in page: `https://gocportfolio.github.io/AI2027/checkin.html`
- Android Chrome: tap "Scan QR code" (camera scanning).
- iPhone: use the normal Camera app to scan the guest's QR; it opens the check-in page and verifies automatically (the PIN is remembered on that phone after the first entry).
- Always works: type the code under the QR (like AI27-7K2M9X).
Keep the check-in link private (it is hidden from search engines and needs the PIN).
Sheet columns: Timestamp, Name, Phone, Attending, Guests, Message, Codes, Checked in, Checked-in at, Arrived. If the same phone number RSVPs again, the same row is updated (no duplicates).

## 6. Link preview (WhatsApp, Facebook, Twitter)
Four places use your address `https://gocportfolio.github.io/AI2027/`:
`<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` in `index.html` (plus `siteUrl` in `script.js`, used for QR codes and sharing). If you move to a custom domain, change all of them.
The preview image is `assets/og-image-2.jpg`. To refresh an old cached preview: rename the file (e.g. `og-image-3.jpg`, and update the two image lines) or share the link with `?v=2`, then use the Facebook Sharing Debugger and press "Scrape Again".

## 7. Music
`assets/music.mp3` is the file you supplied, compressed (mono, 40 kbps, about 1.4MB). It starts when the guest taps the seal and loops; the speaker button (top right) mutes it, and the choice is remembered.
Note: a commercial song may be copyrighted. Playing it on a public website can get the site flagged or taken down by the host. If that worries you, replace it with a licensed or royalty-free track. To compress your own file:
`ffmpeg -i input.mp3 -ac 1 -ar 32000 -b:a 40k assets/music.mp3`

## 8. Free hosting
**GitHub Pages** (your repo `GOCPortfolio/AI2027`): upload all files so `index.html` is in the repo root, then Settings > Pages > Deploy from a branch > `main` / `(root)`. Address: `https://gocportfolio.github.io/AI2027/`.
**Netlify**: drag the whole folder onto app.netlify.com/drop. **Vercel**: import the repo, no build settings needed.
Custom domain: buy one, then in your host's Domains screen follow its A and CNAME record instructions, and update the four absolute URLs (section 6).

## 9. Checklist before sending the link
1. TO CONFIRM items filled. 2. Real photos in. 3. New Apps Script deployed and a real test RSVP appears with a code. 4. Test check-in with that code. 5. WhatsApp preview checked in a fresh chat. 6. Opened on a real iPhone (Safari) and Android (Chrome).
