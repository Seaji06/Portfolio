# StockPilot — Inventory Management Demo

A browser-based inventory management demo built for the Cedric John Lim portfolio.

## Features
- Product create, edit, delete, search, and category/status filters
- Stock-in and stock-out adjustments with activity history
- Low-stock and out-of-stock indicators
- Inventory value and stock-health dashboard
- CSV inventory export
- Sample data and reset-to-demo action
- Responsive desktop and mobile layout

## Technology
HTML, CSS, vanilla JavaScript, and IndexedDB for persistent device-local data. No server, account, API key, or paid database is required.

## Run locally
Open this folder through a local static server such as VS Code Live Server. IndexedDB requires a browser origin; do not open with a file URL.

## Data and privacy
This is a portfolio demo, not a production inventory service. Data is stored in IndexedDB in the visitor's browser. Each visitor has a separate local database. Data does not sync across devices or between visitors. Clearing browser site data removes the demo data.

## Deploy
After merging to main, the app will be available at:
https://seaji06.github.io/Portfolio/projects/stockpilot/
