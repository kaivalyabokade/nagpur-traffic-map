/**
 * ─────────────────────────────────────────────────────────────────────
 *  NAGPUR ITMS — Mock Traffic Data  (mockData.js)
 *  Compatible with: TrafficMapModule v1.0
 *
 *  Exports:
 *    NAGPUR_CENTER, NAGPUR_ZOOM
 *    NAGPUR_JUNCTIONS  — 20 monitored intersections
 *    NAGPUR_ROUTES     — 10 road corridors
 *    NAGPUR_INCIDENTS  — active incident feed
 *    NAGPUR_LANDMARKS  — search index
 *    SYSTEM_STATS      — city-level aggregates
 * ─────────────────────────────────────────────────────────────────────
 */

const NAGPUR_CENTER = [21.1458, 79.0882];
const NAGPUR_ZOOM   = 13;

// ── JUNCTION DATA ─────────────────────────────────────────────────────
// Each entry = one monitored intersection / chowk in Nagpur City.
//
// Risk Score formula (computed externally, stored here):
//   R = 0.35×I + 0.25×D + 0.20×S + 0.20×V   (scale 0–100)
//   I = incident index, D = density, S = signal health, V = vehicle weight
//
// trafficDensity: "low" | "medium" | "high"
// signalStatus  : "active" | "faulty" | "manual"
// heatWeight    : 0.0–1.0  (used by Leaflet.heat)
// ─────────────────────────────────────────────────────────────────────

