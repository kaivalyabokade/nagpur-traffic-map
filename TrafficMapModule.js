/**
 * ─────────────────────────────────────────────────────────────────────
 *  TrafficMapModule.js  —  NAGPUR ITMS  (v1.0)
 *
 *  Self-contained, reusable Leaflet-based traffic map module.
 *
 *  DEPENDENCIES (load via CDN before this script):
 *    • Leaflet 1.9.4   — https://unpkg.com/leaflet@1.9.4/dist/leaflet.js
 *    • Leaflet.heat    — https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js
 *    • TrafficMapModule.css  (companion stylesheet)
 *
 *  USAGE:
 *    const tm = new TrafficMapModule({
 *      containerId : 'my-map-div',
 *      junctions   : NAGPUR_JUNCTIONS,   // from mockData.js or your API
 *      routes      : NAGPUR_ROUTES,
 *      incidents   : NAGPUR_INCIDENTS,
 *      center      : [21.1458, 79.0882],
 *      zoom        : 13,
 *      onJunctionClick : (junction) => { ... }
 *    });
 *
 *  PUBLIC API:
 *    tm.updateData({ junctions, routes, incidents })  — refresh all layers
 *    tm.setLayer(name, visible)                       — show/hide a layer
 *    tm.flyTo(lat, lng, zoom)                         — animate camera
 *    tm.destroy()                                     — clean up
 * ─────────────────────────────────────────────────────────────────────
 */

class TrafficMapModule {

  // ── Constructor ──────────────────────────────────────────────────────
  constructor(config = {}) {
    this._containerId     = config.containerId || 'traffic-map';
    this._junctions       = config.junctions   || [];
    this._routes          = config.routes      || [];
    this._incidents       = config.incidents   || [];
    this._center          = config.center      || [21.1458, 79.0882];
    this._zoom            = config.zoom        || 13;
    this._onJunctionClick = config.onJunctionClick || null;
    this._onLayerToggle   = config.onLayerToggle   || null;

    this._map     = null;
    this._layers  = { heatmap: null, routes: null, signals: null, zones: null };
    this._visible = { heatmap: true, routes: true, signals: true, zones: true };
    this._markers = {};      // junctionId → Leaflet marker
    this._simTimer = null;

    this._init();
  }

  // ── Public API ────────────────────────────────────────────────────────

  /**
   * Replace all data and rebuild every map layer.
   * @param {object} data  — { junctions?, routes?, incidents? }
   */
  updateData(data = {}) {
    if (data.junctions) this._junctions = data.junctions;
    if (data.routes)    this._routes    = data.routes;
    if (data.incidents) this._incidents = data.incidents;
    this._rebuildAll();
  }

  /**
   * Show or hide a named layer.
   * @param {'heatmap'|'routes'|'signals'|'zones'} name
   * @param {boolean} visible
   */
  setLayer(name, visible) {
    if (!(name in this._layers)) return;
    this._visible[name] = visible;

    const layer = this._layers[name];
    if (!layer) return;

    if (visible) {
      layer.addTo(this._map);
    } else {
      this._map.removeLayer(layer);
    }

    if (this._onLayerToggle) this._onLayerToggle(name, visible);
  }

  /** Pan + zoom the map camera. */
  flyTo(lat, lng, zoom = 15) {
    this._map.flyTo([lat, lng], zoom, { duration: 1.2, easeLinearity: 0.25 });
  }

  /** Remove map and all listeners. */
  destroy() {
    if (this._simTimer) clearInterval(this._simTimer);
    if (this._map)      this._map.remove();
    this._map = null;
  }

  // ── Internal — Init ───────────────────────────────────────────────────

