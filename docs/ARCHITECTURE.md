# Application architecture

```mermaid
flowchart LR
  U[Citizen or analyst] --> UI[Responsive Next.js UI]
  UI --> A[Supabase Auth]
  UI --> DB[(Private reports with RLS)]
  UI --> API[Server environmental data routes]
  API --> W[Open-Meteo weather and ERA5]
  API --> AQ[CAMS model air quality]
  API --> C[ECMWF SEAS5 climate outlook]
  API --> N[GDELT candidate news]
  D[CGWB 2025 resources and Jan 2026 stations] --> UI
  UI --> ML[TF-IDF clustering + evidence-based indicators]
  ML --> DASH[City dashboard and watchlist]
```

The **public dashboard** is available without an account. Reports submitted in a signed-in workspace are stored in a dedicated Supabase project and scoped by row-level security. Anonymous browsing does not expose other users' reports. Guest reports exist only for the current application session.

The **data layer** allows only application-supported city coordinates. Public server API requests use bounded timeouts, explicit provider URLs, cache revalidation and partial failure handling. The selected city is never sent as an unchecked destination URL. Forecasts are labeled by source and time horizon; missing data is not invented.

**Signal intelligence:** 7-day vs previous 7-day report counts, named-source diversity, deduplication, TF-IDF/cosine clustering and transparent environmental thresholds. The model is descriptive and unsupervised, not a trained generative model or calibrated crisis forecast.

**Groundwater:** annual resource and extraction baselines are distinct from observed depth to water. Data from CGWB's January 2026 publication is a small sample of up to eight nearest distinct-coordinate readings inside 25 km of each city's reference point. The scenario tool uses documented annual input volumes and an explicit extraction-growth parameter. It does not estimate aquifer storage or convert water deficit into well depth.

**Deployment checklist:** configure Vercel environment variables with the publishable settings from the dedicated Supabase project; configure the exact production origin in Supabase authentication redirects; verify email confirmation/reset and account isolation before public use.
