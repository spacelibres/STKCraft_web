"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { geoCircle, geoOrthographic, geoPath } from "d3-geo";
import type { Feature, MultiPolygon } from "geojson";
import { LAND } from "@/lib/land";
import type { SiteContent } from "@/lib/content";

type Layer = "fleet" | "track" | "cone" | "labels";
type ConsoleCopy = SiteContent["workspace"]["console"];

const R = 6371;
const ALT = 420;
const INC = (51.6 * Math.PI) / 180;
const PERIOD = 92.7;
const DAY = 1440;
const EARTH_ROTATION = 1436;
type Station = { lat: number; lon: number; city: string };
const minElevation = 10;
const U0 = -0.6;
const LON0 = (-8 * Math.PI) / 180;

const LAND_FEATURE: Feature<MultiPolygon> = {
  type: "Feature",
  properties: {},
  geometry: {
    type: "MultiPolygon",
    coordinates: LAND.map((ring) => [ring]),
  },
};

function wrapLon(lon: number) {
  return ((lon + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
}

function subpoint(minutes: number) {
  const u = U0 + 2 * Math.PI * (minutes / PERIOD);
  const lat = Math.asin(Math.sin(INC) * Math.sin(u));
  const lon = wrapLon(
    Math.atan2(Math.cos(INC) * Math.sin(u), Math.cos(u)) +
      LON0 -
      2 * Math.PI * (minutes / EARTH_ROTATION),
  );
  return { lat, lon };
}

function elevationFor(site: Station, sat: { lat: number; lon: number }) {
  const dLon = sat.lon - site.lon;
  const cosC =
    Math.sin(site.lat) * Math.sin(sat.lat) +
    Math.cos(site.lat) * Math.cos(sat.lat) * Math.cos(dLon);
  const c = Math.acos(Math.max(-1, Math.min(1, cosC)));
  return (Math.atan2(Math.cos(c) - R / (R + ALT), Math.sin(c)) * 180) / Math.PI;
}

type PassWindow = { start: number; end: number; peak: number; max: number };

function findWindows(site: Station): PassWindow[] {
  const windows: PassWindow[] = [];
  let open: { start: number; peak: number; max: number } | null = null;
  for (let minute = 0; minute < DAY; minute += 1 / 16) {
    const elevation = elevationFor(site, subpoint(minute));
    if (elevation >= minElevation) {
      if (!open) open = { start: minute, peak: minute, max: elevation };
      else if (elevation > open.max) {
        open.max = elevation;
        open.peak = minute;
      }
    } else if (open) {
      windows.push({
        peak: open.peak,
        start: open.start,
        end: minute - 1 / 16,
        max: open.max,
      });
      open = null;
    }
  }
  if (open)
    windows.push({
      peak: open.peak,
      start: open.start,
      end: DAY - 1,
      max: open.max,
    });
  return windows;
}

function distanceFor(site: Station, sat: { lat: number; lon: number }) {
  const dLon = sat.lon - site.lon;
  const cosC =
    Math.sin(site.lat) * Math.sin(sat.lat) +
    Math.cos(site.lat) * Math.cos(sat.lat) * Math.cos(dLon);
  const c = Math.acos(Math.max(-1, Math.min(1, cosC)));
  return Math.sqrt(
    R * R + (R + ALT) * (R + ALT) - 2 * R * (R + ALT) * Math.cos(c),
  );
}

const DEG = 180 / Math.PI;
const mask = minElevation / DEG;
const coverage = (site: Station) =>
  geoCircle()
    .center([site.lon * DEG, site.lat * DEG])
    .radius((Math.acos((R / (R + ALT)) * Math.cos(mask)) - mask) * DEG)();
function unwrapTrack(minutes: number) {
  const points: [number, number][] = [];
  let previous: number | null = null;
  for (let offset = -PERIOD / 2; offset <= PERIOD / 2; offset += 0.35) {
    const sat = subpoint(minutes + offset);
    let lon = (sat.lon * 180) / Math.PI;
    if (previous !== null) {
      while (lon - previous > 180) lon -= 360;
      while (lon - previous < -180) lon += 360;
    }
    previous = lon;
    points.push([lon, (sat.lat * 180) / Math.PI]);
  }
  return points;
}

function formatMinutes(minutes: number, seconds = false) {
  const normalized = ((minutes % DAY) + DAY) % DAY;
  const hour = Math.floor(normalized / 60);
  const minute = Math.floor(normalized % 60);
  if (!seconds)
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const second = Math.floor((normalized % 1) * 60);
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
}

function makeStars() {
  let seed = 0x53544b;
  const random = () => {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 540 }, () => ({
    x: random(),
    y: random(),
    r: 0.35 + random() * 0.8,
    a: 0.15 + random() * 0.45,
  }));
}
const STARS = makeStars();

type Camera = { lat: number; lon: number } & { zoom: number };

const tau = Math.PI * 2;
const clamp = (x: number, limit: number) =>
  Math.max(-limit, Math.min(limit, x));

// Sample the night texture once per camera change. Playback only redraws the orbital overlay.
function paintEarth(
  canvas: HTMLCanvasElement,
  camera: Camera,
  texture: ImageData | null,
) {
  const ctx = canvas.getContext("2d")!;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const dpr = Math.min(2, devicePixelRatio);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  const x = w / 2,
    y = h / 2;
  const r = Math.min(w * 0.405, h * 0.405) * camera.zoom;
  const projection = geoOrthographic()
    .translate([x, y])
    .scale(r)
    .rotate([-camera.lon, -camera.lat]);
  const path = geoPath(projection, ctx);
  const halo = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.36);
  halo.addColorStop(0, "#007bff");
  halo.addColorStop(0.22, "#206ac4");
  halo.addColorStop(0.3, "#092959");
  halo.addColorStop(1, "#020712");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);
  for (const star of STARS) {
    ctx.fillStyle = "rgba(188,218,255," + star.a + ")";
    ctx.fillRect(star.x * w, star.y * h, star.r, star.r);
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fillStyle = "#062049";
  ctx.fill();
  if (texture) {
    const side = Math.min(1400, Math.ceil(2 * r * dpr));
    const tile = document.createElement("canvas");
    tile.width = tile.height = side;
    const c = tile.getContext("2d")!;
    const pixels = c.createImageData(side, side);
    const a = camera.lat / DEG,
      sin = Math.sin(a),
      cos = Math.cos(a);
    const src = texture.data;
    for (let j = 0; j < side; j++) {
      const v = 1 - ((j + 0.5) * 2) / side;
      for (let i = 0; i < side; i++) {
        const u = ((i + 0.5) * 2) / side - 1;
        const z = Math.sqrt(1 - u * u - v * v);
        if (!Number.isFinite(z)) continue;
        const lon = Math.atan2(u, z * cos - v * sin) + camera.lon / DEG;
        const lat = Math.asin(clamp(v * cos + z * sin, 1));
        const tx = Math.floor(
          ((((lon / tau + 0.5) % 1) + 1) % 1) * texture.width,
        );
        const ty = Math.min(
          texture.height - 1,
          Math.floor((0.5 - lat / Math.PI) * texture.height),
        );
        const k = (ty * texture.width + tx) * 4,
          l = (j * side + i) * 4;
        const rim = (1 - z) ** 3 * (1.2 + 0.55 * v - 0.25 * u);
        const light = 0.68 + 0.36 * v - 0.22 * u;
        pixels.data[l] = src[k] * 1.34 + 3 + 67 * rim;
        pixels.data[l + 1] = src[k + 1] * 1.16 + 15 * light + 132 * rim;
        pixels.data[l + 2] = src[k + 2] * 0.82 + 36 * light + 190 * rim;
        pixels.data[l + 3] = 255;
      }
    }
    c.putImageData(pixels, 0, 0);
    ctx.drawImage(tile, x - r, y - r, 2 * r, 2 * r);
  }
  ctx.beginPath();
  path(LAND_FEATURE);
  ctx.strokeStyle = "#81c4ff55";
  ctx.lineWidth = 0.55;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.strokeStyle = "#9bdcff";
  ctx.lineWidth = 1;
  ctx.stroke();
  return { projection, x, y, r, w, h, dpr };
}

