# Dr. Lekë Grezda — Luxury Dental Website

A premium, mobile-responsive website for **Dr. Lekë Grezda** — cosmetic & restorative dentistry.

## Features

- Luxury design with blue, purple & gold brand palette
- Custom logo included
- **English & Albanian (SQ)** language switcher
- Appointment booking via WhatsApp
- Services showcase (Veneers, E-max, Zirconia, Whitening, etc.)
- **Live Instagram feed** in phone-style window
- Floating WhatsApp button
- **Burger menu** with overlay (tablet & mobile)

## Quick Start

1. **Add your media** to the `images/` folder:
   - `doctor.jpg` — professional photo of the doctor
   - `video1.mp4` — clinic showcase video
   - `logo.png` — already included

2. **Open the site** locally:
   - XAMPP: `http://localhost/drleka/`
   - Or open `index.html` in a browser

3. **Enable live Instagram feed** (recommended for best results):
   - **Option A — LightWidget** (free): [lightwidget.com](https://lightwidget.com) → connect `@dr.lekegrezda` → copy embed URL → paste in `js/config.js` → `lightWidgetUrl`
   - **Option B — Behold** (free): [behold.so](https://behold.so) → connect Instagram → copy widget ID → `beholdWidgetId`
   - **Option C — Default**: Uses Instagram embed iframe automatically (works out of the box)

4. **Language**: Click **EN** or **SQ** in the header to switch between English and Albanian.

## Project Structure

```
drleka/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── config.js       # Site settings (phone, Instagram, hours)
│   └── main.js         # Interactivity & booking
├── images/
│   ├── logo.png        # Brand logo
│   ├── doctor.jpg      # ← Add your doctor photo
│   └── video1.mp4      # ← Add your clinic video
└── README.md
```

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from branch** → `main` → `/ (root)`
4. Your site will be live at `https://YOUR_USERNAME.github.io/drleka/`

## Configuration

Edit `js/config.js` to update:

| Setting | Description |
|---------|-------------|
| `phone` / `phoneRaw` | Contact number |
| `instagram.beholdWidgetId` | Live Instagram feed |
| `instagram.postUrls` | Fallback embedded posts |
| `workingHours` | Clinic schedule |
| `location` | Clinic location |

## Contact

- **Phone:** +383 49 356 444
- **Instagram:** [@dr.lekegrezda](https://www.instagram.com/dr.lekegrezda/)
- **WhatsApp:** [Chat now](https://wa.me/38349356444)

---

Built with ❤️ for Dr. Lekë Grezda
