# FireAlert

An interactive academic technology-feasibility prototype for early wildfire detection and citizen protection, intended for residents near forests in Greece. All application text is Greek.

**This is not a real emergency warning service. All sensor readings, locations, and emergency scenarios are simulated. No connection to 112 or public authorities exists.**

## Installation

Requires Node.js 22+ and Bun (or npm).

```sh
bun install
bun run dev
```

Open the local address printed by Vite. With npm, use `npm install` and `npm run dev` instead.

```sh
bun run test     # simulation and routing checks
bun run build   # production build
bun run preview # preview production build
```

## Prototype

- React 19, TanStack Start, TypeScript, Tailwind CSS v4, and Leaflet.
- OpenStreetMap street map centered on Chania, Crete, with standard attribution. Map tiles require internet access, but no API key.
- A blue simulated user location and three clickable sensor stations near Perivolia, Mournies, and Nerokourou.
- Temperature, humidity, smoke status, station location and measurement timestamp.
- Normal: 28°C, humidity 48%, no smoke; green risk indicator.
- Possible wildfire: 39°C, humidity 19%, smoke detected; orange, explicitly unconfirmed sensor alert.
- Fictional official warning: red, explicitly simulated emergency message. Sensor measurements remain at the possible-wildfire values.
- Shared scenario state immediately updates the phone, map markers, measurements and smartwatch.
- Visual watch vibration on alert delivery; acknowledgement is reflected on both devices and resets on each scenario selection.
- Protection instructions and prototype-information panels.
- Side-by-side desktop devices and stacked mobile layout, with reduced-motion support.

No authentication, database, private keys, or external sensor APIs. State lives only in memory and resets on page reload. The measurement time updates when a scenario is selected; the initial time is a fixed simulated value. Safety text is general information, not a substitute for instructions from emergency services.

## Source structure

`src/lib/firealert.ts` contains the scenarios and station data. `src/components/firealert/AreaMap.tsx` imports Leaflet after mounting to keep browser-only code outside SSR. `src/routes/index.tsx` shares simulation state across both devices. Design tokens and device styling live in `src/styles.css`.