const NAGPUR_JUNCTIONS = [
  {
    id: 'jn_001', name: 'Sitabuldi Chowk', area: 'Central Nagpur',
    lat: 21.1458, lng: 79.0882,
    riskScore: 92, trafficDensity: 'high',
    incidents: 14, officersDeployed: 3, officersRequired: 4,
    signalStatus: 'active', heatWeight: 1.0,
    vehicles: 2840, avgWaitTime: 180, avgSpeed: 8,
    cameras: 4, cctvActive: true
  },
  {
    id: 'jn_002', name: 'Zero Mile Stone', area: 'Central Nagpur',
    lat: 21.1499, lng: 79.0826,
    riskScore: 78, trafficDensity: 'high',
    incidents: 9, officersDeployed: 2, officersRequired: 3,
    signalStatus: 'active', heatWeight: 0.85,
    vehicles: 2210, avgWaitTime: 140, avgSpeed: 14,
    cameras: 3, cctvActive: true
  },
  {
    id: 'jn_003', name: 'Itwari Railway Crossing', area: 'East Nagpur',
    lat: 21.1534, lng: 79.0998,
    riskScore: 85, trafficDensity: 'high',
    incidents: 11, officersDeployed: 2, officersRequired: 3,
    signalStatus: 'faulty', heatWeight: 0.92,
    vehicles: 2580, avgWaitTime: 210, avgSpeed: 6,
    cameras: 2, cctvActive: false
  },
  {
    id: 'jn_004', name: 'Dharampeth Square', area: 'West Nagpur',
    lat: 21.1346, lng: 79.0654,
    riskScore: 55, trafficDensity: 'medium',
    incidents: 4, officersDeployed: 1, officersRequired: 2,
    signalStatus: 'active', heatWeight: 0.60,
    vehicles: 1420, avgWaitTime: 85, avgSpeed: 22,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_005', name: 'Ambazari Junction', area: 'West Nagpur',
    lat: 21.1502, lng: 79.0522,
    riskScore: 38, trafficDensity: 'low',
    incidents: 2, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.35,
    vehicles: 820, avgWaitTime: 45, avgSpeed: 34,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_006', name: 'Shankar Nagar Square', area: 'North Nagpur',
    lat: 21.1556, lng: 79.0918,
    riskScore: 62, trafficDensity: 'medium',
    incidents: 6, officersDeployed: 2, officersRequired: 2,
    signalStatus: 'active', heatWeight: 0.65,
    vehicles: 1680, avgWaitTime: 95, avgSpeed: 20,
    cameras: 3, cctvActive: true
  },
  {
    id: 'jn_007', name: 'Wardha Road (MIHAN)', area: 'South Nagpur',
    lat: 21.1141, lng: 79.1018,
    riskScore: 72, trafficDensity: 'high',
    incidents: 8, officersDeployed: 2, officersRequired: 3,
    signalStatus: 'manual', heatWeight: 0.78,
    vehicles: 1980, avgWaitTime: 120, avgSpeed: 18,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_008', name: 'Kamptee Road Chowk', area: 'NE Nagpur',
    lat: 21.1701, lng: 79.1082,
    riskScore: 44, trafficDensity: 'low',
    incidents: 3, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.42,
    vehicles: 940, avgWaitTime: 55, avgSpeed: 30,
    cameras: 1, cctvActive: true
  },
  {
    id: 'jn_009', name: 'Ring Road Crossing', area: 'South Nagpur',
    lat: 21.1058, lng: 79.0726,
    riskScore: 48, trafficDensity: 'medium',
    incidents: 3, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.48,
    vehicles: 1100, avgWaitTime: 65, avgSpeed: 28,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_010', name: 'Gangangiri Chowk', area: 'SE Nagpur',
    lat: 21.1298, lng: 79.0918,
    riskScore: 68, trafficDensity: 'medium',
    incidents: 7, officersDeployed: 2, officersRequired: 2,
    signalStatus: 'active', heatWeight: 0.72,
    vehicles: 1750, avgWaitTime: 105, avgSpeed: 17,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_011', name: 'Civil Lines Square', area: 'Central Nagpur',
    lat: 21.1489, lng: 79.0836,
    riskScore: 58, trafficDensity: 'medium',
    incidents: 5, officersDeployed: 1, officersRequired: 2,
    signalStatus: 'active', heatWeight: 0.58,
    vehicles: 1380, avgWaitTime: 80, avgSpeed: 24,
    cameras: 3, cctvActive: true
  },
  {
    id: 'jn_012', name: 'Nagpur Railway Station', area: 'Central Nagpur',
    lat: 21.1458, lng: 79.0907,
    riskScore: 88, trafficDensity: 'high',
    incidents: 12, officersDeployed: 3, officersRequired: 4,
    signalStatus: 'active', heatWeight: 0.95,
    vehicles: 2650, avgWaitTime: 165, avgSpeed: 10,
    cameras: 6, cctvActive: true
  },
  {
    id: 'jn_013', name: 'Hingna T-Point', area: 'West Nagpur',
    lat: 21.1225, lng: 79.0418,
    riskScore: 32, trafficDensity: 'low',
    incidents: 1, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.28,
    vehicles: 640, avgWaitTime: 35, avgSpeed: 42,
    cameras: 1, cctvActive: true
  },
  {
    id: 'jn_014', name: 'Kalamna Market', area: 'North Nagpur',
    lat: 21.1856, lng: 79.1198,
    riskScore: 41, trafficDensity: 'low',
    incidents: 2, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.38,
    vehicles: 780, avgWaitTime: 48, avgSpeed: 36,
    cameras: 1, cctvActive: false
  },
  {
    id: 'jn_015', name: 'Cotton Market Square', area: 'Central Nagpur',
    lat: 21.1534, lng: 79.0838,
    riskScore: 76, trafficDensity: 'high',
    incidents: 9, officersDeployed: 2, officersRequired: 3,
    signalStatus: 'faulty', heatWeight: 0.82,
    vehicles: 2100, avgWaitTime: 135, avgSpeed: 13,
    cameras: 3, cctvActive: true
  },
  {
    id: 'jn_016', name: 'Variety Square', area: 'Central Nagpur',
    lat: 21.1421, lng: 79.0818,
    riskScore: 80, trafficDensity: 'high',
    incidents: 10, officersDeployed: 2, officersRequired: 3,
    signalStatus: 'active', heatWeight: 0.88,
    vehicles: 2280, avgWaitTime: 150, avgSpeed: 11,
    cameras: 4, cctvActive: true
  },
  {
    id: 'jn_017', name: 'Ramdaspeth Square', area: 'S-Central Nagpur',
    lat: 21.1358, lng: 79.0854,
    riskScore: 50, trafficDensity: 'medium',
    incidents: 4, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.52,
    vehicles: 1180, avgWaitTime: 70, avgSpeed: 26,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_018', name: 'Airport Road Junction', area: 'South Nagpur',
    lat: 21.0921, lng: 79.0472,
    riskScore: 35, trafficDensity: 'low',
    incidents: 2, officersDeployed: 1, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.32,
    vehicles: 720, avgWaitTime: 40, avgSpeed: 40,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_019', name: 'Manewada Cross', area: 'SE Nagpur',
    lat: 21.1058, lng: 79.1138,
    riskScore: 58, trafficDensity: 'medium',
    incidents: 5, officersDeployed: 1, officersRequired: 2,
    signalStatus: 'active', heatWeight: 0.56,
    vehicles: 1320, avgWaitTime: 78, avgSpeed: 23,
    cameras: 2, cctvActive: true
  },
  {
    id: 'jn_020', name: 'Koradi Road Chowk', area: 'North Nagpur',
    lat: 21.1836, lng: 79.0718,
    riskScore: 29, trafficDensity: 'low',
    incidents: 1, officersDeployed: 0, officersRequired: 1,
    signalStatus: 'active', heatWeight: 0.25,
    vehicles: 480, avgWaitTime: 28, avgSpeed: 48,
    cameras: 1, cctvActive: true
  }
];

