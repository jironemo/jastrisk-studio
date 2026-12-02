# Jastrisk Software Landing Website

Official landing page and project showcase for **Jastrisk Software** (hosted at [jastrisksoftware.site](https://jastrisksoftware.site/)).

## About Jastrisk Software

Jastrisk Software is a software engineering studio based in Pyin Oo Lwin, Myanmar, building custom web platforms, POS & operations systems, and digital products.

### Featured Project
- **Pyin Oo Lwin Golf Club** — Golf Course Management System & Public-Facing Club Website (`content/projects/pyin-oo-lwin-golf-club.md`, `assets/images/projects/pyin-oo-lwin-golf-club/01.jpg`–`05.jpg`).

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
│       └── pyin-oo-lwin-golf-club.md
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
            └── pyin-oo-lwin-golf-club/
                ├── 01.jpg
                ├── 02.jpg
                ├── 03.jpg
                ├── 04.jpg
                └── 05.jpg
```

## Local Development & Preview

Serve locally with Python's built-in HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.
