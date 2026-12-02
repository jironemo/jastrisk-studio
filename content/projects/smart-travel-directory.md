# Smart Travel Directory — Discover Myanmar Mobile App

- **Repository**: [smart-travel-directory](https://github.com/jironemo/smart-travel-directory)
- **Developer**: Jastrisk Software ([Aung Khaing Khant](https://www.facebook.com/aungkhaingkhant.dev))
- **Platform & Stack**: Android (Java), Material Components, ViewBinding, Glide, Cloud Firestore, Firebase Storage & Realtime Database

## Overview

**Smart Travel Directory** is a native Android travel & local discovery application for Myanmar, pairing a curated traveler experience with a role-based admin dashboard for managing destinations, categories, regional locations, and moderated community reviews in real time.

## Key Capabilities

### Traveler Discovery & Reviews
- **Discover Myanmar Home Feed**: Paginated `Popular Destinations` (ranked by rating) and `All Destinations` with swipe-to-refresh and guest browsing support.
- **Multi-Filter Search**: Instant keyword search combined with Division/Location dropdowns and Category filter chips.
- **Destination Details & Photo Carousel**: Horizontal snapping image carousel (`Glide` + `PagerSnapHelper`), category & location badges, star ratings, clickable phone/address links (`Linkify`), favourite bookmarking, and user review submission.
- **Trip Advice & User Profile**: Regional trip advice with estimated budgets and linked places, plus user profiles showing review/favourite counts and live review moderation status badges.

### Admin Dashboard & Moderation
- **Role-Based Admin Portal**: Drawer-navigated management console (`ADMIN` role) for adding, editing, and organizing destinations, categories, and locations/divisions.
- **User & Review Moderation**: Admin review moderation allowing moderators to inspect and hide guideline-violating reviews (`show` flag), reflected transparently in the traveler’s profile history (`available` vs. `hidden by admin`).

## Screenshots

1. `assets/images/projects/smart-travel-directory/01.jpg` — **Discover Myanmar Home Feed**: Popular Destinations and paginated All Destinations feed with category chips and star ratings.
2. `assets/images/projects/smart-travel-directory/02.jpg` — **Destination Detail View**: Header photo, category/favourite controls, Mandalay location, clickable address & phone contact, and additional info.
3. `assets/images/projects/smart-travel-directory/03.jpg` — **Community Reviews & Ratings**: Destination detail card paired with timestamped star ratings and traveler reviews.
4. `assets/images/projects/smart-travel-directory/04.jpg` — **Traveler Profile & Review Status**: Profile stats for reviews & favourites with green (`available`) and red (`hidden for guideline reasons`) moderation badges.
5. `assets/images/projects/smart-travel-directory/05.jpg` — **Published Review Modal**: Detail dialog confirming a traveler’s approved 5-star review (`Status: available`).
6. `assets/images/projects/smart-travel-directory/06.jpg` — **Moderated Review Modal**: Detail dialog transparently showing an admin-moderated review (`Status: hidden by admin`).