  _init() {
    const container = document.getElementById(this._containerId);
    if (!container) {
      console.error(`[TrafficMapModule] No element found with id="${this._containerId}"`);
      return;
    }

    // Leaflet map — dark CartoDB tiles
    this._map = L.map(this._containerId, {
      center:         this._center,
      zoom:           this._zoom,
      zoomControl:    false,
      attributionControl: true
    });

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> | OSM contributors',
        subdomains:  'abcd',
        maxZoom:     19
      }
    ).addTo(this._map);

    L.control.zoom({ position: 'bottomright' }).addTo(this._map);

    // Init layer groups
    this._layers.routes  = L.layerGroup();
    this._layers.signals = L.layerGroup();
    this._layers.zones   = L.layerGroup();

    this._rebuildAll();
  }

  // ── Internal — Layer Builders ─────────────────────────────────────────

  _rebuildAll() {
    this._buildHeatmap();
    this._buildRoutes();
    this._buildJunctionMarkers();
    this._buildRiskZones();
  }

  _buildHeatmap() {
    // Remove existing heatmap layer
    if (this._layers.heatmap) {
      this._map.removeLayer(this._layers.heatmap);
    }

    const points = this._junctions.map(j => [j.lat, j.lng, j.heatWeight]);

    this._layers.heatmap = L.heatLayer(points, {
      radius: 55,
      blur:   35,
      maxZoom: 17,
      max:    1.0,
      gradient: {
        0.00: '#006400',
        0.25: '#30d158',
        0.45: '#e3b341',
        0.60: '#ff9f0a',
        0.78: '#ff6b30',
        1.00: '#ff3b30'
      }
    });

    if (this._visible.heatmap) this._layers.heatmap.addTo(this._map);
  }

  _buildRoutes() {
    this._layers.routes.clearLayers();

    const colorMap = { high: '#ff3b30', medium: '#ff9f0a', low: '#30d158' };
    const weightMap = { high: 6, medium: 4, low: 3 };
    const opacityMap = { high: 0.85, medium: 0.65, low: 0.55 };

    this._routes.forEach(route => {
      const color   = colorMap[route.congestionLevel]   || '#aaa';
      const weight  = weightMap[route.congestionLevel]  || 3;
      const opacity = opacityMap[route.congestionLevel] || 0.6;

      const poly = L.polyline(route.coords, {
        color, weight, opacity,
        lineCap: 'round', lineJoin: 'round'
      });

      poly.bindTooltip(
        `<div style="font-family:Inter,sans-serif;font-size:12px;padding:2px 0">
           <strong style="color:#e2e8f0">${route.name}</strong><br>
           <span style="color:${color}">●</span>
           ${route.congestionLevel.charAt(0).toUpperCase() + route.congestionLevel.slice(1)} Traffic
           &nbsp;·&nbsp; ${route.avgSpeed} km/h
         </div>`,
        { sticky: true }
      );

      this._layers.routes.addLayer(poly);
    });

    if (this._visible.routes) this._layers.routes.addTo(this._map);
  }

  _buildJunctionMarkers() {
    this._layers.signals.clearLayers();
    this._markers = {};

    const colorMap = { high: '#ff3b30', medium: '#ff9f0a', low: '#30d158' };

    this._junctions.forEach(j => {
      const color        = colorMap[j.trafficDensity] || '#aaa';
      const isUnder      = j.officersDeployed < j.officersRequired;
      const isUnmanned   = j.officersDeployed === 0;
      const size         = j.trafficDensity === 'high' ? 40 : 34;
      const halfSize     = size / 2;

      const pulseHtml = j.trafficDensity === 'high'
        ? `<div class="tm-pulse" style="background:${color};width:${size}px;height:${size}px;"></div>` : '';

      const warnHtml = (isUnder || isUnmanned)
        ? `<div class="tm-marker-warn" style="background:${isUnmanned ? '#ff3b30' : '#ff9f0a'}">
             ${isUnmanned ? '🔴' : '!'}
           </div>` : '';

      const iconHtml = `
        <div class="tm-marker-wrap" style="width:${size + 8}px;height:${size + 8}px;">
          ${pulseHtml}
          <div class="tm-marker-circle" style="
            width:${size}px;height:${size}px;
            background:${color};
            box-shadow:0 0 14px ${color}70,0 2px 6px rgba(0,0,0,0.7);
            font-size:${j.riskScore >= 100 ? 10 : 12}px;
          ">${j.riskScore}</div>
          ${warnHtml}
        </div>`;

      const icon = L.divIcon({
        html:       iconHtml,
        className:  '',
        iconSize:   [size + 8, size + 8],
        iconAnchor: [(size + 8) / 2, (size + 8) / 2]
      });

      const marker = L.marker([j.lat, j.lng], { icon });

      marker.bindPopup(this._buildPopup(j), {
        maxWidth:  250,
        className: 'tm-leaflet-popup'
      });

      marker.on('click', () => {
        if (this._onJunctionClick) this._onJunctionClick(j);
      });

      this._markers[j.id] = marker;
      this._layers.signals.addLayer(marker);

      // Extra icon for non-active signals
      if (j.signalStatus !== 'active') {
        const sigEmoji = j.signalStatus === 'faulty' ? '⚠️' : '🔧';
        const sigIcon  = L.divIcon({
          html:       `<div style="font-size:13px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.9))">${sigEmoji}</div>`,
          className:  '',
          iconSize:   [16, 16],
          iconAnchor: [8, 22]
        });
        this._layers.signals.addLayer(
          L.marker([j.lat + 0.0012, j.lng + 0.0012], { icon: sigIcon })
        );
      }
    });

    if (this._visible.signals) this._layers.signals.addTo(this._map);
  }

  _buildRiskZones() {
    this._layers.zones.clearLayers();

    this._junctions
      .filter(j => j.riskScore >= 70)
      .forEach(j => {
        const radius = 280 + j.riskScore * 2;
        const circle = L.circle([j.lat, j.lng], {
          radius,
          color:       '#ff3b30',
          fillColor:   '#ff3b30',
          fillOpacity: 0.07,
          weight:      1,
          opacity:     0.35,
          dashArray:   '5 7'
        });
        this._layers.zones.addLayer(circle);
      });

    if (this._visible.zones) this._layers.zones.addTo(this._map);
  }

  // ── Internal — Popup Builder ──────────────────────────────────────────

  _buildPopup(j) {
    const color   = { high: '#ff3b30', medium: '#ff9f0a', low: '#30d158' }[j.trafficDensity];
    const isUnder = j.officersDeployed < j.officersRequired;
    const sigColor = { active: '#30d158', faulty: '#ff3b30', manual: '#ff9f0a' }[j.signalStatus] || '#aaa';

    const understaffedHtml = isUnder
      ? `<div class="tm-popup-alert">⚠ Understaffed — deploy ${j.officersRequired - j.officersDeployed} more officer(s)</div>` : '';

    return `
      <div class="tm-popup">
        <div class="tm-popup-head">
          <div>
            <div class="tm-popup-name">${j.name}</div>
            <div class="tm-popup-area">${j.area}</div>
          </div>
          <div class="tm-popup-score" style="background:${color}20;color:${color}">${j.riskScore}/100</div>
        </div>
        <div class="tm-popup-grid">
          <div class="tm-popup-cell"><span>Vehicles</span><strong>${j.vehicles.toLocaleString()}</strong></div>
          <div class="tm-popup-cell"><span>Avg Speed</span><strong>${j.avgSpeed} km/h</strong></div>
          <div class="tm-popup-cell"><span>Incidents</span><strong>${j.incidents}</strong></div>
          <div class="tm-popup-cell"><span>Wait Time</span><strong>${j.avgWaitTime}s</strong></div>
          <div class="tm-popup-cell"><span>Officers</span><strong style="color:${isUnder?'#ff9f0a':'#30d158'}">${j.officersDeployed}/${j.officersRequired}</strong></div>
          <div class="tm-popup-cell"><span>CCTV</span><strong>${j.cameras} cam${j.cameras>1?'s':''} ${j.cctvActive?'✓':'✗'}</strong></div>
        </div>
        <div class="tm-popup-signal" style="color:${sigColor};background:${sigColor}15">
          🚦 Signal: <strong>${j.signalStatus.toUpperCase()}</strong>
          ${j.signalStatus !== 'active' ? '— ACTION REQUIRED' : ''}
        </div>
        ${understaffedHtml}
      </div>`;
  }
}
