import "./home.css";

const NS = "http://www.w3.org/2000/svg";
const mesh = document.querySelector<SVGGElement>("#surface-mesh");
const menuButton = document.querySelector<HTMLButtonElement>("#menu-toggle");
const navigation = document.querySelector<HTMLElement>("#site-nav");
const year = document.querySelector<HTMLElement>("#year");

function project(u: number, v: number): [number, number, number] {
  const major = 1.12;
  const minor = 0.43;
  const x = (major + minor * Math.cos(v)) * Math.cos(u);
  const y = (major + minor * Math.cos(v)) * Math.sin(u);
  const z = minor * Math.sin(v);
  const ax = 1.08;
  const ay = -0.31;
  const rotatedY = y * Math.cos(ax) - z * Math.sin(ax);
  const rotatedZ = y * Math.sin(ax) + z * Math.cos(ax);
  const rotatedX = x * Math.cos(ay) + rotatedZ * Math.sin(ay);
  const depth = -x * Math.sin(ay) + rotatedZ * Math.cos(ay);
  const px = 380 + (rotatedX - rotatedY) * 112;
  const py = 260 + (rotatedX + rotatedY) * 42 - depth * 112;
  return [px, py, depth];
}

function drawCurve(points: [number, number, number][], opacity: number, width: number): void {
  if (!mesh || points.length < 2) return;
  const path = document.createElementNS(NS, "path");
  const d = points.map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  path.setAttribute("d", d);
  path.setAttribute("stroke", "#70e7d2");
  path.setAttribute("stroke-width", String(width));
  path.setAttribute("stroke-opacity", opacity.toFixed(2));
  path.setAttribute("fill", "none");
  mesh.append(path);
}

function buildSurface(): void {
  if (!mesh || mesh.childElementCount > 0) return;
  const rings = 15;
  const meridians = 22;
  const segments = 72;
  for (let j = 0; j < rings; j++) {
    const v = (Math.PI * 2 * j) / rings;
    const points: [number, number, number][] = [];
    for (let i = 0; i <= segments; i++) {
      points.push(project((Math.PI * 2 * i) / segments, v));
    }
    const depth = points.reduce((sum, point) => sum + point[2], 0) / points.length;
    drawCurve(points, 0.28 + ((depth + 1.5) / 3) * 0.4, 1.05);
  }
  for (let j = 0; j < meridians; j++) {
    const u = (Math.PI * 2 * j) / meridians;
    const points: [number, number, number][] = [];
    for (let i = 0; i <= segments; i++) {
      points.push(project(u, (Math.PI * 2 * i) / segments));
    }
    const depth = points.reduce((sum, point) => sum + point[2], 0) / points.length;
    drawCurve(points, 0.2 + ((depth + 1.5) / 3) * 0.32, 0.85);
  }
}

buildSurface();

menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("is-open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});
navigation?.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});
if (year) year.textContent = String(new Date().getFullYear());