function fleetAt(site: Station, time: number) {
  const rotation = (tau * time) / EARTH_ROTATION;
  return Array.from({ length: 24 * 24 }, (_, i) => {
    const plane = Math.floor(i / 24);
    const phase = tau * (time / PERIOD + ((i % 24) + plane / 24) / 24);
    const lat = Math.asin(Math.sin(INC) * Math.sin(phase));
    const lon =
      Math.atan2(Math.cos(INC) * Math.sin(phase), Math.cos(phase)) +
      (plane * tau) / 24 -
      rotation;
    return {
      lat,
      lon,
      visible: elevationFor(site, { lat, lon }) >= minElevation,
    };
  });
}

type Point = [number, number];
function renderScene(
  site: Station,
  footprint: ReturnType<typeof coverage>,
  canvas: HTMLCanvasElement,
  view: ReturnType<typeof paintEarth>,
  time: number,
  layers: Record<Layer, boolean>,
  fleet: ReturnType<typeof fleetAt>,
  copy: ConsoleCopy,
) {
  const { x, y, r, w, h, dpr, projection } = view;
  const ctx = canvas.getContext("2d")!;
  if (
    canvas.width !== Math.floor(w * dpr) ||
    canvas.height !== Math.floor(h * dpr)
  ) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const path = geoPath(projection, ctx);
  const [lon0, lat0] = projection.rotate().map((v) => -v / DEG);
  const sin = Math.sin(lat0),
    cos = Math.cos(lat0);
  function project(
    { lon, lat }: Station | ReturnType<typeof subpoint>,
    altitude = ALT,
  ): Point | null {
    const dx = Math.cos(lat) * Math.sin(lon - lon0);
    const dy = Math.sin(lat) * cos - Math.cos(lat) * Math.cos(lon - lon0) * sin;
    const depth =
      Math.sin(lat) * sin + Math.cos(lat) * Math.cos(lon - lon0) * cos;
    const scale = 1 + altitude / R;
    if (depth < 0 && (dx * dx + dy * dy) * scale * scale < 1) return null;
    return [x + r * scale * dx, y - r * scale * dy];
  }
  function line(a: Point, b: Point, color: string, width = 1) {
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function dot(p: Point, size: number, color: string) {
    ctx.beginPath();
    ctx.arc(...p, size, 0, tau);
    ctx.fillStyle = color;
    ctx.fill();
  }
  const station = project(site, 0);
  const sat = subpoint(time),
    iss = project(sat);
  if (layers.cone) {
    ctx.beginPath();
    path(footprint);
    ctx.fillStyle = "#007bff42";
    ctx.fill();
    ctx.strokeStyle = "#5abaff";
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  if (layers.track) {
    ctx.beginPath();
    path({ type: "LineString", coordinates: unwrapTrack(time) });
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = "#ffbaa4";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);
    let prev = null;
    for (let i = -180; i <= 180; i++) {
      const offset = (i * PERIOD) / 360;
      const point = subpoint(time + offset);
      point.lon += (tau * offset) / EARTH_ROTATION;
      const pos = project(point);
      if (prev && pos) line(prev, pos, i <= 0 ? "#ff664e" : "#ff9883", 1.7);
      prev = pos;
    }
  }
  if (layers.fleet)
    for (const s of fleet) {
      const p = project(s);
      if (!p) continue;
      if (s.visible && station && layers.cone) line(station, p, "#60f2cfaa");
      dot(p, s.visible ? 2.3 : 1.15, s.visible ? "#76ffdb" : "#95d6ffd9");
      if (s.visible) dot(p, 5, "#55ffcf30");
    }
  if (station && iss && layers.cone && elevationFor(site, sat) >= minElevation)
    line(station, iss, "#fff", 1.8);
  function marker(
    p: Point | null,
    name: string,
    color: string,
    direction: number,
  ) {
    if (!p) return;
    dot(p, 11, color + "40");
    dot(p, 5, "white");
    dot(p, 3.5, color);
    if (!layers.labels) return;
    ctx.font = "bold 12px Arial, sans-serif";
    const width = ctx.measureText(name).width + 16;
    const left = Math.max(
      6,
      Math.min(
        w - width - 6,
        p[0] + direction * 32 - (direction < 0 ? width : 0),
      ),
    );
    const top = Math.max(32, Math.min(h - 62, p[1] + direction * 36 - 12));
    line(p, [left + width / 2, top + 12], color);
    ctx.fillStyle = "#061324ed";
    ctx.fillRect(left, top, width, 24);
    ctx.fillStyle = "white";
    ctx.fillText(name, left + 8, top + 16);
  }
  marker(station, site.city || copy.station, "#259bff", 1);
  marker(iss, copy.satellite, "#ff593f", -1);
}

const speeds = [1, 30, 120, 720];

export function MissionConsole({ copy }: { copy: ConsoleCopy }) {
  const [position, setPosition] = useState<Station | null>();
  const [manual, setManual] = useState(false);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    let alive = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch("/api/station", { cache: "no-store", signal: controller.signal })
      .then((r) => r.json())
      .then(({ station }) => {
        if (
          !station ||
          !Number.isFinite(station.lat) ||
          !Number.isFinite(station.lon) ||
          Math.abs(station.lat) > 90 ||
          Math.abs(station.lon) > 180
        )
          throw Error();
        if (alive) setPosition(station);
      })
      .catch(() => alive && setPosition(null))
      .finally(() => clearTimeout(timer));
    return () => {
      alive = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  if (position === undefined)
    return <div className="console console__bar">{copy.locating}</div>;
  if (!position || editing)
    return (
      <form
        className="console console__bar station-form"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setManual(true);
          setEditing(false);
          setPosition({
            lat: Number(data.get("lat")),
            lon: Number(data.get("lon")),
            city: "",
          });
        }}
      >
        <strong>{position ? copy.station : copy.unavailable}</strong>
        <label>
          {copy.latitude}{" "}
          <input
            required
            defaultValue={position?.lat}
            name="lat"
            type="number"
            min="-90"
            max="90"
            step="any"
          />
        </label>
        <label>
          {copy.longitude}{" "}
          <input
            required
            defaultValue={position?.lon}
            name="lon"
            type="number"
            min="-180"
            max="180"
            step="any"
          />
        </label>
        <button>{copy.apply}</button>
        {position && (
          <button type="button" onClick={() => setEditing(false)}>
            {copy.cancel}
          </button>
        )}
      </form>
    );
  return (
    <Workspace
      position={position}
      copy={copy}
      manual={manual}
      edit={() => setEditing(true)}
    />
  );
}

