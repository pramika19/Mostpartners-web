/* Home page motions */
export default function startHomeMotion() {
  let alive = true;
  const listeners = [];
  const observers = [];
  const created = [];
  const cleanupFns = [];
  const on = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    listeners.push([target, type, fn, options]);
  };
  const onLoad = (fn) => {
    if (document.readyState === "complete") window.setTimeout(() => alive && fn(), 0);
    else on(window, "load", fn, { once: true });
  };
  const keep = (observer) => {
    observers.push(observer);
    return observer;
  };
  const IO = (...args) => keep(new IntersectionObserver(...args));
  const RO = (...args) => keep(new ResizeObserver(...args));
  const MO = (...args) => keep(new MutationObserver(...args));
  const fontsReady = (done, failed) =>
    document.fonts.ready.then(
      (value) => alive && done && done(value),
      (error) => alive && failed && failed(error)
    );

  let anchorTimer = 0;
  const holdAnchor = (ms) => {
    document.documentElement.style.overflowAnchor = "none";
    window.clearTimeout(anchorTimer);
    anchorTimer = window.setTimeout(() => {
      document.documentElement.style.overflowAnchor = "";
    }, ms);
  };
  let heroTrailObserver = null;
  let closeMenu = () => {};

  const root = document.documentElement;

  const excta = new URLSearchParams(window.location.search).get("excta");
  if (excta === "next" || excta === "most") root.dataset.excta = excta;

  function setCssVar(el, name, value) {
    if (!el || el.style.getPropertyValue(name) === value) return;
    el.style.setProperty(name, value);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function clearCssVar(el, name) {
    if (!el || el.style.getPropertyValue(name) === "") return;
    el.style.removeProperty(name);
  }

  const compactQuery = window.matchMedia("(max-width: 1023px)");

  function onCompactChange(fn) {
    if (compactQuery.addEventListener) on(compactQuery, "change", fn);
    else if (compactQuery.addListener) compactQuery.addListener(fn);
  }

  const TRAIL = {
    viewBox: { width: 2000, height: 850 },
    pathOffsetY: -120,
    start: { x: 0, y: 642, slope: -0.03 },
    end: { x: 2000, y: 264, slope: -0.16 },
    curve: [
      { x: 144, y: 638, slope: -0.02 },
      { x: 268, y: 631, slope: -0.08 },
      { x: 400, y: 623, slope: -0.04, checkpoint: { main: "20+", sub: "legal experts" } },
      { x: 574, y: 604, slope: -0.22 },
      { x: 712, y: 574, slope: -0.34 },
      { x: 850, y: 548, slope: -0.12, checkpoint: { main: "100+", sub: "clients served annually" } },
      { x: 956, y: 512, slope: -0.30 },
      { x: 1053, y: 501, slope: 0.02 },
      { x: 1124, y: 481, slope: -0.16 },
      { x: 1210, y: 438, slope: -0.48 },
      { x: 1280, y: 397, slope: -0.30, checkpoint: { main: "15+", sub: "years of experience" } },
      { x: 1392, y: 374, slope: -0.04 },
      { x: 1526, y: 361, slope: -0.16 },
      { x: 1633, y: 326, slope: -0.42 },
      { x: 1700, y: 302, slope: -0.22, checkpoint: { main: "Global", sub: "international reach" } },
      { x: 1858, y: 278, slope: -0.08 },
    ],
    heroLeaderEndY: 868,
    climbers: {
      x: 1278,
      y: 210,
      width: 220,
      viewBox: { width: 1024, height: 864 },
      anchor: { x: 132, y: 864 },
      sunOffset: { x: 210, y: 40 },
    },
  };

  const RIDGE_TEXTURE = "14.7,13,11.2,9.4,8,6.9,6,6,6.2,6.4,6.6,7.6,8.2,7.9,7.6,6.9,4.3,2.3,2.6,3.2,6,7.2,7.6,7.7,6.7,6.1,6.2,6.3,5.8,4.7,3.6,2.6,1.7,1.3,1,1,0.9,0,-1.3,-2.3,-3,-2.5,-2.1,-1.7,-2.3,-3.2,-4,-5.1,-6.1,-6.9,-7.7,-8.5,-9,-9.1,-9.2,-9.3,-8.5,-7.3,-6.1,-5.1,-4.3,-4.1,-3.9,-2.6,-1.1,-0.9,-0.9,-1.8,-2.7,-3.3,-3.7,-4.1,-4,-3.9,-3.9,-4.6,-5.3,-6.1,-7,-7.9,-8.8,-9.8,-10.8,-11.4,-12.1,-12.6,-13.1,-12.4,-11.4,-10.5,-9.7,-8.8,-8.2,-7.6,-6.9,-6.3,-5.7,-5.1,-4.5,-3.9,-3.6,-3.4,-3.2,-2.9,-3.2,-3.9,-4.6,-4.1,-3.3,-2.5,-1.7,-1,-0.3,0.5,1.2,1.6,1.3,1.1,0.9,0.4,-0.3,-1,-1.8,-2.8,-3.9,-4.9,-5.9,-6.9,-8,-8,-7.7,-7.4,-7.1,-6.8,-6.9,-7.1,-7.4,-7.7,-7.9,-8.2,-8.1,-7.7,-7.4,-7.2,-6.9,-6.7,-6.5,-6.3,-6.2,-6.1,-5.7,-5.4,-5,-4.6,-4.3,-3.8,-3.3,-2.8,-2.2,-2,-2.4,-2.9,-3.4,-3.9,-3.7,-3.2,-2.7,-2.3,-1.8,-1.3,-1,-0.8,-0.7,-0.6,-0.4,-0.3,-0.2,-0.2,-0.2,-0.2,-0.2,-0.2,-0.1,0.2,0.5,0.8,1.2,0.7,0.1,-0.6,-1.3,-2,-2.6,-3.1,-3.6,-4.2,-4.7,-5.3,-5.5,-5.3,-5,-4.8,-4.5,-4.4,-4.4,-4.4,-4.4,-5.2,-6.3,-7.4,-6.4,-5.3,-5.4,-5.9,-6.5,-6.5,-6,-5.5,-5.4,-6.1,-6.8,-6.2,-5.3,-4.2,-3.3,-2.3,-1.4,-1.1,-0.8,3.7,3.8,3.8,3.9,3.9,3.9,4,4,4,4,4,4,3.9,3.9,3.9,3.8,3.8,3.8,3.8,3.6,3.1,2.6,2.2,1.7,1.1,0.7,1,1.2,1.5,7,6.8,6.4,5.8,5.2,6.1,8.7,8.8,8.9,9.1,9.5,10,10.4,11,11.5,12.7,13.6,13.5,14.4,18,18.8,19.7,20.4,21.4,22.4,23.2,23.3,23,22.7,22.5,22.3,22.2,22.2,21.5,20.5,19.8,19.7,19.7,19.6,19.5,19.5,19.4,18.5,17.5,16.5,15.5,12.7,12.9,14.1,14.7,14.8,14.9,15,14.8,14.2,13.7,12.7,10.1,9.1,9.9,10.7,10.7,9.3,3.6,3.1,2.5,-3.4,-4.6,-4.8,-4.1,-4.4,-5.7,-6.4,-5.8,-5.5,-5.8,-6.1,-5.9,-5.8,-5.7,-5.7,-6,-6.3,-6.4,-5.6,-4.8,-4,-2.3,-0.6,1.1,2.2,3.3,4.4,6.2,8,8.6,9.5,12.6,12.8,12.6,9.3,7.5,6.6,6.1,5.4,5.1,7.9,8.2,9.6,10.2,9.6,8.9,5.8,3.5,4,3.3,-0.5,0,-0.2,-1.8,-3.3,-2.8,-1.8,-1.3,-1.9,-2.5,-2.7,-1.7,-0.8,-0.2,0,0.8,1.9,3,1.7,-0.1,0.1,1,1.8,2.6,3,3,2.8,2.8,2.6,2.5,2.7,3.4,4,4.7,5.4,5.1,3.7,4,4.2,4.5,3.8,2,1,0.8,0.6,-1.9,-2.7,-3.4,-4.1,-4.8,-5.4,-5.6,-5.6,-5.8,-7.2,-8.7,-8.5,-7.8,-7.2,-7.1,-7.6,-7.8,-7.6,-7.4,-7.6,-9.4,-11.4,-13.1,-13.1,-15.3,-14.8,-14.4,-14,-13.6,-11,-10.3,-9.6,-9,-8.5,-7.9,-7.4,-6.9,-6.4,-6.3,-6.2,-3.3,-2.8,-2.2,-1.8,-1.3,-0.8,-0.4,0.1,0.6,1.1,1.5,1.9,2.4,3.7,4.8,5.5,7.4,10.5,10.5,10.5,10.5,10.6,10.7,10.8,10.9,11,11.2,11.5,12,12.6,13.2,13.8,14.1,14.4,13.8,12.3,11.1,9.9,8.8,7.9,7.2,6.6,5.2,3.9,3.9,3.8,3.7,4.2,5.5,6.9,8.3,9.5,10.5,11.4,12.4,13.4,13.4,13,12.7,13,13.3,13,13,13.1,13.2,13.3,14.1,15,15.9,16.4,16.5,16.7,17,16.9,16.4,15.9,16.7,17.6,16.6,15.5,15.4,15.7,16.1,16.4,16.8,16.9,15.8,14.9,14.5,15.7,16.8,16.7,16.7,17.1,17.6,15,5.3,2.6,2.5,2.7,2.3,0.5,0.1,0.3,0.4,0.6,0.9,1.4,2.1,3.8,5.6,7.4,9.3,11.1,10.6,10,9.6,9.1,8.9,8.5,8.1,7.8,7.5,6.4,5.2,5.7,6.3,7,7.5,8.1,8.6,9.1,9.5,10,9.3,7.4,6.8,6.2,5.6,4.7,4.1,3.2,2.9,2.3,1.8,1.5,0.9,0.3,-0.2,-1.1,-2,-2.9,-4.2,-6.3,-7.2,-7.1,-7.1,-7.1,-7.2,-6.8,-6.4,-6,-5.5,-4.9,-4.2,-3.7,-3.5,-3.2,-1.3,-0.8,-0.2,0.4,0.9,0.9,0.4,-0.2,-4.4,-4.6,-3.7,-6.8,-5.5,-4.1,-3.9,-4.4,-4.8,-4.8,-4.9,-5.5,-7.9,-7.4,-6.6,-6.2,-5.7,-5.4,-6.6,-7.9,-7.7,-6.5,-5.3,-4.2,-5.4,-7,-6.1,-5,-4.8,-5.6,-6.7,-7.8,-8.9,-7.3,-6,-5.4,-5,-4.5,-2.9,-2.9,-2.9,-1.7,-0.7,-0.4,0,0.1,0,0,0,-1,-2.8,-2.6,-4.7,-4.3,-3.9,-3.5,-3.6,-4,-4.5,-5,-5.5,-5.5,-3.3,-0.8,-1,-1.5,-2,-2.4,-2.9,-3.2,-4,-5.2,-6.1,-10.8,-12.6,-17.9,-17.8,-17.9,-18,-17.9,-18.1,-17.7,-17.3,-17.1,-16.7,-16.5,-16,-14.7,-13.4,-12.1,-12.5,-13.9,-15.3,-16.9,-17.2,-17.3,-17.6,-18.4,-19.2,-19.6,-19.1,-18.7,-18.2,-17.8,-17.3,-16.6,-16,-15.5,-14.9,-12.2,-10.4,-9.8,-9.2,-5.9,-5.8,-5.7,-5.9,-6.1,-6.3,-6.5,-7.1,-8.3,-9.5,-10.5,-8.9,-8.8,-8.9,-9.2,-9.4,-9.6,-9.8,-9.8,-9.6,-9.4,-9.2,-9,-8.8,-8.5,-6.9,-5.4,-4.1,-4.4,-5.3,-6.2,-7.4,-9.1,-10.6,-12.2,-13.8,-12.4,-12.1,-13.4,-14.3,-10.9,-8.1,-7.1,-6.2,-5.3,-3.2,-1.5,-1.6,-1.6,-0.9,2,4.5,4.2,4,3.7,7.4,7.9,7.6,5.8,4.1,2.4,0.7,-0.4,-1.5,-2.2,-0.9,0.4,0.8,0.6,1.1,2.5,3.9,5.3,7.3,9.2,11.8,14.2,15.8,17.4,18.2,18.3,18.5,18.7,18.9,19.2,19.5,19.8,18.2,16.6,15.1,14,13.3,12.8,11.1,8,6.9,6.6,6.2,3.5,1.2,0.5,-0.3,0.7,2,3.3,4.6,5.9,6.4,6.1,5.9,6,6.8,7.3,7,6.7,6.5,6.2,5.2,3.3,2.9,2.6,-0.7,0.9,2.5,4.2,5.9,6,-0.2,0.6,1.4,2.2,2.9,3.7,4.5,5.3,4.8,4.2,3.5,2.6,1.8,1,0.1,-0.7,0.7,1.1,-0.9,-1,-1,-1,-2.7,-4.7,-6.5,-6.7,-6.6,-6.5,-7,-7.1,-5.8,-4.2,-2.8,-2.4,-2.8,-2.9,-2.6,-2.4,-2.7,-3.2,-3.8,-4.3,-8.9,-10.9,-10.8,-10.6,-10.6,-10.4,-10.3,-10,-9.5,-8.9,-8.4,-7.8,-7.3,-6.8,-6.3,-5.8,-5.3,-5.1,-5.8,-6.4,-7.1,-7.7,-7.9,-7.5,-7.1,-6.7,-6.3,-6,-5.6,-6.1,-7.7,-9.2,-10.8,-11.2,-11.5,-11.8,-12.2,-12.6,-13,-13.4,-13.8,-14.2,-13.7,-13.2,-12.8,-12.3,-11.9,-11.5,-11.2,-10.9,-10.6,-10.3,-10.1,-10.2,-10.5,-10.8,-11,-11.3,-11.7,-11.9,-9.7,-7.7,-5.6,-3.4,-2,-2.4,-2.8,-3.1,-3.5,-2.5,-0.2,2,4.5,5.4,5.1,4.8,4.6,4.4,4.8,5.4,6.1,6.9,7.6,8.5".split(",").map(Number);
  const RIDGE_PX = 0.72;

  function ridgeTexture(u) {
    /* mirrored past the ends, so a line of any length finds rock */
    const last = RIDGE_TEXTURE.length - 1;
    const span = last * 2;
    let v = ((u % (2 * span)) + 2 * span) % (2 * span);
    if (v > span) v = 2 * span - v;
    const x = v / 2;
    const i = Math.min(Math.floor(x), last - 1);
    return RIDGE_TEXTURE[i] + (RIDGE_TEXTURE[i + 1] - RIDGE_TEXTURE[i]) * (x - i);
  }

  /* segments: cubic pieces [x0, y0, c1x, c1y, c2x, c2y, x1, y1] in the route's
     own units; sx, sy: screen px per unit. The rock fades to nothing within
     18px of each fixed x, so the line meets its markers exactly. */
  function grainRoute(segments, sx, sy, fixedXs, offset = 0, amp = 0.8) {
    const k = RIDGE_PX / sy;
    const pts = [];
    segments.forEach(([x0, y0, c1x, c1y, c2x, c2y, x1, y1], si) => {
      const steps = Math.max(2, Math.ceil((Math.abs(x1 - x0) * sx) / 3));
      for (let n = si ? 1 : 0; n <= steps; n++) {
        const t = n / steps;
        const u = 1 - t;
        const x = u * u * u * x0 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x1;
        let y = u * u * u * y0 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y1;
        let w = 1;
        for (const fx of fixedXs) {
          const q = (Math.abs(x - fx) * sx) / 18;
          if (q < 1) w = Math.min(w, q * q * (3 - 2 * q));
        }
        y += amp * k * ridgeTexture(offset + (x * sx) / RIDGE_PX) * w;
        pts.push([x, y]);
      }
    });
    return pts;
  }

  function routeD(pts) {
    return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")}`;
  }

  function trailSegments(trail) {
    const anchors = [
      trail.start,
      ...trail.curve,
      trail.end,
    ].map((point) => getTrailPoint(point));
    const segments = [];
    for (let i = 0; i < anchors.length - 1; i++) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const t = (b.x - a.x) / 3;
      segments.push([a.x, a.y, a.x + t, a.y + a.slope * t, b.x - t, b.y - b.slope * t, b.x, b.y]);
    }
    return segments;
  }

  function buildTrailPath(trail, sx = 0, sy = sx) {
    const segments = trailSegments(trail);
    if (sx > 0) {
      const fixed = trail.curve.filter((p) => p.checkpoint).map((p) => p.x);
      return routeD(grainRoute(segments, sx, sy, fixed, 400));
    }
    let d = `M${segments[0][0]} ${segments[0][1]}`;
    segments.forEach(([, , c1x, c1y, c2x, c2y, x1, y1]) => {
      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x1} ${y1}`;
    });
    return d;
  }

  function clearChildren(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  let trailDots = [];
  let trailLabels = [];
  let trailOverlayRaf = 0;
  let trailOverlaySettleTimer = 0;

  let trailSettled = false;

  function getTrailPoint(point) {
    return {
      ...point,
      y: point.y + TRAIL.pathOffsetY,
    };
  }

  function scheduleTrailOverlay(settle = false) {
    if (!trailOverlayRaf) {
      trailOverlayRaf = window.requestAnimationFrame(() => {
        trailOverlayRaf = 0;
        positionTrailOverlay();
        if (settle) window.requestAnimationFrame(positionTrailOverlay);
      });
    }

    if (settle) {
      window.clearTimeout(trailOverlaySettleTimer);
      trailOverlaySettleTimer = window.setTimeout(positionTrailOverlay, 140);
    }
  }

  function setupHeroTrail() {
    const pathEls = document.querySelectorAll(".hero-trail__path");
    const trailSvg = document.querySelector(".hero-trail");
    const heroLeaders = document.querySelector(".hero-trail__leaders");
    const ridgeLeaders = document.querySelector(".ridge-edge__leaders");
    const pointsHost = document.querySelector(".hero-trail-points");
    const labelsHost = document.querySelector(".hero-trail-labels");
    if (!pathEls.length || !trailSvg || !heroLeaders || !ridgeLeaders || !pointsHost || !labelsHost) return;

    const trailPath = buildTrailPath(TRAIL);
    pathEls.forEach((pathEl) => pathEl.setAttribute("d", trailPath));

    const checkpoints = TRAIL.curve.filter((p) => p.checkpoint);

    const SVG_NS = "http://www.w3.org/2000/svg";
    clearChildren(heroLeaders);
    clearChildren(ridgeLeaders);
    clearChildren(pointsHost);
    clearChildren(labelsHost);

    trailDots = [];
    trailLabels = [];

    if ("ResizeObserver" in window && !heroTrailObserver) {

      heroTrailObserver = RO(() => scheduleTrailOverlay(true));
      const ridgesImg = document.querySelector(".hero-ridges__img");

      const heroBox = ridgesImg && ridgesImg.closest(".h-hero");
      if (heroBox) heroTrailObserver.observe(heroBox);
      if (ridgesImg) {
        heroTrailObserver.observe(ridgesImg);
        on(ridgesImg, "load", () => scheduleTrailOverlay(true));
        if (ridgesImg.complete) scheduleTrailOverlay(true);
      }
    }

    checkpoints.forEach((cp, i) => {
      const trailCp = getTrailPoint(cp);
      const heroLine = document.createElementNS(SVG_NS, "line");
      heroLine.setAttribute("class", "hero-trail__leader");
      heroLine.setAttribute("x1", String(trailCp.x));
      heroLine.setAttribute("y1", String(trailCp.y));
      heroLine.setAttribute("x2", String(trailCp.x));
      heroLine.setAttribute("y2", String(TRAIL.heroLeaderEndY));
      heroLeaders.appendChild(heroLine);

      const dot = document.createElement("span");
      dot.className = "hero-trail-point";
      dot.style.animationDelay = `${-i * 0.8}s`;
      pointsHost.appendChild(dot);
      trailDots.push({ el: dot, cp: trailCp });

      const label = document.createElement("div");
      label.className = "hero-trail-label";
      if (i === checkpoints.length - 1) label.classList.add("hero-trail-label--last");
      const strong = document.createElement("strong");
      strong.textContent = cp.checkpoint.main;
      const sub = document.createElement("span");
      sub.textContent = cp.checkpoint.sub;
      label.append(strong, sub);
      labelsHost.appendChild(label);
      trailLabels.push({ el: label, cp });
    });

    positionTrailOverlay();
  }

  function syncTrailContainersToRidge() {
    const ridgesImg = document.querySelector(".hero-ridges__img");
    const trailSvg = document.querySelector(".hero-trail");
    const pointsHost = document.querySelector(".hero-trail-points");
    if (!ridgesImg || !trailSvg) return;

    const heroRect = trailSvg.parentElement.getBoundingClientRect();
    const imgRect = ridgesImg.getBoundingClientRect();
    if (imgRect.width === 0 || imgRect.height === 0) return;

    const left = imgRect.left - heroRect.left;
    const top = imgRect.top - heroRect.top;

    const box = { left: `${left}px`, top: `${top}px`, right: "auto", bottom: "auto", width: `${imgRect.width}px`, height: `${imgRect.height}px` };
    for (const el of [trailSvg, pointsHost]) {
      if (!el) continue;
      for (const prop in box) if (el.style[prop] !== box[prop]) el.style[prop] = box[prop];
    }
  }

  let parkedCache = new WeakMap();
  function shownOrNull(el) {
    if (!el) return null;
    if (!parkedCache.has(el)) parkedCache.set(el, getComputedStyle(el).display === "none");
    return parkedCache.get(el) ? null : el;
  }

  let trailRockScale = 0;

  function positionTrailOverlay() {
    syncTrailContainersToRidge();

    const trailSvg = document.querySelector(".hero-trail");
    const pointsHost = document.querySelector(".hero-trail-points");
    const labelsHost = document.querySelector(".hero-trail-labels");
    if (!trailSvg || !pointsHost || !labelsHost) return;

    /* the rock is drawn at its size on screen so a new size redraws it */
    const trailBox = trailSvg.getBoundingClientRect();
    if (trailBox.width && trailBox.height) {
      const sx = trailBox.width / TRAIL.viewBox.width;
      if (!trailRockScale || Math.abs(sx / trailRockScale - 1) > 0.06) {
        trailRockScale = sx;
        const d = buildTrailPath(TRAIL, sx, trailBox.height / TRAIL.viewBox.height);
        document.querySelectorAll(".hero-trail__path").forEach((pathEl) => pathEl.setAttribute("d", d));
      }
    }

    const ctm = trailSvg.getScreenCTM();
    if (!ctm) return;

    // ---- READ PHASE: gather all geometry first to avoid layout thrashing ----
    const pointsRect = pointsHost.getBoundingClientRect();
    const labelsRect = labelsHost.getBoundingClientRect();
    const pt = trailSvg.createSVGPoint();

    const dotPositions = trailDots.map(({ el, cp }) => {
      pt.x = cp.x;
      pt.y = cp.y;
      const screen = pt.matrixTransform(ctm);
      return { el, left: screen.x - pointsRect.left, top: screen.y - pointsRect.top };
    });
    const labelPositions = trailLabels.map(({ el, cp }) => {
      pt.x = cp.x;
      pt.y = cp.y;
      const screen = pt.matrixTransform(ctm);
      return { el, left: screen.x - labelsRect.left };
    });

    let leaderWrite = null;
    const statsEl = document.querySelector(".h-hero-stats");
    if (statsEl) {
      const inv = ctm.inverse();
      const sp = trailSvg.createSVGPoint();
      sp.x = 0;
      sp.y = statsEl.getBoundingClientRect().top - 14;
      const localY = sp.matrixTransform(inv).y;
      if (Number.isFinite(localY)) {
        leaderWrite = [...document.querySelectorAll(".hero-trail__leader")].map((el) => ({
          el,
          // never let a leader invert if the stats sit above its checkpoint
          y2: Math.max(localY, parseFloat(el.getAttribute("y1")) + 8),
        }));
      }
    }

    /* each stat sits centred under the line that drops to it */
    let statWrite = null;
    if (statsEl) {
      const stats = [...statsEl.querySelectorAll(".hero-stat")];
      const leader = document.querySelector(".hero-trail__leader");
      const shown = leader && getComputedStyle(trailSvg).display !== "none" && getComputedStyle(leader).display !== "none";
      if (shown && stats.length === dotPositions.length) {
        const statsLeft = statsEl.getBoundingClientRect().left;
        statWrite = stats.map((el, i) => ({
          el,
          shift: dotPositions[i].left + pointsRect.left - statsLeft - (el.offsetLeft + el.offsetWidth / 2),
        }));
      } else {
        statWrite = stats.map((el) => ({ el, shift: null }));
      }
    }

    let climberWrite = null;
    let sunWrite = null;
    const climbers = shownOrNull(document.querySelector(".hero-climbers"));
    const climbersSun = shownOrNull(document.querySelector(".hero-climbers-sun"));
    if (TRAIL.climbers && (climbers || climbersSun)) {
      const ridgesImg = document.querySelector(".hero-ridges__img");
      if (ridgesImg) {
        const imgRect = ridgesImg.getBoundingClientRect();
        if (imgRect.width !== 0 && imgRect.height !== 0) {
          const climberViewBox = TRAIL.climbers.viewBox;
          const climberScale = ((TRAIL.climbers.width / TRAIL.viewBox.width) * imgRect.width) / climberViewBox.width;
          const widthPx = climberViewBox.width * climberScale;
          const anchor = TRAIL.climbers.anchor;
          const screen = {
            x: imgRect.left + (TRAIL.climbers.x / TRAIL.viewBox.width) * imgRect.width,
            y: imgRect.top + (TRAIL.climbers.y / TRAIL.viewBox.height) * imgRect.height,
          };
          if (climbers) {
            const climbersHostRect = climbers.parentElement.getBoundingClientRect();
            climberWrite = {
              el: climbers,
              width: widthPx,
              left: screen.x - climbersHostRect.left - anchor.x * climberScale,
              top: screen.y - climbersHostRect.top - anchor.y * climberScale,
            };
          }
          if (climbersSun) {
            const sunScreen = {
              x: imgRect.left + ((TRAIL.climbers.x + TRAIL.climbers.sunOffset.x) / TRAIL.viewBox.width) * imgRect.width,
              y: imgRect.top + ((TRAIL.climbers.y + TRAIL.climbers.sunOffset.y) / TRAIL.viewBox.height) * imgRect.height,
            };
            const sunHostRect = climbersSun.parentElement.getBoundingClientRect();
            sunWrite = {
              el: climbersSun,
              width: widthPx * 5.6,
              left: sunScreen.x - sunHostRect.left,
              top: sunScreen.y - sunHostRect.top,
            };
          }
        }
      }
    }

    // ---- WRITE PHASE: batch all style mutations after reads are done ----
    if (leaderWrite) {
      for (const l of leaderWrite) l.el.setAttribute("y2", String(l.y2));
    }
    for (const p of dotPositions) {
      p.el.style.left = `${p.left}px`;
      p.el.style.top = `${p.top}px`;
    }
    for (const p of labelPositions) {
      p.el.style.left = `${p.left}px`;
    }
    if (statWrite) {
      for (const st of statWrite) {
        if (st.shift === null) clearCssVar(st.el, "--stat-shift");
        else setCssVar(st.el, "--stat-shift", `${st.shift.toFixed(1)}px`);
      }
    }
    /* .is-placed: the stylesheet keeps the climbers and their glow hidden
       until their place has settled (trailSettled), so no move of theirs is
       ever painted - from their default spot, or as the ridge image and the
       webfonts arrive; each counted as a layout shift on every load (0.25 on
       a desktop) */
    if (climberWrite) {
      climberWrite.el.style.width = `${climberWrite.width}px`;
      climberWrite.el.style.left = `${climberWrite.left}px`;
      climberWrite.el.style.top = `${climberWrite.top}px`;
      if (trailSettled) climberWrite.el.classList.add("is-placed");
    }
    if (sunWrite) {
      sunWrite.el.style.width = `${sunWrite.width}px`;
      sunWrite.el.style.left = `${sunWrite.left}px`;
      sunWrite.el.style.top = `${sunWrite.top}px`;
      if (trailSettled) sunWrite.el.classList.add("is-placed");
    }
  }

  const topNav = document.querySelector(".top-nav");
  const heroEl = document.querySelector(".h-hero");
  const ridgeEdgeEl = document.querySelector(".ridge-edge");

  const scrollProgressEl = document.querySelector(".scroll-progress");

  function updateScroll() {
    const scrollY = window.scrollY || 0;
    const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const vh = window.innerHeight || 1;
    const still = compactQuery.matches;
    const heroHeight = heroEl && !still ? heroEl.offsetHeight || vh : 0;
    const edgeRect = ridgeEdgeEl && !still ? ridgeEdgeEl.getBoundingClientRect() : null;

    const scrollProgress = Math.min(1, scrollY / Math.max(1, scrollHeight - vh));
    if (scrollProgressEl) setCssVar(scrollProgressEl, "--scroll-progress", scrollProgress.toFixed(4));
    if (still) {
      clearCssVar(heroEl, "--scroll-y");
      clearCssVar(heroEl, "--hero-progress");
      clearCssVar(ridgeEdgeEl, "--ridge-progress");
    } else {
      if (heroEl) {
        setCssVar(heroEl, "--scroll-y", `${scrollY}px`);
        setCssVar(heroEl, "--hero-progress", Math.min(1, Math.max(0, scrollY / heroHeight)).toFixed(4));
      }
      if (edgeRect) {
        const ridgeProgress = Math.min(1, Math.max(0, (vh - edgeRect.top) / (edgeRect.height + vh)));
        setCssVar(ridgeEdgeEl, "--ridge-progress", ridgeProgress.toFixed(4));
      }
    }

    if (topNav) topNav.classList.toggle("is-scrolled", scrollY > 12);
  }

  function setupSectionReveal() {
    const targets = document.querySelectorAll(".basecamp, .route-stage, .member, .member-trail, .has-trail, [data-h-reveal]");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const pending = new Set(targets);
    let observer = null;

    function watch() {
      if (observer) observer.disconnect();
      observer = null;
      if (!pending.size) return;
      const io = IO(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            pending.delete(entry.target);
            io.unobserve(entry.target);
          });
        },
        compactQuery.matches ? { threshold: 0, rootMargin: "0px 0px -12% 0px" } : { threshold: 0.18 }
      );
      pending.forEach((el) => io.observe(el));
      observer = io;
    }

    watch();
    onCompactChange(watch);
  }
  function setupMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    const openButton = document.querySelector(".top-nav .icon-button");
    const closeButton = menu && menu.querySelector(".close-button");

    if (!menu || !openButton || !closeButton) return;

    const root = document.documentElement;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inerted = [];
    let hideTimer = 0;

    const isOpen = () => menu.classList.contains("is-open");
    const focusables = () =>
      Array.from(menu.querySelectorAll("a[href], button:not([disabled])")).filter((el) => el.getClientRects().length);

    function onKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = menu.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    }

    function open() {
      if (isOpen()) return;
      window.clearTimeout(hideTimer);
      menu.hidden = false;
      menu.inert = false;
      inerted = Array.from(menu.parentElement.children).filter(
        (el) => el !== menu && !el.inert && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName)
      );
      inerted.forEach((el) => (el.inert = true));
      root.classList.add("menu-open");
      document.body.classList.add("menu-open");
      openButton.setAttribute("aria-expanded", "true");
      menu.getBoundingClientRect();
      menu.classList.add("is-open");
      closeButton.focus({ preventScroll: true });
      on(document, "keydown", onKeydown);
    }

    function finishClose() {
      if (!isOpen()) menu.hidden = true;
    }

    function close(restoreFocus = true) {
      if (!isOpen()) return;
      menu.classList.remove("is-open");
      menu.inert = true;
      inerted.forEach((el) => (el.inert = false));
      inerted = [];
      root.classList.remove("menu-open");
      document.body.classList.remove("menu-open");
      openButton.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onKeydown);
      if (restoreFocus) openButton.focus({ preventScroll: true });
      window.clearTimeout(hideTimer);

      if (reducedMotion.matches || !compactQuery.matches) finishClose();
      else hideTimer = window.setTimeout(finishClose, 320);
    }

    on(openButton, "click", open);
    closeMenu = () => close(false);
    on(closeButton, "click", () => close());
    on(menu, "transitionend", (event) => {
      if (event.target === menu && event.propertyName === "opacity") finishClose();
    });

    menu.querySelectorAll('a[href]:not([href="#"])').forEach((link) => on(link, "click", () => close()));

    const onBreakpoint = (event) => {
      if (!event.matches || !isOpen()) return;
      const active = document.activeElement;
      const hadFocus = active && menu.contains(active);
      close(false);
      if (!hadFocus) return;
      const header = document.querySelector(".top-nav");
      if (!header) return;
      const href = active.getAttribute("href");
      const twin =
        (href && Array.from(header.querySelectorAll("a[href]")).find((a) => a.getAttribute("href") === href && a.getClientRects().length)) ||
        header.querySelector(".wordmark");
      if (twin) twin.focus({ preventScroll: true });
    };
    if (desktop.addEventListener) on(desktop, "change", onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }


  function setupPlaceholderLinks() {
    on(document, "click", (event) => {
      const link = event.target.closest && event.target.closest('a[href="#"]');
      if (link && compactQuery.matches) event.preventDefault();
    });
  }

  let ticking = false;

  let heroInView = true;
  if (heroEl && "IntersectionObserver" in window) {
    IO((entries) => {
      heroInView = entries[entries.length - 1].isIntersecting;
      if (heroInView) scheduleTrailOverlay(true);
    }).observe(heroEl);
  }

  on(window, 
    "scroll",
    () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        updateScroll();
        if (heroInView && !compactQuery.matches) scheduleTrailOverlay();
        ticking = false;
      });
      ticking = true;
    },
    { passive: true }
  );

  let resizeRaf = 0;
  on(window, "resize", () => {
    if (resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      parkedCache = new WeakMap();
      updateScroll();
      scheduleTrailOverlay(true);
    });
  }, { passive: true });

  if (window.visualViewport) {
    on(window.visualViewport, "resize", () => scheduleTrailOverlay(true), { passive: true });
  }

  on(window, "orientationchange", () => scheduleTrailOverlay(true), { passive: true });

  if (document.fonts) {
    fontsReady(() => scheduleTrailOverlay(true));
  }

  let scheduleAudienceConnectors = () => {};

  function setupAudienceTriptych() {
    const root = document.querySelector("[data-audience-triptych]");
    if (!root) return;
    const cards = Array.from(root.querySelectorAll("[data-audience-card]"));
    if (!cards.length) return;
    const section = root.closest(".audience-intro") || root;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const audienceThemes = ["founders", "companies", "investors"];
    let sectionTop = 0;
    let sectionHeight = 1;
    let sectionScrollable = 1;
    let activeIndex = null;
  
    let chosen = null;

    function updateBackdrop(progress) {
      if (reducedMotion) {
        setCssVar(section, "--audience-bg-x", "0px");
        setCssVar(section, "--audience-bg-y", "0px");
        setCssVar(section, "--audience-bg-sweep", "0px");
        setCssVar(section, "--audience-title-bg-x", "0px");
        setCssVar(section, "--audience-title-bg-y", "0px");
        setCssVar(section, "--audience-title-bg-sweep", "0px");
        setCssVar(section, "--audience-bg-alpha", "0.180");
        return;
      }

      const eased = progress * progress * (3 - 2 * progress);
      const wave = Math.sin(progress * Math.PI * 2);
      const bgX = (eased - 0.5) * 140;
      const bgY = wave * 26 + (eased - 0.5) * 36;
      const bgSweep = (0.5 - eased) * 96;
      setCssVar(section, "--audience-bg-x", `${bgX.toFixed(1)}px`);
      setCssVar(section, "--audience-bg-y", `${bgY.toFixed(1)}px`);
      setCssVar(section, "--audience-bg-sweep", `${bgSweep.toFixed(1)}px`);
      setCssVar(section, "--audience-title-bg-x", `${(bgX * 0.22).toFixed(1)}px`);
      setCssVar(section, "--audience-title-bg-y", `${(bgY * 0.18).toFixed(1)}px`);
      setCssVar(section, "--audience-title-bg-sweep", `${(bgSweep * 0.28).toFixed(1)}px`);
      setCssVar(section, "--audience-bg-alpha", (0.15 + Math.sin(progress * Math.PI) * 0.07).toFixed(3));
    }

    function setActiveCard(index) {
      if (index === activeIndex) return;
      activeIndex = index;
      root.classList.toggle("has-no-active", index < 0);
      cards.forEach((_, idx) => {
        root.classList.toggle(`is-active-${idx}`, idx === index);
      });
      audienceThemes.forEach((theme, idx) => {
        section.classList.toggle(`is-audience-${theme}`, idx === index);
      });

      cards.forEach((card, idx) => {
        const expanded = idx === index;
        card.classList.toggle("is-expanded", expanded);
        card.classList.toggle("is-active", expanded);

        const toggle = card.querySelector("[data-audience-toggle]");
        if (toggle) toggle.setAttribute("aria-expanded", expanded ? "true" : "false");

        const body = card.querySelector(".preview__body");
        if (body) {
          if (!expanded && toggle && body.contains(document.activeElement)) toggle.focus({ preventScroll: true });
          body.inert = !expanded;
        }

        const label = toggle?.querySelector(".preview__toggle-label");
        if (label) label.textContent = expanded ? "show less" : "read more";
      });

      scheduleAudienceConnectors();
      window.requestAnimationFrame(scheduleAudienceConnectors);
      window.requestAnimationFrame(markScrolling);
    }

    const lists = cards.map((card) => card.querySelector(".preview__list"));
    function markScrolling() {
      lists.forEach((list, idx) => {
        if (!list) return;
        const name = cards[idx].querySelector(".preview__name");
        const scrolls = !compactMode && cards[idx].classList.contains("is-expanded") && list.scrollHeight > list.clientHeight + 1;
        if (scrolls) {
          list.tabIndex = 0;
          if (name && name.id) list.setAttribute("aria-labelledby", name.id);
        } else if (list.hasAttribute("tabindex")) {
          list.removeAttribute("tabindex");
          list.removeAttribute("aria-labelledby");
        }
      });
    }

    if ("ResizeObserver" in window) {
      const watch = RO(() => markScrolling());
      lists.forEach((list) => {
        if (!list) return;
        watch.observe(list);
        Array.from(list.children).forEach((item) => watch.observe(item));
      });
    }

    function measure() {
      if (compactQuery.matches) return;
      const rect = section.getBoundingClientRect();
      sectionTop = (window.scrollY || 0) + rect.top;
      sectionHeight = section.offsetHeight || window.innerHeight;
      sectionScrollable = Math.max(1, sectionHeight - window.innerHeight);
    }

    let compactMode = null;

    function setFolded(card, open) {
      card.classList.toggle("is-expanded", open);
      const toggle = card.querySelector("[data-audience-toggle]");
      if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
      const body = card.querySelector(".preview__body");
      if (body) {
        if (!open && toggle && body.contains(document.activeElement)) toggle.focus({ preventScroll: true });
        body.inert = !open;
      }
      const label = toggle?.querySelector(".preview__toggle-label");
      if (label) label.textContent = open ? "show less" : "read more";
    }

    const FOLD_MS = 480;
    function foldTo(card, open) {
      if (open === card.classList.contains("is-expanded")) return;
      holdAnchor(FOLD_MS + 200);
      if (reducedMotion) {
        setFolded(card, open);
        return;
      }
      window.clearTimeout(card._foldTimer);
      card.classList.remove("is-closing");
      card.style.height = "";
      const from = card.offsetHeight;
      let to;
      if (open) {
        setFolded(card, true);
        to = card.offsetHeight;
      } else {
        card.classList.remove("is-expanded");
        to = card.offsetHeight;
        card.classList.add("is-expanded", "is-closing");
      }
      card.style.overflow = "hidden";
      card.style.height = `${from}px`;
      void card.offsetHeight;
      card.style.transition = `height ${FOLD_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`;
      card.style.height = `${to}px`;
      card._foldTimer = window.setTimeout(() => {
        if (!open) {
          card.classList.remove("is-closing");
          setFolded(card, false);
        }
        card.style.height = "";
        card.style.overflow = "";
        card.style.transition = "";
      }, FOLD_MS);
    }

    function foldAll() {
      activeIndex = null;
      chosen = null;
      root.classList.remove("has-no-active");
      root.classList.add("is-folding");
      cards.forEach((card, idx) => {
        root.classList.remove(`is-active-${idx}`);
        card.classList.remove("is-active");
        setFolded(card, false);
      });
      audienceThemes.forEach((theme) => section.classList.remove(`is-audience-${theme}`));
      ["--audience-bg-x", "--audience-bg-y", "--audience-bg-sweep", "--audience-title-bg-x", "--audience-title-bg-y", "--audience-title-bg-sweep", "--audience-bg-alpha"]
        .forEach((name) => clearCssVar(section, name));
    }

    function syncMode() {
      const compact = compactQuery.matches;
      if (compact === compactMode) return;
      compactMode = compact;
      if (compact) {
        foldAll();
        return;
      }
      root.classList.remove("is-folding");
      activeIndex = null;
      chosen = null;
      measure();
      updateFromScroll();
      scheduleAudienceConnectors();
    }

    function updateFromScroll() {
      if (compactMode) return;
      const scrollY = window.scrollY || 0;
      const vh = window.innerHeight || 1;
      if (chosen !== null) {
        if (scrollY + vh < sectionTop || scrollY > sectionTop + sectionHeight) chosen = null;
        else {
          if (!reducedMotion) updateBackdrop(clamp((scrollY - sectionTop) / sectionScrollable, 0, 1));
          return;
        }
      }

      if (reducedMotion) {
        updateBackdrop(0);
        setActiveCard(0);
        return;
      }

      const revealStart = sectionTop - vh * 0.08;
      updateBackdrop(clamp((scrollY - sectionTop) / sectionScrollable, 0, 1));

      if (scrollY < sectionTop - vh * 0.7) {
        setActiveCard(-1);
        return;
      }

      const progress = clamp((scrollY - revealStart) / Math.max(1, sectionScrollable * 0.9), 0, 0.999);
      setActiveCard(Math.min(cards.length - 1, Math.floor(progress * cards.length)));
    }

    let raf = 0;
    function scheduleUpdate() {
      if (raf || compactMode) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateFromScroll();
      });
    }

    cards.forEach((card) => {
      const toggle = card.querySelector("[data-audience-toggle]");
      if (!toggle) return;
      on(card, "transitionend", () => {
        if (compactMode) return;
        measure();
        scheduleAudienceConnectors();
        markScrolling();
      });
      on(toggle, "click", (e) => {
        e.preventDefault();
        if (compactMode) {
          foldTo(card, !card.classList.contains("is-expanded"));
          return;
        }
        /* show less closes the card; read more opens it */
        chosen = card.classList.contains("is-expanded") ? -1 : cards.indexOf(card);
        setActiveCard(chosen);
      });
      on(card, "click", (e) => {
        if (card.classList.contains("is-expanded")) return;
        if (e.target.closest("a, button")) return;
        const selection = window.getSelection && window.getSelection();
        if (selection && !selection.isCollapsed) return;
        if (compactMode) {
          foldTo(card, true);
          return;
        }
        chosen = cards.indexOf(card);
        setActiveCard(chosen);
      });
    });

    syncMode();
    onCompactChange(syncMode);
    measure();
    updateFromScroll();
    on(window, "scroll", scheduleUpdate, { passive: true });
    on(window, "resize", () => {
      measure();
      scheduleUpdate();
    }, { passive: true });
    onLoad(() => {
      measure();
      scheduleUpdate();
    }, { once: true });
    if (document.fonts) fontsReady(() => {
      measure();
      scheduleUpdate();
    });
  }

  function setupRouteCardHeight() {
    const grid = document.querySelector("[data-audience-triptych]");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll("[data-audience-card]"));
    if (!cards.length) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const measure = () => {
      if (!desktop.matches) {
        grid.style.removeProperty("--route-card-h");
        return;
      }
      const open = grid.querySelector("[data-audience-card].is-expanded");
      const width = open ? open.getBoundingClientRect().width : 0;
      if (!width) return;
      /* the three copies go in together and are read in one layout */
      const copies = cards.map((card) => {
        const copy = card.cloneNode(true);
        copy.classList.add("is-expanded");
        copy.removeAttribute("data-audience-card");
        copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        copy.setAttribute("aria-hidden", "true");
        copy.inert = true;
        Object.assign(copy.style, {
          position: "absolute",
          top: "0",
          left: "0",
          width: `${width}px`,
          height: "auto",
          maxHeight: "none",
          visibility: "hidden",
          transition: "none",
        });
        return copy;
      });
      copies.forEach((copy) => grid.appendChild(copy));
      const tallest = Math.max(0, ...copies.map((copy) => copy.getBoundingClientRect().height));
      copies.forEach((copy) => copy.remove());
      if (tallest) grid.style.setProperty("--route-card-h", `${Math.ceil(tallest)}px`);
    };
    let timer = 0;
    const later = () => {
      clearTimeout(timer);
      timer = setTimeout(measure, 160);
    };
  
    let measured = 0;
    const onOpen = () => {
      if (!grid.querySelector("[data-audience-card].is-expanded")) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const open = grid.querySelector("[data-audience-card].is-expanded");
        const width = open ? Math.round(open.getBoundingClientRect().width) : 0;
        if (!width || width === measured) return;
        measure();
        measured = width;
      }, 780);
    };
    const watch = MO(onOpen);
    [grid, ...cards].forEach((el) => watch.observe(el, { attributes: true, attributeFilter: ["class"] }));
    measure();
    if (document.fonts && document.fonts.ready) fontsReady(measure);
    on(window, "resize", () => {
      measured = 0;
      later();
    });
    on(desktop, "change", measure);
  }

  function setupAudienceConnectors() {
    const section = document.querySelector(".audience-intro");
    if (!section) return;
    const connectors = Array.from(section.querySelectorAll(".audience-col__connector"));
    if (!connectors.length) return;

    const trailPoints = [
      [0, 94], [221, 98], [432, 96], [589, 72], [746, 51],
      [917, 28], [1058, 24], [1164, 12], [1200, 10],
    ];
    const trailSegments = [];
    for (let i = 0; i < trailPoints.length - 1; i++) {
      const a = trailPoints[i - 1] || trailPoints[i];
      const b = trailPoints[i];
      const c = trailPoints[i + 1];
      const e = trailPoints[i + 2] || c;
      trailSegments.push([
        b[0], b[1],
        b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6,
        c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6,
        c[0], c[1],
      ]);
    }

    let trailSamples = grainRoute(trailSegments, 1, 1, [], 0, 0);
    let trailRockKey = "";
    const drawRouteRock = (width, depth) => {
      const sx = width / 1200;
      const sy = depth / 160;
      const key = `${Math.round(sx * 50)}:${Math.round(sy * 50)}`;
      if (!width || !depth || key === trailRockKey) return;
      trailRockKey = key;
      trailSamples = grainRoute(trailSegments, sx, sy, [], 1300);
      const d = routeD(trailSamples);
      const svg = (body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 160' preserveAspectRatio='none'>${body}</svg>`)}")`;
      section.style.setProperty("--audience-edge-top", svg(`<path d='${d} L1200 160 L0 160 Z' fill='#fff'/>`));
      section.style.setProperty("--audience-edge-top-line", svg(`<path d='${d}' stroke='#FFA86E' stroke-opacity='.95' stroke-width='1.1' fill='none' stroke-linecap='round' stroke-linejoin='round' vector-effect='non-scaling-stroke'/>`));
    };

    function cssClamp(min, preferred, max) {
      return Math.min(Math.max(preferred, min), max);
    }

    function readPx(value, fallback) {
      const parsed = parseFloat(value);
      return Number.isFinite(parsed) ? parsed : fallback;
    }

    function trailYAt(x) {
      const clampedX = clamp(x, 0, 1200);
      for (let i = 1; i < trailSamples.length; i++) {
        const [prevX, prevY] = trailSamples[i - 1];
        const [nextX, nextY] = trailSamples[i];
        if (clampedX <= nextX) {
          const t = (clampedX - prevX) / Math.max(0.001, nextX - prevX);
          return prevY + (nextY - prevY) * t;
        }
      }
      return trailSamples[trailSamples.length - 1][1];
    }

    let cachedPseudo = null;
    let cachedPseudoWidth = -1;
    function getPseudoMetrics() {
      const vw = window.innerWidth;
      if (cachedPseudo && cachedPseudoWidth === vw) return cachedPseudo;
      const pseudo = getComputedStyle(section, "::after");
      cachedPseudo = {
        cutOffset: readPx(pseudo.top, cssClamp(-180, vw * -0.1, -118)),
        cutDepth: readPx(pseudo.height, cssClamp(130, vw * 0.11, 190)),
      };
      cachedPseudoWidth = vw;
      return cachedPseudo;
    }

    function update() {
      const sectionRect = section.getBoundingClientRect();
      if (!sectionRect.width) return;

      const { cutOffset, cutDepth } = getPseudoMetrics();
      drawRouteRock(sectionRect.width, cutDepth);
      if (compactQuery.matches) return;

      // Phase 1: read all connector rects
      const reads = connectors.map((connector) => connector.getBoundingClientRect());
      // Phase 2: compute + write
      connectors.forEach((connector, i) => {
        const rect = reads[i];
        const centerX = rect.left + rect.width / 2 - sectionRect.left;
        const pathX = (centerX / sectionRect.width) * 1200;
        const pathY = trailYAt(pathX);
        const lineY = sectionRect.top + cutOffset + cutDepth * (pathY / 160);
        setCssVar(connector, "--connector-top", `${(lineY - rect.top).toFixed(1)}px`);
      });
    }

    let raf = 0;
    scheduleAudienceConnectors = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    scheduleAudienceConnectors();
    on(window, "resize", () => {
      cachedPseudoWidth = -1; // invalidate pseudo cache on viewport change
      scheduleAudienceConnectors();
    }, { passive: true });
    onLoad(scheduleAudienceConnectors, { once: true });
    if (document.fonts) fontsReady(scheduleAudienceConnectors);
  }

  function setupExpertiseCatalogue() {
    const list = document.querySelector("[data-hx-catalogue]");
    const panel = list && list.querySelector(".hx-panel");
    if (!list || !panel) return;
    const cards = Array.from(list.querySelectorAll("[data-hx-card]"));
    const n = cards.length;
    const ctas = cards.map((card) => card.querySelector(".home-expertise__cta"));
    const names = cards.map((card) => card.querySelector(".home-expertise__name").textContent);
    const lists = cards.map((card) => card.querySelector(".hx-list"));
    const inlineBoxes = cards.map((card) => card.querySelector(".hx-points"));
    const body = panel.querySelector(".hx-panel__body");
    const linkEl = panel.querySelector(".hx-panel__link");
    const titleEl = panel.querySelector("[data-hx-title]");
    const countEl = panel.querySelector("[data-hx-count]");
    const pointsEl = panel.querySelector("[data-hx-points]");
    const closeBtn = panel.querySelector(".hx-panel__close");
    const stepBtns = Array.from(panel.querySelectorAll("[data-hx-step]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DUR = reduced ? 0 : 420;
    const FADE = reduced ? 0 : 180;

    let cols = 0;
    let active = -1;
    let token = 0;
    const timers = new Set();
    const later = (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (alive) fn();
      }, ms);
      timers.add(id);
    };
    cleanupFns.push(() => timers.forEach((id) => window.clearTimeout(id)));

    const inlineMode = () => cols === 1;
    const rowOf = (i) => Math.floor(i / Math.max(1, cols));

    function readCols() {
      return getComputedStyle(list).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
    }

    function placeRows() {
      cards.forEach((card, i) => {
        card.style.order = String(i * 2);
        card.classList.toggle("hx-first-row", rowOf(i) === 0);
      });
      if (active >= 0) panel.style.order = String((Math.min(n, (rowOf(active) + 1) * cols) - 1) * 2 + 1);
    }

    function placeLink() {
      if (active < 0 || inlineMode()) return;
      const c = cards[active].getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      setCssVar(panel, "--hx-x", `${(c.left + c.width / 2 - p.left).toFixed(1)}px`);
    }

    function markCards() {
      list.classList.toggle("has-selection", active >= 0);
      cards.forEach((card, i) => {
        const on = i === active;
        card.classList.toggle("is-selected", on);
        ctas[i].setAttribute("aria-expanded", on ? "true" : "false");
      });
    }

    function fill(i) {
      titleEl.textContent = names[i];
      countEl.textContent = String(i + 1).padStart(2, "0");
      const copy = lists[i].cloneNode(true);
      pointsEl.replaceChildren(copy);
      pointsEl.classList.toggle("is-two-col", lists[i].children.length > 4);
      stepBtns.forEach((btn) => {
        const target = (i + Number(btn.dataset.hxStep) + n) % n;
        btn.querySelector("[data-hx-step-name]").textContent = names[target];
      });
    }

    function naturalHeight() {
      const prev = panel.style.height;
      panel.style.height = "auto";
      const h = panel.offsetHeight;
      panel.style.height = prev;
      return h;
    }

    function setPanelShown(shown) {
      panel.setAttribute("aria-hidden", shown ? "false" : "true");
      panel.inert = !shown;
    }

    /* ---- shared panel (cards in columns) ---- */
    function openPanel(i) {
      const t = ++token;
      active = i;
      placeRows();
      markCards();
      fill(i);
      setPanelShown(true);
      panel.classList.add("is-present");
      panel.style.height = "0px";
      placeLink();
      const h = naturalHeight();
      void panel.offsetHeight;
      panel.classList.add("is-open");
      panel.style.height = `${h}px`;
      later(() => {
        if (t === token) panel.style.height = "auto";
      }, DUR);
    }

    function closePanel(after) {
      const t = ++token;
      panel.style.height = `${panel.offsetHeight}px`;
      void panel.offsetHeight;
      panel.classList.remove("is-open");
      panel.style.height = "0px";
      const was = active;
      active = -1;
      markCards();
      later(() => {
        if (t !== token) return;
        panel.classList.remove("is-present");
        setPanelShown(false);
        panel.style.height = "";
        if (after) after(was);
      }, DUR);
    }

    function swapPanel(i) {
      const t = ++token;
      const from = panel.offsetHeight;
      active = i;
      markCards();
      placeLink();
      panel.style.height = `${from}px`;
      body.classList.add("is-swapping");
      later(() => {
        if (t !== token) return;
        fill(i);
        const to = naturalHeight();
        panel.style.height = `${from}px`;
        void panel.offsetHeight;
        panel.style.height = `${to}px`;
        body.classList.remove("is-swapping");
        later(() => {
          if (t === token) panel.style.height = "auto";
        }, DUR);
      }, FADE);
    }

    function selectPanel(i, refocus) {
      if (i === active) {
        closePanel();
        return;
      }
      if (active < 0) openPanel(i);
      else if (rowOf(i) === rowOf(active)) swapPanel(i);
      else {
        closePanel(() => {
          openPanel(i);
          if (refocus) refocus.focus({ preventScroll: true });
        });
      }
    }

    /* ---- inline lists (one column) ---- */
    function setInline(i, open) {
      holdAnchor(DUR + 200);
      const box = inlineBoxes[i];
      const card = cards[i];
      const h = box.scrollHeight;
      box.style.height = open ? "0px" : `${h}px`;
      void box.offsetHeight;
      card.classList.toggle("is-open", open);
      ctas[i].setAttribute("aria-expanded", open ? "true" : "false");
      box.inert = !open;
      box.style.height = open ? `${h}px` : "0px";
      later(() => {
        if (card.classList.contains("is-open") === open && open) box.style.height = "auto";
      }, DUR);
    }

    function selectInline(i) {
      if (active >= 0 && active !== i) setInline(active, false);
      const opening = active !== i;
      setInline(i, opening);
      active = opening ? i : -1;
    }

    /* ---- mode: shared panel or inline lists ---- */
    function reset() {
      token++;
      active = -1;
      markCards();
      panel.classList.remove("is-present", "is-open");
      panel.style.height = "";
      panel.style.order = "";
      setPanelShown(false);
      cards.forEach((card, i) => {
        card.classList.remove("is-open");
        inlineBoxes[i].style.height = "";
      });
    }

    function syncLayout() {
      const next = readCols();
      if (next === cols) {
        placeLink();
        return;
      }
      const wasInline = inlineMode();
      const had = active;
      cols = next;
      const inline = inlineMode();
      ctas.forEach((cta, i) => cta.setAttribute("aria-controls", inline ? inlineBoxes[i].id : panel.id));
      inlineBoxes.forEach((box) => {
        box.inert = true;
      });
      if (inline !== wasInline || had < 0) {
        reset();
        placeRows();
        return;
      }
      placeRows();
      placeLink();
    }

    ctas.forEach((cta, i) => {
      on(cta, "click", () => {
        if (inlineMode()) selectInline(i);
        else selectPanel(i);
      });
    });
    on(closeBtn, "click", () => {
      const was = active;
      if (was < 0) return;
      closePanel();
      ctas[was].focus({ preventScroll: true });
    });
    stepBtns.forEach((btn) => {
      on(btn, "click", () => {
        if (active < 0) return;
        selectPanel((active + Number(btn.dataset.hxStep) + n) % n, btn);
      });
    });
    on(list, "keydown", (e) => {
      if (e.key !== "Escape" || active < 0) return;
      const was = active;
      if (inlineMode()) selectInline(was);
      else closePanel();
      ctas[was].focus({ preventScroll: true });
    });

    syncLayout();
    setPanelShown(false);
    if ("ResizeObserver" in window) RO(() => syncLayout()).observe(list);
    else on(window, "resize", syncLayout);
  }

  (() => {
    const pending = new Set(document.querySelectorAll(".io-reveal"));
    const groups = Array.from(document.querySelectorAll("[data-draw-group]"));
    const allIcons = Array.from(document.querySelectorAll(".ex-icon, .js-draw"));
    const icons = allIcons.filter((svg) => !svg.closest("[data-draw-group]"));
    if (!pending.size && !allIcons.length) return;

    /* ---------- icon drawing ---------- */
    const DRAW_MS = 2600;
    const DRAW_GAP = 140;
    const BAND_TOP = 0.26;
    const BAND_BOTTOM = 0.72;

    const lengthOf = (path) => {
      let len = 4000;
      try {
        len = path.getTotalLength();
        if (getComputedStyle(path).vectorEffect === "non-scaling-stroke") {
          const m = path.getScreenCTM();
          if (m) len *= Math.hypot(m.a, m.b);
        }
        len = Math.ceil(len);
      } catch {}
      return len;
    };
   
    const measureAll = () => {
      const paths = allIcons.flatMap((svg) => Array.from(svg.querySelectorAll("path")));
      const lengths = paths.map(lengthOf);
      paths.forEach((path, i) => path.style.setProperty("--len", lengths[i]));
    };
    measureAll();
    let measureTimer = 0;
    on(window, "resize", () => {
      window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(measureAll, 160);
    });

    let current = null;
    let timer = 0;

    const finish = (svg) => {
      svg.querySelectorAll("path").forEach((path) => {
        path.style.transition = "none";
        path.style.strokeDashoffset = "0";
      });
      svg.classList.remove("is-drawing");
      svg.classList.add("is-drawn");
    };

    const startDraw = (svg) => {
      if (current && current !== svg) finish(current);
      clearTimeout(timer);
      current = svg;
      svg.classList.add("is-drawing");
      timer = setTimeout(() => {
        current = null;
      }, DRAW_MS);
    };

    // the icons the band has not started yet
    const undrawn = new Set(icons);
    let drawIo = null;
    const claim = (svg) => {
      undrawn.delete(svg);
      if (drawIo) drawIo.unobserve(svg);
      teardown();
    };

    if (icons.length) {
      if ("IntersectionObserver" in window) {
        drawIo = IO(
          (entries) =>
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              claim(entry.target);
              startDraw(entry.target);
            }),
          { rootMargin: `-${BAND_TOP * 100}% 0px -${(1 - BAND_BOTTOM) * 100}% 0px` }
        );
        icons.forEach((svg) => drawIo.observe(svg));
      } else {
        icons.forEach((svg) => svg.classList.add("is-drawn"));
        undrawn.clear();
      }
    }

    const GROUP_BEAT = 180;
    const undrawnGroups = new Set(groups);
    let groupIo = null;
    const drawGroup = (group, done) => {
      undrawnGroups.delete(group);
      if (groupIo) groupIo.unobserve(group);
      group.querySelectorAll(".ex-icon, .js-draw").forEach((svg, i) => {
        if (done) {
          finish(svg);
          return;
        }
        svg.style.setProperty("--draw-delay", `${i * GROUP_BEAT}ms`);
        svg.classList.add("is-drawing");
      });
      teardown();
    };
    if (groups.length) {
      if ("IntersectionObserver" in window) {
        groupIo = IO(
          (entries) => entries.forEach((entry) => entry.isIntersecting && drawGroup(entry.target, false)),
          { rootMargin: `-${BAND_TOP * 100}% 0px -${(1 - BAND_BOTTOM) * 100}% 0px` }
        );
        groups.forEach((group) => groupIo.observe(group));
      } else {
        groups.forEach((group) => group.querySelectorAll(".ex-icon, .js-draw").forEach(finish));
        undrawnGroups.clear();
      }
    }

    const sweepIcons = () => {
      const bandTop = window.innerHeight * BAND_TOP;
      undrawnGroups.forEach((group) => {
        const r = group.getBoundingClientRect();
        if ((!r.width && !r.height) || r.bottom >= bandTop) return;
        drawGroup(group, r.bottom <= 0);
      });
      undrawn.forEach((svg) => {
        const r = svg.getBoundingClientRect();
        if ((!r.width && !r.height) || r.bottom >= bandTop) return;
        claim(svg);
        if (r.bottom <= 0) finish(svg);
        else startDraw(svg);
      });
    };

    /* ---------- layout reveals ---------- */
    const reveal = (el) => {
      el.classList.add("is-in");
      pending.delete(el);
      if (io) io.unobserve(el);
      teardown();
    };

    let io = null;
    const sweep = () => {
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) reveal(el);
      });
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        sweep();
        sweepIcons();
      });
    };

    // the sweep stays until every reveal has run and every icon is claimed
    function teardown() {
      if (pending.size || undrawn.size || undrawnGroups.size) return;
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }

    if (pending.size && "IntersectionObserver" in window) {
      io = IO(
        (entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target)),
        { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
      );
      pending.forEach((el) => io.observe(el));
    }
    if (pending.size || undrawn.size || undrawnGroups.size) {
      on(window, "scroll", onScroll, { passive: true });
      on(window, "resize", onScroll, { passive: true });
      sweep();
      sweepIcons();
    }
  })();

  setupHeroTrail();
  updateScroll();
  setupSectionReveal();
  setupMobileMenu();
  setupPlaceholderLinks();
  setupAudienceTriptych();
  setupRouteCardHeight();
  setupAudienceConnectors();
  setupExpertiseCatalogue();

  onLoad(() => {
    scheduleTrailOverlay(true);
    const settle = () => {
      trailSettled = true;
      scheduleTrailOverlay(true);
    };
    if (document.fonts && document.fonts.ready) fontsReady(settle, settle);
    else settle();
  });

  return () => {
    closeMenu();
    alive = false;
    listeners.forEach(([target, type, fn, options]) => target.removeEventListener(type, fn, options));
    observers.forEach((observer) => observer.disconnect());
    created.forEach((el) => el.remove());
    window.cancelAnimationFrame(trailOverlayRaf);
    window.clearTimeout(trailOverlaySettleTimer);
    cleanupFns.forEach((fn) => fn());
    window.clearTimeout(anchorTimer);
    document.documentElement.style.overflowAnchor = "";
    delete root.dataset.excta;
  };
}
