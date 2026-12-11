# MarketInsight B2B Dashboard

A sales analytics dashboard prototype for distributor performance, category results and SKU velocity.

## What is in the project

- KPI cards for average daily sales volume, unique invoices, order bookers operated and SKUs per shop
- An order-booker performance matrix with heatmap-style intensity
- SKU velocity rankings and sales trend charts
- Filters and chart views built with React, TypeScript and Recharts

## Current progress

The dashboard UI is implemented in `src/App.tsx`. Its records are currently embedded sample data for Rauf Sons, so update the source data or connect a validated data feed before relying on the metrics. The repository includes standard Vite scripts.

## Run locally

```sh
npm install
npm run dev
```

The page uses the data currently defined in `src/App.tsx`.
