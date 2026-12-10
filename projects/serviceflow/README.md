# ServiceFlow — Service Business CRM

A browser-based CRM demo for small service businesses such as cleaning, maintenance, and repair teams.

## Features
- Dashboard with revenue, customers, jobs, pending invoices, and revenue chart
- Customer directory with search, type filters, create, edit, and delete
- Sales pipeline with lead stages and opportunity values
- Job scheduling with assignee, date, amount, and status tracking
- Estimates and invoices with status updates and mark-as-paid workflow
- Business reports with selectable CSV, JSON, and Excel (.xlsx) exports by data category
- Responsive layout and light/dark mode
- Resettable sample workspace

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static file server.

## Demo data and storage
ServiceFlow uses IndexedDB in the browser to persist workspace records. If IndexedDB is unavailable, it falls back to localStorage. Each visitor has a separate local workspace on that browser and device. There is no login, shared database, server-side storage, or cross-device synchronization. Clearing browser data can remove saved records. Use **Reset demo data** to restore the sample workspace.

## Technology
HTML, CSS, vanilla JavaScript, IndexedDB, localStorage, and SheetJS for Excel workbook exports. CSV and JSON exports work without the Excel library.

This is a portfolio demonstration. It does not process real payments, send invoices, or dispatch technicians.
