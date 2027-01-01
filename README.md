# Spice Route Bistro — Restaurant Booking Website

A lightweight, responsive restaurant menu and table reservation website built with **HTML, CSS, and JavaScript** so customers can browse dishes and book tables online outside opening hours.

## Features
- **Menu grouped by category:** Filter across `All`, `Starters`, `Mains`, `Desserts`, and `Drinks` with pricing and Veg/Non-Veg badges.
- **Table booking form:** Collects guest name, email or phone, date, time slot, party size (`1–12`), and optional notes.
- **Inline validation:** Blocks blank fields, past dates, invalid contact formats, and out-of-range party sizes with clear error messages.
- **Confirmation summary:** Displays a booking reference (`SRB-XXXX`), full summary, reload persistence via `sessionStorage`, and a reset flow.

## Run Locally (Fresh Machine)
1. Clone or download the repository and open the `restaurant-booking` folder.
2. Confirm `index.html`, `styles.css`, and `script.js` are in the same directory.
3. Open `index.html` in any modern browser (or run VS Code **Live Server**). No build step, API keys, or backend setup required.

## Screenshots
- `screenshots/menu.png` — Category-grouped menu view
- `screenshots/validation.png` — Inline form validation errors
- `screenshots/confirmation.png` — Reservation confirmation summary

## Privacy & Security Note
No API keys, secrets, or real personal customer data are stored in this repository. Bookings are demo-only and kept in `sessionStorage` until reset.

## What I Learned
- Structuring semantic HTML, responsive CSS grid/flexbox layouts, and DOM validation logic in vanilla JavaScript.
- Testing edge cases (past dates, reload state, `360px` mobile width) against acceptance criteria.

## What I'd Improve Next
- Connect a backend and database so bookings persist across devices and prevent double-booked time slots.
- Add automated browser tests and full keyboard/ARIA tab-panel polish.