// ── ROUTE / ROAD SEGMENT DATA ─────────────────────────────────────────
// Each route is a polyline connecting junctions.
// congestionLevel: "low" | "medium" | "high"
// coords: [[lat, lng], ...]  (Leaflet-ready)

const NAGPUR_ROUTES = [
  {
    id: 'rt_001', name: 'Wardha Road Corridor',
    coords: [[21.1458,79.0882],[21.1380,79.0920],[21.1298,79.0918],[21.1220,79.0968],[21.1141,79.1018]],
    congestionLevel: 'high', avgSpeed: 12, incidentCount: 5, lengthKm: 8.2
  },
  {
    id: 'rt_002', name: 'Central Avenue',
    coords: [[21.1499,79.0826],[21.1489,79.0836],[21.1458,79.0882],[21.1458,79.0907]],
    congestionLevel: 'high', avgSpeed: 10, incidentCount: 8, lengthKm: 2.1
  },
  {
    id: 'rt_003', name: 'Amravati Road',
    coords: [[21.1499,79.0826],[21.1420,79.0720],[21.1346,79.0654],[21.1280,79.0540],[21.1225,79.0418]],
    congestionLevel: 'medium', avgSpeed: 22, incidentCount: 3, lengthKm: 9.4
  },
  {
    id: 'rt_004', name: 'Kamptee Road',
    coords: [[21.1534,79.0998],[21.1600,79.1020],[21.1640,79.1048],[21.1701,79.1082]],
    congestionLevel: 'low', avgSpeed: 32, incidentCount: 2, lengthKm: 7.1
  },
  {
    id: 'rt_005', name: 'Ring Road South',
    coords: [[21.1058,79.0726],[21.1058,79.1138],[21.1141,79.1018]],
    congestionLevel: 'medium', avgSpeed: 28, incidentCount: 2, lengthKm: 11.2
  },
  {
    id: 'rt_006', name: 'Koradi Road',
    coords: [[21.1556,79.0918],[21.1680,79.0818],[21.1836,79.0718]],
    congestionLevel: 'low', avgSpeed: 38, incidentCount: 1, lengthKm: 10.6
  },
  {
    id: 'rt_007', name: 'Cotton Market — Itwari',
    coords: [[21.1534,79.0838],[21.1534,79.0918],[21.1534,79.0998]],
    congestionLevel: 'high', avgSpeed: 9, incidentCount: 7, lengthKm: 3.2
  },
  {
    id: 'rt_008', name: 'Hingna Road',
    coords: [[21.1346,79.0654],[21.1290,79.0540],[21.1225,79.0418]],
    congestionLevel: 'low', avgSpeed: 40, incidentCount: 1, lengthKm: 8.8
  },
  {
    id: 'rt_009', name: 'Airport Road',
    coords: [[21.1058,79.0726],[21.0990,79.0598],[21.0921,79.0472]],
    congestionLevel: 'low', avgSpeed: 42, incidentCount: 1, lengthKm: 9.1
  },
  {
    id: 'rt_010', name: 'Shankar Nagar — Kalamna',
    coords: [[21.1556,79.0918],[21.1640,79.0998],[21.1720,79.1080],[21.1856,79.1198]],
    congestionLevel: 'medium', avgSpeed: 24, incidentCount: 3, lengthKm: 12.4
  }
];

