# Scout Trainer website

A standalone, responsive HTML/CSS/JavaScript website. No build step, packages, analytics or external font requests are required.

## Visual direction (trial)

The current trial combines a light ivory background (`#FAF9F4`), white cards, charcoal text (`#222220`) and warm yellow accents (`#F2D15B`). Dark screenshot frames and soft shadows give the software previews contrast against the light page, including in the statistics section. The final waitlist band remains near-black. Both pages share the palette; layout and content are unchanged.

## Branding

[Brand assets](assets/branding/) contain the shared white, black and yellow volleyball/focus-frame icon, light/dark SVG wordmarks, PNG exports and approved concept. Both pages use `assets/mark.svg` in their headers, footers and favicons, paired with readable live-text wordmarks. Keep this mark identical to `assets/branding/mark.svg` and the desktop/client copies.

The hero displays the horizontal light-surface wordmark directly above the main headline, scaling up to 520px wide while fitting smaller screens. The first product screenshot also has the horizontal white/yellow wordmark above it in its dark header strip. Neither logo is part of the image gallery. Horizontal wordmarks have transparent backgrounds and should be displayed on their matching light or dark surface.

## Preview

Open `index.html` in a browser, or serve this folder locally:

```powershell
Set-Location "D:\Personal Projects\ScoutTrainerWebsite"
python -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080`.

## Deploy

Upload the **contents of this folder**, including `assets`, to any static web host. Use this folder as the publish directory. No build command is needed.

The site works at either a domain root or a subdirectory: stylesheet, script and image paths are relative.

## Content

- The main hero headline and introduction prominently identify volleyball; the page title and social-sharing title describe professional volleyball scouting.
- Every early-access button links to https://forms.gle/aJxzYcZmN7GvhZP9A.
- Prices are intentionally unannounced. Standard, Plus and Premium describe planned annual offerings; cloud and AI functionality are clearly marked as unreleased.
- No download, purchase or fabricated customer/performance claims are included.
- The statistics preview supports mouse and keyboard selection (Left/Right, Home/End). With JavaScript disabled, the initial statistics screenshot, navigation, FAQ and waitlist links still work.
- On desktop, tablet and mobile, click any product screenshot directly, with no overlay button, to open a gallery of all eight website screenshots, including previews in inactive statistics tabs. Browse with previous/next buttons, thumbnails, Left/Right or Home/End; Escape or the close button exits and returns focus to the opener. The gallery uses the largest supplied image variant and offers an original-image link. Image-loading failures are shown explicitly. Without JavaScript, screenshots remain static.
- Mobile navigation uses a labelled hamburger icon on both pages.
- The site does not collect form responses itself. The external waitlist opens in Google Forms.
- LiveScout includes live action coding, playback, slow motion and live-stream recording, alongside scores, lineups and statistics.
- `contact.html` displays a clickable email address and is linked from desktop/mobile navigation and the footer. There is no contact form, SMTP setup or backend; the email link opens the visitor's email app.

## Screenshot assets

Optimised WebP assets are derived from the supplied repository screenshots:

| Asset | Source |
| --- | --- |
| `workspace-*` | `../ScoutTrainer/screenshots/3.png` |
| `review-*` | `../ScoutTrainer/screenshots/16.png` |
| `highlights-*` | `../ScoutTrainer/screenshots/19.png` |
| `players-*` | `../ScoutTrainer/screenshots/7.png` |
| `distribution-*` | `../ScoutTrainer/screenshots/11.png` |
| `momentum-*` | `../ScoutTrainer/screenshots/12.png` |
| `trajectories-*` | `../ScoutTrainer/screenshots/13.png` |
| `focus-*` | `../ScoutTrainer/screenshots/14.png` |

Each has 480, 960 and 1600-pixel versions. Original screenshots are unchanged and may show earlier application branding. The current volleyball/focus-frame brand mark is separate original vector artwork.
