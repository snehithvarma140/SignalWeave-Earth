# SignalWeave Earth

A city-level environmental intelligence and early-warning web application. It combines public model forecasts, dated official groundwater assessments, transparent environmental indicators, and evidence-based signal analysis.

## Implemented modules

- Animated atmospheric authentication: moving clouds, layered planet, rainfall and wind transitions, responsive design, reduced-motion support.
- Nine-city current weather and 7-day forecast, 5-day modeled US AQI, PM2.5/PM10 and ECMWF monthly climate outlook.
- CGWB 2025 groundwater baselines for six city-associated districts/territories, with explicitly assumption-based annual water stress scenarios.
- Live environmental watch indicators; sourced report entry, deduplication, keyword grouping, seven-day comparison, unsupervised TF-IDF/cosine text clustering.
- GDELT public news candidate headline feed, with graceful unavailability handling.
- Supabase email/password registration, sign-in, password recovery, sign-out and per-user report data isolation; report removal.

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

- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (CAMS model, US AQI; not CPCB station data)
- [ECMWF seasonal forecasts via Open-Meteo](https://open-meteo.com/en/docs/seasonal-forecast-api), anomalies relative to model climatology
- [Central Ground Water Board](https://cgwb.gov.in/), 2025 district-level resource assessments: [Telangana](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2123), [Andhra Pradesh](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2096), [Delhi](https://cgwb.gov.in/cgwbpnm/public/publication-detail/2103)
- [GDELT DOC 2.0](https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/), candidate headlines and links, not verified incident data.

No fabricated data, direct crisis-probability estimates, fine-grained well depth or deterministic long-term weather predictions are presented. The environmental indicators and text clustering are not calibrated emergency forecasts. This project is not an emergency service.

## Automated verification

```bash
npm test
npm run build
```

The automated tests cover data URL construction, official baseline consistency, water scenario accounting, deduplication, source-count rules, TF-IDF grouping, automatic indicator handling, and news metadata normalization. Production launch still requires deployed-browser and verified-account end-to-end testing.
