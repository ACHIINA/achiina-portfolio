/* Clean minimalist wireframe globe drawn directly on paper (no ornate frames). */
(function () {
  const NODES = [
    { id: "US", label: "US", lat: 38.9, lon: -77.04, ox: 7, oy: 3 },
    { id: "GB", label: "UK", lat: 51.5, lon: -0.12, ox: -22, oy: -6 },
    { id: "DE", label: "DE", lat: 52.52, lon: 13.4, ox: 7, oy: -5 },
    { id: "CH", label: "CH", lat: 46.95, lon: 7.45, ox: 7, oy: 10 },
    { id: "JP", label: "JP", lat: 35.68, lon: 139.65, ox: 7, oy: 4 },
    { id: "KR", label: "KR", lat: 37.57, lon: 126.98, ox: -21, oy: 10 },
    { id: "AU", label: "AU", lat: -35.28, lon: 149.13, ox: 7, oy: 4 },
    { id: "CN", label: "CN", lat: 39.9, lon: 116.4, ox: -22, oy: -4 },
  ];

  const ARCS = [
    ["US", "GB"],
    ["GB", "DE"],
    ["DE", "CH"],
    ["US", "JP"],
    ["GB", "JP"],
    ["JP", "KR"],
    ["JP", "AU"],
    ["KR", "CN"],
  ];

  const canvas = document.getElementById("globeCanvas");
  const ctx = canvas.getContext("2d");
  const coordsEl = document.getElementById("globeCoords");
  const legendEl = document.getElementById("globeNodeLegend");

  let rotLon = 140;
  let rotLat = 26;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let velocityLon = 0.08;
  let activeNode = null;
  let targetLon = null;
  let targetLat = null;
  let projectedNodes = [];

  function deg2rad(d) { return (d * Math.PI) / 180; }

  function project(lat, lon, r, cx, cy) {
    const phi = deg2rad(lat);
    const lam = deg2rad(lon - rotLon);
    const phi0 = deg2rad(rotLat);
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);
    const cosPhi0 = Math.cos(phi0);
    const sinPhi0 = Math.sin(phi0);
    const cosLam = Math.cos(lam);
    return {
      x: cx + r * cosPhi * Math.sin(lam),
      y: cy - r * (cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosLam),
      z: sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosLam,
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawGraticule(r, cx, cy) {
    ctx.lineWidth = 0.7;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 4) {
        const p = project(lat, lon, r, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = lat === 0 ? "rgba(17, 22, 29, 0.16)" : "rgba(17, 22, 29, 0.07)";
      ctx.stroke();
    }
    for (let lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -90; lat <= 90; lat += 4) {
        const p = project(lat, lon, r, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = "rgba(17, 22, 29, 0.07)";
      ctx.stroke();
    }
  }

  function drawWorldArcs(r, cx, cy) {
    const arcs = window.WORLD_ARCS;
    if (!arcs || !arcs.length) return;
    ctx.beginPath();
    for (let a = 0; a < arcs.length; a++) {
      const flat = arcs[a];
      let started = false;
      for (let i = 0; i < flat.length; i += 2) {
        const p = project(flat[i + 1], flat[i], r, cx, cy);
        if (p.z > 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
    }
    ctx.strokeStyle = "rgba(17, 22, 29, 0.62)";
    ctx.lineWidth = 0.85;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function drawArc(a, b, r, cx, cy) {
    const steps = 40;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = a.lat + (b.lat - a.lat) * t;
      let dLon = b.lon - a.lon;
      if (dLon > 180) dLon -= 360;
      if (dLon < -180) dLon += 360;
      const lon = a.lon + dLon * t;
      const lift = 1 + Math.sin(Math.PI * t) * 0.06;
      const p = project(lat, lon, r * lift, cx, cy);
      if (p.z > 0) {
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else ctx.lineTo(p.x, p.y);
      } else {
        started = false;
      }
    }
    ctx.strokeStyle = "rgba(28, 58, 87, 0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function render() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) * 0.43;

    ctx.clearRect(0, 0, w, h);

    // Flat crisp ink-on-white circle
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = "#f7f8fa";
    ctx.fill();
    ctx.strokeStyle = "#11161d";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    drawGraticule(r, cx, cy);
    drawWorldArcs(r, cx, cy);

    const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
    for (const [a, b] of ARCS) {
      drawArc(byId[a], byId[b], r, cx, cy);
    }

    projectedNodes = [];
    for (const node of NODES) {
      const p = project(node.lat, node.lon, r, cx, cy);
      if (p.z > 0) {
        const isSel = activeNode === node.id;
        projectedNodes.push({ node, x: p.x, y: p.y });
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSel ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? "#1c3a57" : "#16181c";
        ctx.fill();

        ctx.font = "500 10px 'IBM Plex Mono', monospace";
        ctx.fillStyle = "#16181c";
        ctx.fillText(node.label, p.x + (node.ox || 7), p.y + (node.oy || 3));
      }
    }

    const latStr = `${Math.abs(rotLat).toFixed(1)}°${rotLat >= 0 ? "N" : "S"}`;
    const normLon = ((((rotLon + 180) % 360) + 360) % 360) - 180;
    const lonStr = `${Math.abs(normLon).toFixed(1)}°${normLon >= 0 ? "E" : "W"}`;
    if (coordsEl) coordsEl.textContent = `${latStr} ${lonStr}`;
  }

  function tick() {
    if (!dragging) {
      if (targetLon !== null && targetLat !== null) {
        let dLon = targetLon - rotLon;
        if (dLon > 180) dLon -= 360;
        if (dLon < -180) dLon += 360;
        rotLon += dLon * 0.09;
        rotLat += (targetLat - rotLat) * 0.09;
        if (Math.abs(dLon) < 0.2 && Math.abs(targetLat - rotLat) < 0.2) {
          targetLon = null;
          targetLat = null;
        }
      } else {
        rotLon += velocityLon;
      }
    }
    render();
    requestAnimationFrame(tick);
  }

  function selectRegion(regionId) {
    activeNode = activeNode === regionId ? null : regionId;
    if (activeNode) {
      const node = NODES.find((n) => n.id === activeNode);
      if (node) {
        targetLon = node.lon;
        targetLat = Math.max(-45, Math.min(55, node.lat));
      }
    }
    document.querySelectorAll("[data-region]").forEach((b) => {
      b.classList.toggle("active", b.dataset.region === activeNode);
    });
    if (window.onGlobeRegionChange) {
      window.onGlobeRegionChange(activeNode);
    }
  }

  window.setGlobeRegion = selectRegion;
  window.clearGlobeRegion = function () {
    activeNode = null;
    targetLon = null;
    targetLat = null;
    document.querySelectorAll("[data-region]").forEach((b) => b.classList.remove("active"));
  };

  legendEl.innerHTML = NODES.map(
    (n) => `<button type="button" class="node-chip" data-region="${n.id}">${window.flagSvg ? window.flagSvg(n.id) : ""}<span>${n.label}</span></button>`
  ).join("");
  legendEl.querySelectorAll(".node-chip").forEach((btn) => {
    btn.addEventListener("click", () => selectRegion(btn.dataset.region));
  });

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    targetLon = null;
    targetLat = null;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  let movedDist = 0;
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    movedDist += Math.abs(dx) + Math.abs(dy);
    rotLon -= dx * 0.42;
    rotLat = Math.max(-58, Math.min(62, rotLat + dy * 0.35));
    lastX = e.clientX;
    lastY = e.clientY;
  });

  canvas.addEventListener("pointerup", (e) => {
    if (dragging && movedDist < 6) {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (const item of projectedNodes) {
        if (Math.hypot(px - item.x, py - item.y) < 16) {
          selectRegion(item.node.id);
          break;
        }
      }
    }
    dragging = false;
    movedDist = 0;
  });

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(tick);
})();
