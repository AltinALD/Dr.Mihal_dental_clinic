# Dr. Fitore Grezda Qerimi — Luxury Dental Website

A premium, mobile-responsive website for **Dr. Fitore Grezda Qerimi** — cosmetic & restorative dentistry in Gjakovë, Kosovo.

## Features

- Luxury design with blue, purple & gold brand palette
- Custom FG logo included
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
   - `logo.png` — brand logo (FG monogram)

2. **Open the site** locally:
   - XAMPP: `http://localhost/dr-fitore/`
   - Or open `index.html` in a browser

3. **Enable live Instagram feed** (recommended for best results):
   - **Option A — LightWidget** (free): [lightwidget.com](https://lightwidget.com) → connect `@fitoregrezda.qerimi` → copy embed URL → paste in `js/config.js` → `lightWidgetUrl`
   - **Option B — Behold** (free): [behold.so](https://behold.so) → connect Instagram → copy widget ID → `beholdWidgetId`
   - **Option C — Default**: Uses Instagram embed iframe automatically (works out of the box)

4. **Language**: Click **EN** or **SQ** in the header to switch between English and Albanian.

## Project Structure

```
dr-fitore/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── config.js       # Site settings (phone, Instagram, hours)
│   ├── i18n.js         # EN / SQ translations
│   └── main.js         # Interactivity & booking
├── images/
│   ├── logo.png        # Brand logo
│   ├── doctor.jpg      # Doctor photo
│   └── video1.mp4      # Clinic video
└── README.md
```

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from branch** → `main` → `/ (root)`
4. Your site will be live at `https://YOUR_USERNAME.github.io/dr-fitore/`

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
- **Instagram:** [@fitoregrezda.qerimi](https://www.instagram.com/fitoregrezda.qerimi/)
- **Clinic:** [@medicaldent.ks](https://www.instagram.com/medicaldent.ks/)
- **WhatsApp:** [Chat now](https://wa.me/38349356444)

---

Built with ❤️ for Dr. Fitore Grezda Qerimi
