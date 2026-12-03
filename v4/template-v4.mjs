// Template for the 3 December 2026 front page — authored in this session.
// Renders the build data (src/data.json) into a single self-contained
// 1024x1024 HTML page: cream/navy/red/gold broadsheet, bright flat SVG
// scenes, no network, no external assets.
export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ---- flat SVG scenes (bright, ~50% of a hero card, strip on small cards)
function scene(art, w, h) {
  const sky = "#bfe0f2", sun = "#f6c453", navy = "#1d2f57", red = "#b3271e";
  const scenes = {
    kyiv: `<rect width="${w}" height="${h}" fill="${sky}"/><circle cx="${w * 0.82}" cy="${h * 0.22}" r="${h * 0.16}" fill="${sun}"/><rect x="0" y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="#e8d9a8"/><rect x="${w * 0.06}" y="${h * 0.36}" width="${w * 0.2}" height="${h * 0.4}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.09}" y="${h * 0.42}" width="${w * 0.03}" height="${h * 0.3}" fill="${navy}"/><rect x="${w * 0.15}" y="${h * 0.42}" width="${w * 0.03}" height="${h * 0.3}" fill="${navy}"/><rect x="${w * 0.21}" y="${h * 0.42}" width="${w * 0.03}" height="${h * 0.3}" fill="${navy}"/><path d="M ${w * 0.04} ${h * 0.36} L ${w * 0.16} ${h * 0.22} L ${w * 0.28} ${h * 0.36} Z" fill="${red}" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.34}" y="${h * 0.44}" width="${w * 0.14}" height="${h * 0.32}" fill="#d9c48a" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.34}" y="${h * 0.38}" width="${w * 0.14}" height="${h * 0.08}" fill="${navy}"/><rect x="${w * 0.54}" y="${h * 0.3}" width="${w * 0.18}" height="${h * 0.46}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.58}" y="${h * 0.36}" width="${w * 0.03}" height="${h * 0.36}" fill="${navy}"/><rect x="${w * 0.64}" y="${h * 0.36}" width="${w * 0.03}" height="${h * 0.36}" fill="${navy}"/><path d="M ${w * 0.76} ${h * 0.76} L ${w * 0.82} ${h * 0.34} L ${w * 0.88} ${h * 0.76} Z" fill="#8a8f98"/><circle cx="${w * 0.82}" cy="${h * 0.3}" r="${h * 0.08}" fill="#5b6068"/><circle cx="${w * 0.9}" cy="${h * 0.45}" r="${h * 0.09}" fill="#f0a35e"/><circle cx="${w * 0.94}" cy="${h * 0.58}" r="${h * 0.06}" fill="#f0a35e"/>`,
    boat: `<rect width="${w}" height="${h}" fill="${sky}"/><circle cx="${w * 0.15}" cy="${h * 0.2}" r="${h * 0.15}" fill="${sun}"/><path d="M0 ${h * 0.62} Q ${w * 0.25} ${h * 0.52} ${w * 0.5} ${h * 0.62} T ${w} ${h * 0.62} V ${h} H0 Z" fill="#2f6db3"/><path d="M0 ${h * 0.72} Q ${w * 0.25} ${h * 0.64} ${w * 0.5} ${h * 0.72} T ${w} ${h * 0.72} V ${h} H0 Z" fill="#1d4e89"/><path d="M ${w * 0.28} ${h * 0.55} L ${w * 0.72} ${h * 0.55} L ${w * 0.66} ${h * 0.78} L ${w * 0.34} ${h * 0.78} Z" fill="#7a4a21" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.47}" y="${h * 0.18}" width="${w * 0.02}" height="${h * 0.4}" fill="#5b3a1a"/><path d="M ${w * 0.49} ${h * 0.2} L ${w * 0.66} ${h * 0.42} L ${w * 0.49} ${h * 0.42} Z" fill="#f4ead0" stroke="${navy}" stroke-width="1.5"/><circle cx="${w * 0.36}" cy="${h * 0.48}" r="${h * 0.05}" fill="#f2c89b"/><circle cx="${w * 0.44}" cy="${h * 0.48}" r="${h * 0.05}" fill="#8a5a3b"/><circle cx="${w * 0.52}" cy="${h * 0.48}" r="${h * 0.05}" fill="#f2c89b"/><circle cx="${w * 0.60}" cy="${h * 0.48}" r="${h * 0.05}" fill="#5b3a1a"/><circle cx="${w * 0.84}" cy="${h * 0.82}" r="${h * 0.07}" fill="#e2574c" stroke="#fff" stroke-width="2"/>`,
    clipper: `<rect width="${w}" height="${h}" fill="#dcebf7"/><circle cx="${w * 0.88}" cy="${h * 0.18}" r="${h * 0.14}" fill="${sun}"/><circle cx="${w * 0.08}" cy="${h * 0.14}" r="2.5" fill="${navy}"/><circle cx="${w * 0.45}" cy="${h * 0.1}" r="2.5" fill="${navy}"/><circle cx="${w * 0.62}" cy="${h * 0.24}" r="2" fill="${navy}"/><circle cx="${w * 0.22}" cy="${h * 0.78}" r="${h * 0.34}" fill="#3f8fd2"/><path d="M ${w * 0.05} ${h * 0.62} Q ${w * 0.22} ${h * 0.42} ${w * 0.38} ${h * 0.66} Q ${w * 0.22} ${h * 0.95} ${w * 0.05} ${h * 0.62} Z" fill="#7ec850"/><path d="M ${w * 0.14} ${h * 0.55} Q ${w * 0.30} ${h * 0.5} ${w * 0.36} ${h * 0.72} Q ${w * 0.24} ${h * 0.82} ${w * 0.14} ${h * 0.55} Z" fill="#2f6db3"/><rect x="${w * 0.56}" y="${h * 0.44}" width="${w * 0.34}" height="${h * 0.1}" fill="#c8ccd4" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.68}" y="${h * 0.32}" width="${w * 0.1}" height="${h * 0.34}" fill="#e8b64c" stroke="${navy}" stroke-width="2"/><circle cx="${w * 0.73}" cy="${h * 0.49}" r="${h * 0.09}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.56} ${h * 0.49} L ${w * 0.36} ${h * 0.62} M ${w * 0.90} ${h * 0.49} L ${w * 0.97} ${h * 0.38}" stroke="#b3271e" stroke-width="3" stroke-dasharray="6 4"/>`,
    nato: `<rect width="${w}" height="${h}" fill="#dcebf7"/><rect x="${w * 0.04}" y="${h * 0.08}" width="${w * 0.4}" height="${h * 0.84}" fill="${navy}"/><circle cx="${w * 0.24}" cy="${h * 0.5}" r="${h * 0.26}" fill="none" stroke="${sun}" stroke-width="4"/><path d="M ${w * 0.24} ${h * 0.28} L ${w * 0.29} ${h * 0.44} L ${w * 0.40} ${h * 0.44} L ${w * 0.31} ${h * 0.54} L ${w * 0.35} ${h * 0.68} L ${w * 0.24} ${h * 0.60} L ${w * 0.13} ${h * 0.68} L ${w * 0.17} ${h * 0.54} L ${w * 0.08} ${h * 0.44} L ${w * 0.19} ${h * 0.44} Z" fill="${sun}"/><text x="${w * 0.24}" y="${h * 0.9}" font-size="${h * 0.13}" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="bold">NATO</text><rect x="${w * 0.5}" y="${h * 0.14}" width="${w * 0.46}" height="${h * 0.3}" fill="#fff" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.5}" y="${h * 0.29}" width="${w * 0.46}" height="${h * 0.15}" fill="${red}"/><text x="${w * 0.73}" y="${h * 0.40}" font-size="${h * 0.14}" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="bold">POLAND</text><rect x="${w * 0.5}" y="${h * 0.56}" width="${w * 0.46}" height="${h * 0.3}" fill="#fff" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.5}" y="${h * 0.66}" width="${w * 0.46}" height="${h * 0.1}" fill="#2f6db3"/><rect x="${w * 0.5}" y="${h * 0.76}" width="${w * 0.46}" height="${h * 0.1}" fill="${red}"/><text x="${w * 0.73}" y="${h * 0.64}" font-size="${h * 0.14}" text-anchor="middle" fill="${navy}" font-family="Arial" font-weight="bold">RUSSIA</text>`,
    scales: `<rect width="${w}" height="${h}" fill="#f2e3b6"/><rect x="${w * 0.1}" y="${h * 0.55}" width="${w * 0.8}" height="${h * 0.12}" fill="#d9c48a"/><rect x="${w * 0.42}" y="${h * 0.2}" width="${w * 0.16}" height="${h * 0.4}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.38} ${h * 0.22} L ${w * 0.62} ${h * 0.22} L ${w * 0.58} ${h * 0.12} L ${w * 0.42} ${h * 0.12} Z" fill="${red}"/><line x1="${w * 0.5}" y1="${h * 0.22}" x2="${w * 0.5}" y2="${h * 0.62}" stroke="${navy}" stroke-width="3"/><line x1="${w * 0.3}" y1="${h * 0.28}" x2="${w * 0.7}" y2="${h * 0.28}" stroke="${navy}" stroke-width="3"/><path d="M ${w * 0.22} ${h * 0.28} L ${w * 0.38} ${h * 0.28} L ${w * 0.30} ${h * 0.5} Z" fill="${sun}" stroke="${navy}" stroke-width="1.5"/><path d="M ${w * 0.62} ${h * 0.28} L ${w * 0.78} ${h * 0.28} L ${w * 0.70} ${h * 0.5} Z" fill="${sun}" stroke="${navy}" stroke-width="1.5"/><rect x="${w * 0.82}" y="${h * 0.3}" width="${w * 0.12}" height="${h * 0.35}" fill="#fff" stroke="${navy}" stroke-width="2"/><line x1="${w * 0.84}" y1="${h * 0.4}" x2="${w * 0.92}" y2="${h * 0.4}" stroke="${navy}" stroke-width="2"/><line x1="${w * 0.84}" y1="${h * 0.48}" x2="${w * 0.92}" y2="${h * 0.48}" stroke="${navy}" stroke-width="2"/>`,
    tents: `<rect width="${w}" height="${h}" fill="#9fb8c8"/><rect x="0" y="${h * 0.66}" width="${w}" height="${h * 0.34}" fill="#8a7a52"/><path d="M ${w * 0.06} ${h * 0.66} L ${w * 0.2} ${h * 0.34} L ${w * 0.34} ${h * 0.66} Z" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.38} ${h * 0.66} L ${w * 0.52} ${h * 0.34} L ${w * 0.66} ${h * 0.66} Z" fill="#e8d9a8" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.70} ${h * 0.66} L ${w * 0.84} ${h * 0.34} L ${w * 0.98} ${h * 0.66} Z" fill="#d9c48a" stroke="${navy}" stroke-width="2"/><line x1="${w * 0.15}" y1="${h * 0.08}" x2="${w * 0.1}" y2="${h * 0.3}" stroke="#2f6db3" stroke-width="3"/><line x1="${w * 0.5}" y1="${h * 0.05}" x2="${w * 0.45}" y2="${h * 0.28}" stroke="#2f6db3" stroke-width="3"/><line x1="${w * 0.85}" y1="${h * 0.1}" x2="${w * 0.8}" y2="${h * 0.32}" stroke="#2f6db3" stroke-width="3"/><ellipse cx="${w * 0.5}" cy="${h * 0.78}" rx="${w * 0.3}" ry="${h * 0.1}" fill="#5b87a8"/>`,
    train: `<rect width="${w}" height="${h}" fill="#bfe0f2"/><rect x="0" y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="#e8d9a8"/><rect x="${w * 0.6}" y="${h * 0.18}" width="${w * 0.3}" height="${h * 0.5}" fill="${red}" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.63}" y="${h * 0.24}" width="${w * 0.24}" height="${h * 0.12}" fill="#f4ead0"/><rect x="${w * 0.6}" y="${h * 0.12}" width="${w * 0.3}" height="${h * 0.08}" fill="${sun}" stroke="${navy}" stroke-width="1.5"/><rect x="${w * 0.08}" y="${h * 0.3}" width="${w * 0.42}" height="${h * 0.34}" fill="#1d4e89" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.12}" y="${h * 0.36}" width="${w * 0.08}" height="${h * 0.1}" fill="#bfe0f2"/><rect x="${w * 0.24}" y="${h * 0.36}" width="${w * 0.08}" height="${h * 0.1}" fill="#bfe0f2"/><rect x="${w * 0.36}" y="${h * 0.36}" width="${w * 0.08}" height="${h * 0.1}" fill="#bfe0f2"/><circle cx="${w * 0.16}" cy="${h * 0.68}" r="${h * 0.05}" fill="#222"/><circle cx="${w * 0.30}" cy="${h * 0.68}" r="${h * 0.05}" fill="#222"/><circle cx="${w * 0.44}" cy="${h * 0.68}" r="${h * 0.05}" fill="#222"/><line x1="0" y1="${h * 0.74}" x2="${w}" y2="${h * 0.74}" stroke="#5b3a1a" stroke-width="4"/>`,
    parliament: `<rect width="${w}" height="${h}" fill="#bfe0f2"/><rect x="0" y="${h * 0.68}" width="${w}" height="${h * 0.32}" fill="#7fb069"/><path d="M ${w * 0.5} ${h * 0.14} A ${w * 0.2} ${h * 0.3} 0 0 1 ${w * 0.7} ${h * 0.44} L ${w * 0.7} ${h * 0.44} L ${w * 0.3} ${h * 0.44} Z" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.28}" y="${h * 0.44}" width="${w * 0.44}" height="${h * 0.26}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.34}" y="${h * 0.5}" width="${w * 0.05}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.475}" y="${h * 0.5}" width="${w * 0.05}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.61}" y="${h * 0.5}" width="${w * 0.05}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.48}" y="${h * 0.06}" width="${w * 0.04}" height="${h * 0.1}" fill="${sun}" stroke="${navy}" stroke-width="1.5"/><rect x="${w * 0.06}" y="${h * 0.5}" width="${w * 0.12}" height="${h * 0.2}" fill="#d9c48a" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.82}" y="${h * 0.5}" width="${w * 0.12}" height="${h * 0.2}" fill="#d9c48a" stroke="${navy}" stroke-width="2"/>`,
    capitol: `<rect width="${w}" height="${h}" fill="#bfe0f2"/><rect x="0" y="${h * 0.68}" width="${w}" height="${h * 0.32}" fill="#7fb069"/><rect x="${w * 0.2}" y="${h * 0.42}" width="${w * 0.6}" height="${h * 0.28}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.42} ${h * 0.42} A ${w * 0.08} ${h * 0.16} 0 0 1 ${w * 0.58} ${h * 0.42} Z" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.49}" y="${h * 0.2}" width="${w * 0.02}" height="${h * 0.1}" fill="${navy}"/><circle cx="${w * 0.5}" cy="${h * 0.18}" r="${h * 0.04}" fill="${sun}"/><rect x="${w * 0.26}" y="${h * 0.48}" width="${w * 0.04}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.36}" y="${h * 0.48}" width="${w * 0.04}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.60}" y="${h * 0.48}" width="${w * 0.04}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.70}" y="${h * 0.48}" width="${w * 0.04}" height="${h * 0.2}" fill="${navy}"/><rect x="${w * 0.78}" y="${h * 0.3}" width="${w * 0.16}" height="${h * 0.24}" fill="#fff" stroke="${navy}" stroke-width="2"/><line x1="${w * 0.80}" y1="${h * 0.38}" x2="${w * 0.92}" y2="${h * 0.38}" stroke="${red}" stroke-width="2"/><line x1="${w * 0.80}" y1="${h * 0.45}" x2="${w * 0.92}" y2="${h * 0.45}" stroke="${navy}" stroke-width="2"/>`,
    chart: `<rect width="${w}" height="${h}" fill="#f4ead0"/><rect x="${w * 0.06}" y="${h * 0.52}" width="${w * 0.13}" height="${h * 0.4}" fill="#2f6db3"/><rect x="${w * 0.23}" y="${h * 0.38}" width="${w * 0.13}" height="${h * 0.54}" fill="#2f6db3"/><rect x="${w * 0.40}" y="${h * 0.26}" width="${w * 0.13}" height="${h * 0.66}" fill="${red}"/><rect x="${w * 0.57}" y="${h * 0.14}" width="${w * 0.13}" height="${h * 0.78}" fill="#2f6db3"/><rect x="${w * 0.74}" y="${h * 0.04}" width="${w * 0.13}" height="${h * 0.88}" fill="${sun}" stroke="${navy}" stroke-width="1.5"/><polyline points="${w * 0.06},${h * 0.46} ${w * 0.28},${h * 0.34} ${w * 0.46},${h * 0.38} ${w * 0.64},${h * 0.16} ${w * 0.88},${h * 0.08}" fill="none" stroke="${navy}" stroke-width="3"/><text x="${w * 0.805}" y="${h * 0.30}" font-size="${h * 0.22}" text-anchor="middle" fill="${navy}" font-family="Arial" font-weight="bold">$</text><text x="${w * 0.12}" y="${h * 0.20}" font-size="${h * 0.20}" text-anchor="start" fill="${navy}" font-family="Arial" font-weight="bold">1.5TN</text>`,
    court: `<rect width="${w}" height="${h}" fill="#dcebf7"/><rect x="${w * 0.14}" y="${h * 0.4}" width="${w * 0.72}" height="${h * 0.3}" fill="#f4ead0" stroke="${navy}" stroke-width="2"/><path d="M ${w * 0.1} ${h * 0.42} L ${w * 0.5} ${h * 0.14} L ${w * 0.9} ${h * 0.42} Z" fill="${red}" stroke="${navy}" stroke-width="2"/><rect x="${w * 0.2}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.22}" fill="${navy}"/><rect x="${w * 0.36}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.22}" fill="${navy}"/><rect x="${w * 0.58}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.22}" fill="${navy}"/><rect x="${w * 0.74}" y="${h * 0.48}" width="${w * 0.06}" height="${h * 0.22}" fill="${navy}"/><rect x="${w * 0.1}" y="${h * 0.72}" width="${w * 0.8}" height="${h * 0.08}" fill="#d9c48a"/><rect x="${w * 0.44}" y="${h * 0.55}" width="${w * 0.12}" height="${h * 0.12}" fill="#fff" stroke="${navy}" stroke-width="1.5"/>`,
    dove: `<rect width="${w}" height="${h}" fill="#bfe0f2"/><circle cx="${w * 0.8}" cy="${h * 0.2}" r="${h * 0.14}" fill="${sun}"/><path d="M ${w * 0.08} ${h * 0.62} Q ${w * 0.3} ${h * 0.5} ${w * 0.55} ${h * 0.6} L ${w * 0.75} ${h * 0.45} L ${w * 0.6} ${h * 0.68} L ${w * 0.85} ${h * 0.62} L ${w * 0.62} ${h * 0.78} Q ${w * 0.3} ${h * 0.85} ${w * 0.08} ${h * 0.62} Z" fill="#fff" stroke="${navy}" stroke-width="2"/><circle cx="${w * 0.78}" cy="${h * 0.5}" r="${h * 0.05}" fill="${navy}"/><path d="M ${w * 0.82} ${h * 0.52} L ${w * 0.9} ${h * 0.55} L ${w * 0.82} ${h * 0.58} Z" fill="${sun}"/><path d="M ${w * 0.3} ${h * 0.72} L ${w * 0.42} ${h * 0.6} M ${w * 0.38} ${h * 0.74} L ${w * 0.5} ${h * 0.62}" stroke="#7fb069" stroke-width="3"/><rect x="0" y="${h * 0.86}" width="${w}" height="${h * 0.14}" fill="#7fb069"/>`,
    yen: `<rect width="${w}" height="${h}" fill="#f4ead0"/><circle cx="${w * 0.28}" cy="${h * 0.46}" r="${h * 0.36}" fill="${sun}" stroke="${navy}" stroke-width="3"/><text x="${w * 0.28}" y="${h * 0.62}" font-size="${h * 0.46}" text-anchor="middle" fill="${navy}" font-family="Arial" font-weight="bold">¥</text><circle cx="${w * 0.66}" cy="${h * 0.30}" r="${h * 0.22}" fill="#2f6db3" stroke="${navy}" stroke-width="2"/><text x="${w * 0.66}" y="${h * 0.39}" font-size="${h * 0.26}" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="bold">$</text><text x="${w * 0.66}" y="${h * 0.82}" font-size="${h * 0.30}" text-anchor="middle" fill="${red}" font-family="Arial" font-weight="bold">160</text><polyline points="${w * 0.52},${h * 0.62} ${w * 0.64},${h * 0.56} ${w * 0.76},${h * 0.60} ${w * 0.90},${h * 0.48}" fill="none" stroke="${red}" stroke-width="3"/>`,
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${scenes[art] || scenes.chart}</svg>`;
}

// ---- simplified world map, 332 x 200 viewBox, numbered pins
function worldMap(pins) {
  const land = "#f2e3b6", sea = "#cfe3ee";
  const continents = `
    <path d="M6,58 L26,30 L58,20 L96,28 L102,48 L80,58 L64,76 L48,98 L34,90 L18,72 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>
    <path d="M60,108 L78,102 L94,116 L90,146 L78,160 L66,136 L58,120 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>
    <path d="M148,76 L182,70 L212,84 L208,118 L192,142 L170,130 L152,102 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>
    <path d="M160,28 L196,20 L212,36 L198,52 L170,50 L158,40 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>
    <path d="M214,24 L300,18 L320,44 L302,82 L272,96 L242,88 L220,60 L212,40 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>
    <path d="M272,132 L300,128 L306,142 L282,150 L268,142 Z" fill="${land}" stroke="#c9a94f" stroke-width="1"/>`;
  const pinSvg = pins.map((p) => {
    // Brussels' right-side label runs under Kyiv's pin circle; put it on
    // the pin's left (empty Atlantic) instead. Kyiv's label sits above
    // its pin for the same collision (see below).
    const left = p.x > 200 || p.n === 4;
    const lx = left ? p.x - 9 : p.x + 9, ly = p.y + 3;
    const anchor = left ? "end" : "start";
    // Kyiv's label would collide with Brussels' (same row, ~2px apart):
    // put Kyiv's label above its pin instead.
    const ly2 = p.n === 1 ? p.y - 10 : ly;
    return `<g><circle cx="${p.x}" cy="${p.y}" r="7" fill="#b3271e" stroke="#fff" stroke-width="1.5"/><text x="${p.x}" y="${p.y + 3}" font-size="8" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="bold">${p.n}</text><text x="${lx}" y="${ly2}" font-size="8.5" text-anchor="${anchor}" fill="#1d2f57" font-family="Arial" font-weight="bold">${esc(p.label)}</text></g>`;
  }).join("");
  // viewBox crops the empty ocean bands (y 0-10, 170-200) so the map draws
  // ~25% larger in its box instead of letterboxing small with wide margins.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 10 332 160" width="100%" height="100%"><rect width="332" height="200" fill="${sea}"/>${continents}${pinSvg}</svg>`;
}

export function renderPage(doc) {
  const { meta, cards, also, pins, datecheck, footer } = doc;
  const big = cards.filter((c) => c.size === "big");
  const small = cards.filter((c) => c.size === "small");
  const tagClass = (t) => (t === "OFFICIAL" ? "tag-off" : t === "SCHEDULED" ? "tag-sch" : "tag-rep");
  const heroHtml = big.map((c) => `
    <article class="hero">
      <div class="hero-art">${scene(c.art, 320, 112)}<span class="badge">${esc(c.badge)}</span><span class="num">${c.n}</span></div>
      <div class="kick"><span>${esc(c.city)} · ${esc(c.region)}</span><span class="${tagClass(c.tag)}">${esc(c.tag)}</span></div>
      <h2>${esc(c.headline)}</h2>
      <p class="deck">${esc(c.deck)}</p>
      <p class="why"><b>WHY IT MATTERS</b> ${esc(c.why)}</p>
      <p class="src">3 Dec · ${esc(c.source)}</p>
    </article>`).join("");
  const smallHtml = small.map((c) => `
    <article class="card">
      <div class="card-art">${scene(c.art, 190, 56)}<span class="num">${c.n}</span></div>
      <div class="kick"><span>${esc(c.city)}</span><span class="${tagClass(c.tag)}">${esc(c.tag)}</span></div>
      <h3>${esc(c.headline)}</h3>
      <p class="deck">${esc(c.deck)}</p>
      <p class="why"><b>WHY</b> ${esc(c.why)}</p>
      <p class="src">3 Dec · ${esc(c.source)}</p>
    </article>`).join("");
  const chipsHtml = meta.chips.map(([name, n]) => `<span class="chip"><b>${esc(name)}</b> ${n}</span>`).join("");
  const tlHtml = meta.timeline.map(([seg, t, what]) => `<span><b>${esc(seg)}</b>${t ? ` <b>${esc(t)}</b>` : ""} — ${esc(what)}</span>`).join("<i>·</i>");
  const figsHtml = meta.numbers.map(([num, label]) => `<div class="fig"><b>${esc(num)}</b><span>${esc(label)}</span></div>`).join("");
  const listHtml = also.map((it) => `<li><b>${it.n}</b> ${esc(it.text)} <em>(${esc(it.source)})</em></li>`).join("");
  const regionDot = (r) => ({ "E. EUROPE": "#1d2f57", "W. EUROPE": "#2f6db3", "MIDDLE EAST": "#b3271e", "E. ASIA": "#2f8f7a", "S. ASIA": "#e8b64c", "SE ASIA": "#7fb069", "OCEANIA": "#5b3a8a", "N. AMERICA": "#7a4a21", "C. AMERICA": "#c96a1e", "S. AMERICA": "#4a7c59", "AFRICA": "#d9a441", "GLOBAL": "#5b6068" }[r] || "#666");
  const listHtml2 = also.map((it) => `<li><span class="dot" style="background:${regionDot(it.region)}"></span><b>${it.n}</b> ${esc(it.text)} <em>(${esc(it.source)})</em></li>`).join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{width:1024px;height:1024px;background:#f7f1de;color:#1d2f57;font-family:Arial,Helvetica,sans-serif}
  .page{width:1024px;height:1024px;padding:6px 12px 4px}
  .topbar{background:#1d2f57;color:#f6c453;font-size:11px;letter-spacing:2px;text-align:center;padding:2px 0;font-weight:bold}
  h1{font-family:Georgia,'Liberation Serif',serif;font-size:40px;line-height:1.0;text-align:center;color:#141c33;margin-top:1px}
  .subhead{color:#b3271e;font-family:Georgia,serif;font-style:italic;font-size:14px;text-align:center;margin:1px 0 2px}
  .utc{background:#141c33;color:#f7f1de;font-size:11px;text-align:center;padding:2px 6px;white-space:nowrap;overflow:hidden}
  .utc b{color:#f6c453}.utc i{color:#f6c453;font-style:normal;margin:0 6px}
  .heroes{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:4px}
  .hero{border:2px solid #1d2f57;background:#fffdf4;display:flex;flex-direction:column}
  .hero-art{position:relative;height:104px;overflow:hidden;border-bottom:2px solid #1d2f57}
  .hero-art svg{display:block}
  .badge{position:absolute;right:6px;top:6px;background:#b3271e;color:#fff;font-size:12px;font-weight:bold;padding:2px 6px}
  .num{position:absolute;left:6px;top:6px;background:#1d2f57;color:#fff;font-size:12px;font-weight:bold;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%}
  .kick{display:flex;justify-content:space-between;font-size:10px;font-weight:bold;letter-spacing:.4px;padding:4px 6px 0;color:#5b6068}
  .tag-off{background:#1d7a3d;color:#fff;padding:1px 5px;font-size:9px}
  .tag-sch{background:#5b3a8a;color:#fff;padding:1px 5px;font-size:9px}
  .tag-rep{background:#e8b64c;color:#1d2f57;padding:1px 5px;font-size:9px}
  .hero h2{font-family:Georgia,serif;font-size:28px;line-height:1.04;padding:2px 8px 0}
  .hero .deck{font-size:12px;line-height:1.25;padding:2px 8px 0}
  .hero .why{font-size:11px;line-height:1.2;padding:2px 8px 0;color:#333}
  .hero .src{font-size:10px;color:#5b6068;padding:3px 8px 5px;margin-top:auto}
  .figs{display:grid;grid-template-columns:repeat(5,1fr);background:#1d2f57;color:#f7f1de;margin-top:4px}
  .fig{text-align:center;padding:2px 4px;border-right:1px solid #3a4a73}
  .fig:last-child{border-right:none}
  .fig b{display:block;color:#f6c453;font-family:Georgia,serif;font-size:18px;line-height:1}
  .fig span{font-size:9px;letter-spacing:.5px}
  .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:4px}
  .card{border:1.5px solid #1d2f57;background:#fffdf4;display:flex;flex-direction:column}
  .card-art{position:relative;height:42px;overflow:hidden;border-bottom:1.5px solid #1d2f57}
  .card-art .num{width:17px;height:17px;line-height:17px;font-size:10px;left:4px;top:4px}
  .card .kick{font-size:9px;padding:3px 5px 0}
  .card h3{font-family:Georgia,serif;font-size:19px;line-height:1.04;padding:1px 6px 0}
  .card .deck{font-size:11px;line-height:1.2;padding:2px 6px 0}
  .card .why{font-size:10px;line-height:1.15;padding:2px 6px 0;color:#333}
  .card .src{font-size:9px;color:#5b6068;padding:2px 6px 4px;margin-top:auto}
  .chips{display:grid;grid-template-columns:repeat(6,1fr);gap:4px 10px;font-size:11px;margin-top:4px;border-top:2px solid #1d2f57;border-bottom:2px solid #1d2f57;padding:4px 8px}
  .chip{white-space:nowrap}
  .chip b{color:#b3271e}
  .bottom{display:flex;gap:8px;margin-top:3px}
  .mapbox{width:364px;flex:none;border:1.5px solid #1d2f57;background:#fffdf4}
  .mapbox h4,.listbox h4{font-size:12px;letter-spacing:1px;background:#1d2f57;color:#f6c453;padding:3px 6px}
  .mapbox h4 span{float:right;color:#f7f1de;font-weight:normal;letter-spacing:0}
  .map{height:132px}
  .mapleg{font-size:9px;line-height:1.3;padding:2px 6px;color:#333}
  .listbox{flex:1;border:1.5px solid #1d2f57;background:#fffdf4}
  .listbox h4 span{float:right;color:#f7f1de;font-weight:normal;letter-spacing:0}
  .listbox ul{list-style:none;columns:3;column-gap:8px;padding:4px 6px}
  .listbox li{font-size:12px;line-height:1.55;padding:0 0;break-inside:avoid}
  .listbox li b{color:#b3271e}
  .listbox li em{color:#5b6068;font-style:normal;font-size:10.5px}
  .dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:3px}
  .datecheck{border:2px solid #b3271e;margin-top:3px;padding:2px 8px;font-size:10.5px;line-height:1.25;background:#fdf3f2}
  .datecheck b{color:#b3271e}
  .foot{display:flex;justify-content:space-between;font-size:9px;color:#5b6068;margin-top:1px}
  </style></head><body><div class="page">
  <div class="topbar">THE WORLD ON ONE PAGE &nbsp;·&nbsp; ${esc(meta.ribbon)}</div>
  <h1>${esc(meta.title)}</h1>
  <div class="subhead">${esc(meta.subhead)}</div>
  <div class="utc">${tlHtml}</div>
  <div class="heroes">${heroHtml}</div>
  <div class="figs">${figsHtml}</div>
  <div class="grid">${smallHtml}</div>
  <div class="chips">${chipsHtml}</div>
  <div class="bottom">
    <div class="mapbox"><h4>WHERE IT HAPPENED <span>pins = story numbers</span></h4><div class="map">${worldMap(pins)}</div>
    <div class="mapleg">${esc(doc.map_caption)}</div></div>
    <div class="listbox"><h4>ALSO ON 3 DECEMBER <span>${also.length} more dated stories</span></h4><ul>${listHtml2}</ul></div>
  </div>
  <div class="datecheck">${esc(datecheck.discipline)}<br>${esc(datecheck.left_out)}</div>
  <div class="foot"><span>SOURCES: ${esc(footer.sources)}</span><span>${esc(footer.legend)}</span></div>
  </div></body></html>`;
}
