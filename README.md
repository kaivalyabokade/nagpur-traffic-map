# Traffic Map Visualization Module
### NAGPUR ITMS — Hackathon Module Documentation

---

## Files Created

| File | Purpose |
|---|---|
| `index.html` | ⭐ **Full standalone prototype** — open in browser |
| `TrafficMapModule.js` | Reusable module class (integrate into main app) |
| `TrafficMapModule.css` | Scoped styles (prefix `tm-`, no global pollution) |
| `mockData.js` | Mock data: 20 junctions, 10 routes, incidents, landmarks |

---

## Quick Start (Demo)

Just open `index.html` in any modern browser. No build step required.

```
traffic-map-module/
└── index.html   ← double-click to run
```

---

## Integration into Main App

### Step 1 — Copy files into your project
```
your-project/
└── modules/
    └── traffic-map/
        ├── TrafficMapModule.js
        ├── TrafficMapModule.css
        └── mockData.js
```

### Step 2 — Add to your HTML
```html
<!-- In <head> -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<link rel="stylesheet" href="./modules/traffic-map/TrafficMapModule.css" />

<!-- Mount point -->
<div id="traffic-map" style="height: 500px;"></div>

<!-- Before </body> -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js"></script>
<script src="./modules/traffic-map/mockData.js"></script>
<script src="./modules/traffic-map/TrafficMapModule.js"></script>
```

### Step 3 — Initialize
```js
const tm = new TrafficMapModule({
  containerId:     'traffic-map',      // ID of your mount div
  junctions:       NAGPUR_JUNCTIONS,  // from mockData.js or your API
  routes:          NAGPUR_ROUTES,
  incidents:       NAGPUR_INCIDENTS,
  center:          [21.1458, 79.0882], // Nagpur
  zoom:            13,
  onJunctionClick: (junction) => {     // optional callback
    console.log('Clicked:', junction.name, 'Risk:', junction.riskScore);
  }
});
```

---

## Public API

```js
// Replace all data and refresh map layers
tm.updateData({ junctions, routes, incidents });

// Show/hide a layer
tm.setLayer('heatmap',  true);   // layers: heatmap | routes | signals | zones
tm.setLayer('routes',   false);

// Fly camera to coordinates
tm.flyTo(21.1458, 79.0882, 16);

// Clean up (remove map + listeners)
tm.destroy();
```

---

## Junction Data Format

```js
{
  id:               'jn_001',          // unique string
  name:             'Sitabuldi Chowk', // display name
  area:             'Central Nagpur',  // zone label
  lat:              21.1458,           // latitude (number)
  lng:              79.0882,           // longitude (number)
  riskScore:        92,                // 0–100 (computed by your backend)
  trafficDensity:   'high',            // 'low' | 'medium' | 'high'
  incidents:        14,                // incident count (last 30 days)
  officersDeployed: 3,                 // current deployment
  officersRequired: 4,                 // recommended deployment
  signalStatus:     'active',          // 'active' | 'faulty' | 'manual'
  heatWeight:       1.0,               // 0.0–1.0 (controls heatmap intensity)
  vehicles:         2840,              // live vehicle count
  avgWaitTime:      180,               // seconds
  avgSpeed:         8,                 // km/h
  cameras:          4,                 // number of CCTV cameras
  cctvActive:       true               // all cameras online?
}
```

## Route Data Format

```js
{
  id:               'rt_001',
  name:             'Wardha Road Corridor',
  coords:           [[21.1458, 79.0882], [21.1141, 79.1018]], // LatLng array
  congestionLevel:  'high',     // 'low' | 'medium' | 'high'
  avgSpeed:         12,         // km/h
  incidentCount:    5,
  lengthKm:         8.2
}
```

---

## Dependencies

| Library | Version | CDN |
|---|---|---|
| Leaflet.js | 1.9.4 | `https://unpkg.com/leaflet@1.9.4/dist/leaflet.js` |
| Leaflet.heat | 0.2.0 | `https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js` |

No npm, no build tools, no framework lock-in.

---

## Problem Statement B — Coverage Checklist

| Requirement | Status | Where |
|---|---|---|
| Traffic-risk scoring model | ✅ | Formula shown in left panel + score on each marker |
| Interactive heatmap (hi/med/lo) | ✅ | Leaflet.heat layer with gradient |
| Ranked list of locations | ✅ | Right panel — Ranking tab, sorted by risk score |
| Personnel-allocation algorithm | ✅ | Right panel — Deploy tab, current vs optimal |
| Dynamic redeployment (simulated incident) | ✅ | "Simulate Incident" button + redeployment modal |
| High-risk unmanned locations | ✅ | 🔴 UNMANNED tag in leaderboard |
| Explainable recommendations | ✅ | Formula displayed, "Why?" in popup, modal shows reasoning |
| Existing vs recommended comparison | ✅ | Deploy tab — current officers vs optimal side-by-side |
| Simple control-room dashboard | ✅ | Full 3-panel layout with live stats, header, status bar |