function Workspace({
  position,
  copy,
  manual,
  edit,
}: {
  position: Station;
  copy: ConsoleCopy;
  manual: boolean;
  edit: () => void;
}) {
  const site = useMemo(
    () => ({ ...position, lat: position.lat / DEG, lon: position.lon / DEG }),
    [position],
  );
  const home = { lat: position.lat * 0.75, lon: position.lon - 16, zoom: 1 };
  const footprint = useMemo(() => coverage(site), [site]);
  const WINDOWS = useMemo(() => findWindows(site), [site]);
  const initial = WINDOWS.reduce<PassWindow | undefined>(
    (best, p) => (!best || p.max > best.max ? p : best),
    undefined,
  );
  const earth = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number; camera: Camera } | null>(null);
  const [size, setSize] = useState(0);
  const [camera, setCamera] = useState(home);
  const [texture, setTexture] = useState<ImageData | null>(null);
  const [view, setView] = useState<ReturnType<typeof paintEarth>>();
  const [time, setTime] = useState(
    initial ? Math.max(initial.start, initial.peak - 1.5) : 0,
  );
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(30);
  const [layers, setLayers] = useState({
    track: true,
    cone: true,
    labels: true,
    fleet: true,
  });
  const fleet = useMemo(() => fleetAt(site, time), [time, site]);
  const sat = subpoint(time);
  const elevation = elevationFor(site, sat);
  const active = WINDOWS.find((p) => time >= p.start && time <= p.end);
  const next = WINDOWS.find((p) => p.start > time);
  const selected = active ?? next ?? WINDOWS[WINDOWS.length - 1];
  const graph = useMemo(
    () =>
      !selected
        ? ""
        : Array.from({ length: 101 }, (_, i) => {
            const m =
              selected.start + ((selected.end - selected.start) * i) / 100;
            return i * 2 + "," + (62 - elevationFor(site, subpoint(m)) * 0.65);
          }).join(" "),
    [selected, site],
  );

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const temp = document.createElement("canvas");
      temp.width = image.width;
      temp.height = image.height;
      const c = temp.getContext("2d")!;
      c.drawImage(image, 0, 0);
      setTexture(c.getImageData(0, 0, image.width, image.height));
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          image.src = "/earth-viirs.png";
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(earth.current!);
    return () => {
      observer.disconnect();
      image.onload = null;
    };
  }, []);
  useEffect(() => {
    const canvas = earth.current!;
    const observer = new ResizeObserver(() => setSize((n) => n + 1));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      setView(paintEarth(earth.current!, camera, texture)),
    );
    return () => cancelAnimationFrame(frame);
  }, [camera, texture, size]);

  useEffect(() => {
    if (view)
      renderScene(
        site,
        footprint,
        overlay.current!,
        view,
        time,
        layers,
        fleet,
        copy,
      );
  }, [view, time, layers, fleet, copy]);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now(),
      frame = 0;
    function tick(now: number) {
      const delta = (now - last) / 1000;
      if (delta >= 1 / 30) {
        setTime((t) => (t + (Math.min(delta, 0.25) * speed) / 60) % DAY);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);

  function seek(t: number) {
    setPlaying(false);
    setTime(t);
  }
  function zoom(step: number) {
    setCamera((c) => ({
      ...c,
      zoom: Math.max(0.7, Math.min(2, c.zoom + step)),
    }));
  }
  return (
    <div className="console" role="group" aria-label={copy.windowTitle}>
      <div className="console__bar">
        <strong>{copy.windowTitle}</strong>
        <span>{copy.illustrative}</span>
      </div>
      <div className="console__body">
        <div className="console__stage">
          <canvas ref={earth} aria-hidden="true" />
          <canvas
            ref={overlay}
            role="img"
            aria-label={copy.stageLabel}
            title={copy.drag}
            tabIndex={0}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, camera };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              const scale = 68 / (view?.r ?? 200);
              setCamera({
                ...d.camera,
                lon: d.camera.lon - (e.clientX - d.x) * scale,
                lat: clamp(d.camera.lat + (e.clientY - d.y) * scale, 85),
              });
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
            onKeyDown={(e) => {
              if (!e.key.startsWith("Arrow")) return;
              e.preventDefault();
              setCamera({
                ...camera,
                lon:
                  camera.lon +
                  (e.key === "ArrowLeft" ? -8 : e.key === "ArrowRight" ? 8 : 0),
                lat: clamp(
                  camera.lat +
                    (e.key === "ArrowUp" ? 8 : e.key === "ArrowDown" ? -8 : 0),
                  85,
                ),
              });
            }}
          />
          <div className="readout">
            <span>ISS &nbsp; / &nbsp; {copy.satelliteMeta}</span>
            <b>{formatMinutes(time, true)} UTC</b>
            <span>
              {(sat.lat * DEG).toFixed(2)}° &nbsp; {(sat.lon * DEG).toFixed(2)}°
            </span>
          </div>
          <div className="camera">
            <button aria-label={copy.zoomIn} onClick={() => zoom(0.2)}>
              +
            </button>
            <button aria-label={copy.zoomOut} onClick={() => zoom(-0.2)}>
              −
            </button>
            <button
              aria-label={copy.reset}
              title={copy.reset}
              onClick={() => setCamera(home)}
            >
              ⌖
            </button>
          </div>
          <div className="fleet-count" hidden={!layers.fleet}>
            {copy.visible} &nbsp;{" "}
            <b>
              {fleet.filter((s) => s.visible).length} / {fleet.length}
            </b>
          </div>
          <small className="earth-credit">NASA / NOAA · VIIRS</small>
        </div>
        <div className="layer-list">
          {(["fleet", "track", "cone", "labels"] as const).map((key) => (
            <button
              className="layer"
              key={key}
              aria-pressed={layers[key]}
              onClick={() => setLayers({ ...layers, [key]: !layers[key] })}
            >
              <i />
              {
                {
                  fleet: copy.fleet,
                  track: copy.groundTrack,
                  cone: copy.footprint,
                  labels: copy.labels,
                }[key]
              }
            </button>
          ))}
        </div>
        <aside className="telemetry">
          <header>
            <strong>
              {site.city || copy.station} <small> / ISS</small>
            </strong>
            <span className={elevation >= 10 ? "linked" : ""}>
              {elevation >= 10 ? copy.inPass : copy.outside}
            </span>
          </header>
          <div className="station-info">
            <button onClick={edit} title={copy.apply}>
              {manual ? copy.station : copy.ip} · {position.lat.toFixed(1)}°,{" "}
              {position.lon.toFixed(1)}° ✎
            </button>
            {!manual && (
              <a href="https://db-ip.com" rel="noreferrer" target="_blank">
                IP Geolocation by DB-IP
              </a>
            )}
          </div>
          <div className="metrics">
            <div>
              {copy.elevation}
              <b>{elevation.toFixed(1)}°</b>
            </div>
            <div>
              {copy.range}
              <b>
                {Math.round(distanceFor(site, sat)).toLocaleString("en-US")} km
              </b>
            </div>
          </div>
          {selected ? (
            <>
              {" "}
              <header>
                <span>{!active && next ? copy.nextPass : copy.peak}</span>
                <b>{selected.max.toFixed(1)}°</b>
              </header>
              <svg viewBox="0 0 200 64" role="img" aria-label={copy.peak}>
                <path
                  d="M0 4H200 M0 30H200 M0 55.5H200"
                  fill="none"
                  stroke="#354b61"
                  strokeDasharray="2 3"
                />
                <polygon points={`0,55.5 ${graph} 200,55.5`} fill="#007bff38" />
                <polyline
                  points={graph}
                  fill="none"
                  stroke="#55afff"
                  strokeWidth="1.6"
                />
                {active && (
                  <circle
                    cx={
                      (200 * (time - active.start)) /
                      Math.max(0.001, active.end - active.start)
                    }
                    cy={62 - elevation * 0.65}
                    r="3"
                    fill="#fff"
                  />
                )}
              </svg>
              <header>
                <span>{formatMinutes(selected.start, true)}</span>
                <span>10°</span>
                <span>{formatMinutes(selected.end, true)}</span>
              </header>
            </>
          ) : (
            <p>{copy.noWindows}</p>
          )}
          {selected && <h4>{copy.accessWindows} · UTC</h4>}
          <div className="windows">
            {WINDOWS.map((p, i) => (
              <button
                key={i}
                aria-pressed={active === p}
                onClick={() => {
                  seek(p.peak);
                  setCamera(home);
                }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {formatMinutes(p.start)}–{formatMinutes(p.end)}
                <i>
                  <em style={{ width: (p.max / 90) * 100 + "%" }} />
                </i>
                <b>{p.max.toFixed(1)}°</b>
              </button>
            ))}
          </div>
        </aside>
      </div>
      <div className="console__timeline">
        <button
          className="play"
          type="button"
          aria-label={playing ? copy.pause : copy.play}
          aria-pressed={playing}
          onClick={() => setPlaying((value) => !value)}
        >
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        </button>
        <button
          className="rate"
          aria-label={copy.speed + " " + speed + "×"}
          onClick={() =>
            setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])
          }
        >
          {speed}×
        </button>
        <span className="mono console__clock">{formatMinutes(time, true)}</span>
        <div className="scrub">
          <input
            id="timeline"
            type="range"
            min="0"
            max={DAY - 0.001}
            step="any"
            value={time}
            onChange={(event) => {
              setPlaying(false);
              setTime(Number(event.target.value));
            }}
            aria-label={copy.timeLabel}
            aria-valuetext={`${formatMinutes(time, true)} UTC`}
            style={{ "--value": (time / DAY) * 100 + "%" } as CSSProperties}
          />
          <div className="scrub__ticks" aria-hidden="true">
            {WINDOWS.map((window) => (
              <span
                key={`tick-${window.start}`}
                style={{
                  left: `${(window.start / DAY) * 100}%`,
                  width: `${Math.max(0.4, ((window.end - window.start) / DAY) * 100)}%`,
                }}
              />
            ))}
          </div>
        </div>
        <span className="mono">{copy.day}</span>
      </div>
    </div>
  );
}
