# SignalWeave Earth — implementation checkpoint
Build: Next.js production build successful. Automated tests: 14/14.
Live Hyderabad endpoint smoke test returned weather, air quality, seasonal forecasts and all 60 historical daily records; invalid city returns HTTP 400.

Implemented:
- Original animated login UI with rain, clouds, layered globe, and wind transition.
- Supabase email/password registration, sign-in, password recovery and sign-out; free dedicated project configured locally.
- Nine-city weather, modeled air quality, monthly climate outlook, and 60 days of ERA5 history.
- CGWB 2025 resource baselines for six cities plus 71 actual dated January 2026 well observations across nine cities.
- Transparent water resource-extraction scenario calculator.
- Manual evidence report submission, grouping, deduplication and trend alerts.
- SQL schema with per-user row-level security for reports.
- Responsive layout with source and data limitation explanations.

Not yet production-ready:
- Initial GitHub source push completed.
- Dedicated Supabase project provisioned and schema applied; anonymous table reads blocked, RLS enabled, security advisor reported no findings. Invalid sign-in correctly rejected. Full verified-account signup and report-persistence test still pending.
- Automatic environmental forecast indicators and local TF-IDF report clustering implemented; GDELT candidate headline ingestion added with graceful failure (live provider currently unavailable); external advanced semantic model remains optional.
- Local Chromium browser smoke tests passed login, guest dashboard, climate, air, scenario, report creation/removal, password-recovery view and mobile overflow checks without page errors; deployed verified-account flow and Vercel remain.

Run locally: npm ci; npm run dev; visit localhost:3000.
Public dashboard works without account keys; signed-in persistence requires the database schema and .env.local values in .env.example. Do not commit .env.local.
