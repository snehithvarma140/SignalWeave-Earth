# SignalWeave Earth

A city-level environmental intelligence and early-warning web application. It combines public model forecasts, dated official groundwater assessments, transparent environmental indicators, and evidence-based signal analysis.

## Application preview

![Animated environmental login](docs/screenshots/login.webp)

![City intelligence dashboard](docs/screenshots/dashboard.webp)

![Nearby groundwater station readings](docs/screenshots/water.webp)

Screenshots are from the tested local production build; values are dated model outputs and should not be treated as current observations.

## Implemented modules

- Animated atmospheric authentication: moving clouds, layered planet, rainfall and wind transitions, responsive design, reduced-motion support.
- Nine-city current weather and 7-day forecast, 5-day modeled US AQI, PM2.5/PM10, ECMWF monthly climate outlook and two 30-day historical ERA5 periods.
- CGWB 2025 groundwater baselines for six city-associated districts/territories and 71 dated January 2026 monitoring-well records across nine city reference areas, with explicitly assumption-based annual water stress scenarios.
- Live environmental watch indicators; sourced report entry, deduplication, keyword grouping, seven-day comparison, unsupervised TF-IDF/cosine text clustering.
- GDELT public news candidate headline feed, with graceful unavailability handling.
- Supabase email/password registration, sign-in, password recovery, sign-out and per-user report data isolation; report removal.

## Public prototype access

Sign in with `abc123@gmail.com` / `abc_123` for a public, session-only prototype workspace. This pair is intentionally public; it is not a Supabase account, and it does not grant access to private data. Regular email/password registration and per-user storage remain separate.

## Architecture

See [architecture and methodology](docs/ARCHITECTURE.md). The application uses lightweight CSS animations and wind transitions, a Next.js frontend and API handlers, Supabase Auth plus row-level-secured reports, and local text clustering.

## Run locally

Requires Node.js 22+ and npm. Install dependencies only inside the project folder.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Public environmental dashboard works without account configuration.
Copy `.env.example` to `.env.local` and configure the dedicated Supabase project's URL and **publishable** key to enable authentication and saved reports. Never put a secret or service-role key in NEXT_PUBLIC variables or the repository.

## Database

Apply `database/schema.sql` once to a fresh Supabase project. It grants authenticated users selective read/insert/delete privileges with row-level policies restricting each report to its owner's ID. Anonymous access is revoked. Deployments must configure Auth Site URL and allowed redirect URLs for email verification.

## Vercel

Import this GitHub repository as a Next.js application. Keep its default root directory, install command and build command. Add the two values from `.env.local` to Vercel's environment settings; rebuild after changing them. Set the actual deployed origin in Supabase Authentication URL Configuration and test email verification and account sign-in. Only publish as a non-commercial educational project on a free plan if eligible.

## Data and interpretation

The reproducible groundwater station subset is in `database/datasets/groundwater-observations-jan-2026.csv`, and the extraction utility is in `scripts/extract_groundwater.py`. Data files are small and should remain separate from local dependency caches.


- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (CAMS model, US AQI; not CPCB station data)
- [ECMWF seasonal forecasts via Open-Meteo](https://open-meteo.com/en/docs/seasonal-forecast-api), anomalies relative to model climatology
- [Central Ground Water Board](https://cgwb.gov.in/), 2025 district-level resource assessments: [Telangana](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2123), [Andhra Pradesh](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2096), [Delhi](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2103)
- [CGWB January 2026 water depth dataset](https://cgwb.gov.in/wl_data/January_2026.pdf) and [ERA5 historical weather](https://open-meteo.com/en/docs/historical-weather-api)
- [GDELT DOC 2.0](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/), candidate headlines and links, not verified incident data.

No fabricated data, direct crisis-probability estimates, fine-grained well depth or deterministic long-term weather predictions are presented. The environmental indicators and text clustering are not calibrated emergency forecasts. This project is not an emergency service.

## Automated verification

```bash
npm test
npm run build
```

The automated tests cover data URL construction, official baseline consistency, water scenario accounting, deduplication, source-count rules, TF-IDF grouping, automatic indicator handling, and news metadata normalization. A headless Chromium smoke test passed the login page, guest dashboard, climate and air pages, water scenario, report creation/removal and password recovery view, including mobile overflow checks and no page errors. Production is hosted at https://signalweave-earth.vercel.app. Verified personal-account signup/sign-in/persistence still requires live email verification. GDELT returned a service error during integration testing; the app correctly displays an unavailable state instead of fabricated headlines.

### Optional browser smoke test

For UI verification, install the Playwright test client separately with `npm install --no-save playwright` and have Chromium available (or use `BROWSER_EXECUTABLE` to point to an installed browser). Run the app on port 3000, then run `node scripts/browser-smoke.mjs` in another terminal. `APP_URL` may be set to a deployed preview. This exercises the guest area only and does not create real accounts or write personal data.
