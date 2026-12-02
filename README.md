# Jastrisk Software Landing Website

Official landing page and project showcase for **Jastrisk Software** (hosted at [jastrisksoftware.site](https://jastrisksoftware.site/)).

## About Jastrisk Software

Jastrisk Software is a software engineering studio based in Pyin Oo Lwin, Myanmar, building custom web platforms, POS & operations systems, and digital products.

### Featured Projects
- **Pyin Oo Lwin Golf Club** — Golf Course Management System & Public-Facing Club Website (`content/projects/pyin-oo-lwin-golf-club.md`, `assets/images/projects/pyin-oo-lwin-golf-club/01.jpg`–`05.jpg`).
- **Jastrisk EVCSMS** — OCPP EV Charging Station Management System with Plate-Based MMK Billing & ESC Receipt Preview (`content/projects/jastrisk-evcsms.md`, `assets/images/projects/jastrisk-evcsms/01.png`–`05.png`).
- **Smart Travel Directory** — Discover Myanmar Android App with Multi-Filter Search & Moderated Community Reviews (`content/projects/smart-travel-directory.md`, `assets/images/projects/smart-travel-directory/01.jpg`–`06.jpg`).

### Company Information
- **Location**: No.387, 4th Pyidawthar Ave., 5th Quarter, Pyin Oo Lwin
- **GPS Coordinates**: `22°01'11.5"N 96°28'05.2"E` (interactive Google Maps embed included)
- **Phone Lines**: `09252044554`, `09683444554` (`+95 9 252 044 554`, `+95 9 683 444 554`)
- **Email**: `aung.kk@jastrisksoftware.site`
- **Domain**: `jastrisksoftware.site`

## Project Structure

```
├── CNAME
├── README.md
├── index.html
├── content/
│   └── projects/
│       ├── jastrisk-evcsms.md
│       ├── pyin-oo-lwin-golf-club.md
│       └── smart-travel-directory.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── images/
        ├── favicon.svg
        ├── logo.png
        ├── logo.svg
        └── projects/
            ├── jastrisk-evcsms/
            │   └── 01.png–05.png
            ├── pyin-oo-lwin-golf-club/
            │   └── 01.jpg–05.jpg
            └── smart-travel-directory/
                └── 01.jpg–06.jpg
```

## Local Development & Preview

Serve locally with Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.