// ── ACTIVE INCIDENTS ──────────────────────────────────────────────────
const NAGPUR_INCIDENTS = [
  { id:'inc_001', type:'Major Accident',      location:'Sitabuldi Chowk',       time:'08:42', severity:'high',   description:'Multi-vehicle collision, outer lane blocked' },
  { id:'inc_002', type:'Signal Malfunction',  location:'Itwari Railway Crossing',time:'09:15', severity:'high',   description:'Signal offline — manual traffic control needed' },
  { id:'inc_003', type:'Vehicle Breakdown',   location:'Cotton Market Square',   time:'09:48', severity:'medium', description:'Heavy truck breakdown blocking left lane' },
  { id:'inc_004', type:'Road Work',           location:'Dharampeth Square',      time:'07:30', severity:'medium', description:'Municipal repair — right lane closed' },
  { id:'inc_005', type:'Minor Accident',      location:'Gangangiri Chowk',       time:'10:22', severity:'medium', description:'Two-wheeler collision, police on scene' },
  { id:'inc_006', type:'VIP Convoy',          location:'Civil Lines Square',     time:'11:00', severity:'low',    description:'Convoy movement — 15 min expected delay' }
];

// ── SEARCH LANDMARK INDEX ─────────────────────────────────────────────
const NAGPUR_LANDMARKS = [
  { name:'Sitabuldi Chowk',         lat:21.1458, lng:79.0882 },
  { name:'Zero Mile Stone',          lat:21.1499, lng:79.0826 },
  { name:'Nagpur Railway Station',   lat:21.1458, lng:79.0907 },
  { name:'Itwari Railway Crossing',  lat:21.1534, lng:79.0998 },
  { name:'Cotton Market Square',     lat:21.1534, lng:79.0838 },
  { name:'Variety Square',           lat:21.1421, lng:79.0818 },
  { name:'Civil Lines Square',       lat:21.1489, lng:79.0836 },
  { name:'Shankar Nagar Square',     lat:21.1556, lng:79.0918 },
  { name:'Ambazari Lake Junction',   lat:21.1502, lng:79.0522 },
  { name:'Dharampeth Square',        lat:21.1346, lng:79.0654 },
  { name:'Wardha Road MIHAN',        lat:21.1141, lng:79.1018 },
  { name:'Kamptee Road Chowk',       lat:21.1701, lng:79.1082 },
  { name:'Ring Road Crossing',       lat:21.1058, lng:79.0726 },
  { name:'Hingna T-Point',           lat:21.1225, lng:79.0418 },
  { name:'Airport Road Junction',    lat:21.0921, lng:79.0472 },
  { name:'Kalamna Market',           lat:21.1856, lng:79.1198 },
  { name:'Koradi Road Chowk',        lat:21.1836, lng:79.0718 },
  { name:'Ramdaspeth Square',        lat:21.1358, lng:79.0854 },
  { name:'Manewada Cross',           lat:21.1058, lng:79.1138 },
  { name:'Gangangiri Chowk',         lat:21.1298, lng:79.0918 }
];

// ── SYSTEM-LEVEL AGGREGATES ────────────────────────────────────────────
const SYSTEM_STATS = {
  totalOfficers:      42,
  deployedOfficers:   28,
  availableOfficers:  14,
  activeIncidents:    3,
  faultySignals:      2,
  cctvOffline:        2,
  totalVehicles:      24240,
  avgCitySpeed:       22,    // km/h
  highRiskZones:      6,
  mediumRiskZones:    7,
  lowRiskZones:       7,
  lastUpdated:        new Date().toISOString()
};
