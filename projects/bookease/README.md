# BookEase — Appointment Booking System

A browser-based appointment management demo for small service businesses.

## Features
- Dashboard with today's appointments, upcoming bookings, customer count, and booking value
- Appointment creation, editing, cancellation, status tracking, and search/filter
- Customer directory with create, edit, delete, and search
- Service catalog with duration and pricing
- Team directory with staff specialties
- Staff conflict prevention for appointments booked at the same date and time
- Responsive layout, dark mode, and resettable sample data

## Run locally
Open `index.html` in a modern browser, or serve this folder with a static file server.

## Demo data and storage
BookEase stores data in IndexedDB with a localStorage fallback. Each visitor has a separate workspace in their browser and on that device. There is no account, shared backend, server-side booking, email/SMS notification, or cross-device synchronization. Clearing browser data can remove saved records. Use **Reset demo data** to restore the sample workspace.

## Technology
HTML, CSS, vanilla JavaScript, IndexedDB, and localStorage.
