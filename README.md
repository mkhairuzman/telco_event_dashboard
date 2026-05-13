# Telco Event Dashboard

Frontend-only, single-page responsive telecom monitoring dashboard built for an event-day operations view. No backend, no API, no auth — all data is static/dummy.

## Stack

- React 18 + TypeScript
- Vite 8
- Tailwind CSS 3
- Recharts (composed area + line charts)
- Lucide React (icons)

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Features

- DATA TRAFFIC composed chart + premium metric panel
- VoLTE Traffic + Top Cities support cards
- SWE Movement dual-axis chart + summary cards
- Point Of Interest + Route Coverage categories
- Top Application list with real brand logos
- Segmented filter tabs (All / Traffic / Movement / Application)
- Custom calendar popover with shortcuts + time selector
- Refresh Data button with simulated reload + toast
- Click any card / row to open a detail modal (backdrop blur, Esc/click-outside to close)
- OperatorXSans font loaded locally from `public/fonts/`
- Responsive: desktop, laptop, tablet, mobile

## Notes

- App logos in `public/app-logos/` are sourced from simple-icons (CC0).
- No real telco data; numbers are illustrative.
