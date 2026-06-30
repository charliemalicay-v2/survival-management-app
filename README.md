# Survival Management App

A Next.js application for tracking survivors, managing resources, and monitoring infection status in a post-apocalyptic scenario.

Built with **Next.js 16**, **Tailwind v4**, **MUI v9**, **ShadCN UI**, and **Redux Toolkit**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — stat cards, resource tracking, charts |
| `/survivor-list` | Survivor list with table, filters, pagination, and add modal |

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (app directory, Turbopack) |
| UI | Tailwind v4 + MUI v9 + ShadCN (Radix primitives) |
| State | Redux Toolkit |
| Charts | Recharts v3 |
| Map | Leaflet / react-leaflet |
| Icons | Lucide React, Iconify |
| Tables | MUI X DataGrid v9 → custom Tailwind table |
| Forms | MUI → ShadCN Input / Select / Switch |

## Project Structure

```
app/                     # Next.js app directory
├── dashboardSlice.ts    # Dashboard Redux slice
├── survivor-list/       # Survivor list route + slice
components/
├── ui/                  # ShadCN primitives (card, chart, dialog, input, etc.)
├── charts/              # Recharts chart components
├── FormAddSurvivor/     # Add survivor form
├── Map/                 # Leaflet map with draggable marker
├── DashboardPanel.tsx   # Dashboard page
└── ListPanel.tsx        # Survivor list page
redux/
├── store.ts             # Redux store config
└── storeProvider.tsx    # Provider wrapper
styles/
├── globals.css          # Tailwind v4 + ShadCN CSS variables
└── custom.css           # Additional styles
```
