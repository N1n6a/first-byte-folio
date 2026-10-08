# CCNA ITN badge — placement and build

## Placement

It goes into the existing **Certifications** section, not a new "Badges" point. It becomes card 02, replacing the "Certification Beta" placeholder, and carries a small `BADGE` chip so it reads as a course badge rather than a full certification. One section keeps the page tight; a Badges section with a single item would look thin, and splitting later is cheap if the badges pile up.

The counter moves from `Verified: 01 / 03` to `Verified: 02 / 03`. Nav, section title and layout otherwise stay as they are.

## Card content

- **Title:** CCNA — Introduction to Networks (ITN)
- **Issuer:** Cisco Networking Academy
- **Status:** COMPLETED // OCT 2026
- **Detail line:** one line on the actual skill, in the same style as the Git certificate card — network fundamentals, IP addressing and subnetting, switching and routing basics, basic device hardening.
- **Artwork:** the badge you upload, shown on the card. If you also send a PDF or verification document, the card opens it in a new tab exactly like the Terminal Version Control card does.

## Visual treatment

- Certificate cards keep the current full-width, un-cropped frame so the title, name and signature stay readable.
- Badge cards show the graphic in a compact, centered tile (contained, capped height) instead of stretched across the card — badge art is usually small or square and would look wrong full-width. Exact sizing is set once I see the real file; I will not guess its dimensions.

## Steps

1. You upload the badge image (PNG/JPG, plus PDF if you have one).
2. I read it to confirm the exact title, issue date and any ID printed on it before writing any copy.
3. Publish it as a CDN asset — `src/assets/cert-ccna-itn.png.asset.json` (and a `.pdf.asset.json` if a document arrives).
4. Extend the `Cert` type with a `kind` field (`"badge"` / `"certificate"`) and an optional `issuer`, then replace placeholder card 02 with the real entry.
5. Render the `BADGE` chip and the compact badge tile in the card markup; the certificate card is untouched.
6. Verify in the preview: badge loads, chip shows, counter reads `02 / 03`, no console errors, build clean.
7. Update the certification memory record so the real-vs-placeholder list stays accurate.

## Technical details

- Only `src/routes/index.tsx` changes, plus new `.asset.json` pointer files in `src/assets`.
- `Cert` gains: `kind?: "badge" | "certificate"` and `issuer?: string`. Existing fields (`n`, `name`, `desc`, `status`, `comingSoon`, `img`, `doc`) are unchanged.
- `verifiedCerts` keeps filtering on `comingSoon`, so the count updates itself.
- Card 03 ("Certification Gamma") stays a `COMING_SOON` placeholder.
- No new route, no nav icon, no database, no backend.

## What I need from you

The badge upload. A verification or share link is welcome but optional — without it the card simply won't open a document.
