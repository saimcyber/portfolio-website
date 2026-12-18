// Diagrams for the "Calls On, Data Off" blog post.
// Rendered to static SVG files by scripts/blog/render-diagrams.mjs, using the
// site's light "Cable" palette. Edit here, then run: npm run blog:diagrams

const T = {
  ink: "#18211b",
  quiet: "#545e57",
  edge: "#7c877e",
  grid: "#c9d0c2",
  tint: "#e3e9de",
  accent: "#2c6a3d",
  good: "#0f7a6c",
  warn: "#a8550f",
  crit: "#b42335",
};
const FONT = "Instrument Sans, Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

const phone = (x, y, c) => (
  <g fill="none" stroke={c} strokeWidth="2">
    <rect x={x - 13} y={y - 24} width="26" height="48" rx="5" />
    <rect x={x - 9} y={y - 18} width="18" height="30" rx="1.5" fill={c} fillOpacity="0.15" strokeWidth="1" />
    <circle cx={x} cy={y + 18} r="2" fill={c} />
  </g>
);
const sim = (x, y, c) => (
  <g stroke={c} strokeWidth="1.5">
    <path d={`M${x - 9} ${y - 12}H${x + 4}L${x + 9} ${y - 7}V${y + 12}H${x - 9}Z`} fill={c} fillOpacity="0.2" />
    <rect x={x - 5} y={y - 4} width="10" height="9" rx="1.5" fill="none" />
  </g>
);
const tower = (x, y, c) => (
  <g fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
    <path d={`M${x} ${y - 26}L${x - 16} ${y + 30}M${x} ${y - 26}L${x + 16} ${y + 30}M${x - 11} ${y + 12}L${x + 11} ${y + 12}M${x - 6} ${y - 6}L${x + 6} ${y - 6}M${x - 11} ${y + 12}L${x + 6} ${y - 6}M${x + 11} ${y + 12}L${x - 6} ${y - 6}`} />
    <circle cx={x} cy={y - 30} r="3.5" fill={c} />
    <path d={`M${x - 11} ${y - 40}A15 15 0 0 1 ${x + 11} ${y - 40}M${x - 19} ${y - 47}A26 26 0 0 1 ${x + 19} ${y - 47}`} strokeWidth="1.75" />
  </g>
);
const server = (x, y, c) => (
  <g stroke={c} strokeWidth="1.75">
    <rect x={x - 22} y={y - 22} width="44" height="12" rx="3" fill={c} fillOpacity="0.12" />
    <rect x={x - 22} y={y - 6} width="44" height="12" rx="3" fill={c} fillOpacity="0.12" />
    <rect x={x - 22} y={y + 10} width="44" height="12" rx="3" fill={c} fillOpacity="0.12" />
    <circle cx={x + 14} cy={y - 16} r="1.8" fill={c} />
    <circle cx={x + 14} cy={y} r="1.8" fill={c} />
    <circle cx={x + 14} cy={y + 16} r="1.8" fill={c} />
  </g>
);
const globe = (x, y, c) => (
  <g fill="none" stroke={c} strokeWidth="1.75">
    <circle cx={x} cy={y} r="24" fill={c} fillOpacity="0.1" />
    <ellipse cx={x} cy={y} rx="10" ry="24" />
    <path d={`M${x - 24} ${y}H${x + 24}M${x - 20} ${y - 12}H${x + 20}M${x - 20} ${y + 12}H${x + 20}`} />
  </g>
);
const cut = (x, y) => <circle cx={x} cy={y} r="13" fill={T.crit} fillOpacity="0.15" stroke={T.crit} strokeWidth="2" />;
const arrowDef = (id, c) => (
  <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M0 0L10 5L0 10z" fill={c} />
  </marker>
);
const Svg = ({ w, h, label, children }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={label} fontSize="13" fontFamily={FONT}>
    <title>{label}</title>
    {children}
  </svg>
);

export const BlackoutMap = () => {
  const X = (lo) => 24 + (lo - 73.25) * 1017;
  const Y = (la) => 130 + (34.12 - la) * 1224;
  const p = {
    murree: { x: X(73.394), y: Y(33.907) },
    ks: { x: X(73.525), y: Y(33.8075) },
    kohala: { x: X(73.495), y: Y(34.096) },
    dhirkot: { x: X(73.58), y: Y(34.035) },
    bagh: { x: X(73.776), y: Y(33.981) },
    rwk: { x: X(73.76), y: Y(33.858) },
    pal: { x: X(73.687), y: Y(33.715) },
  };
  const km = 11.03;
  const dot = (q, c) => (
    <g>
      <circle cx={q.x} cy={q.y} r="11" fill={c} fillOpacity="0.18" />
      <circle cx={q.x} cy={q.y} r="6" fill={c} stroke={c} strokeWidth="1.5" />
    </g>
  );
  const tw = (q, c) => (
    <g fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
      <path d={`M${q.x} ${q.y - 16}L${q.x - 9} ${q.y + 12}M${q.x} ${q.y - 16}L${q.x + 9} ${q.y + 12}M${q.x - 6} ${q.y + 3}L${q.x + 6} ${q.y + 3}`} />
      <circle cx={q.x} cy={q.y - 18} r="3" fill={c} />
      <path d={`M${q.x - 8} ${q.y - 26}A11 11 0 0 1 ${q.x + 8} ${q.y - 26}M${q.x - 14} ${q.y - 31}A19 19 0 0 1 ${q.x + 14} ${q.y - 31}`} strokeWidth="1.5" />
    </g>
  );
  const pill = (x, y, text) => (
    <g>
      <rect x={x - 25} y={y - 11} width="50" height="22" rx="11" fill={T.tint} />
      <rect x={x - 25} y={y - 11} width="50" height="22" rx="11" fill={T.accent} fillOpacity="0.14" stroke={T.accent} strokeWidth="1.25" />
      <text x={x} y={y + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={T.accent}>{text}</text>
    </g>
  );
  const river = "M268 112C270 140 272 150 273 159C280 220 290 260 298 301C310 380 318 420 329 460C345 520 362 570 380 607C395 660 405 710 412 760";
  const label = (x, y, name, sub, anchor = "start") => (
    <g>
      <text x={x} y={y} textAnchor={anchor} fontWeight="600" fill={T.ink}>{name}</text>
      <text x={x} y={y + 16} textAnchor={anchor} fontSize="11.5" fill={T.quiet}>{sub}</text>
    </g>
  );
  return (
    <Svg w={760} h={800} label="Murree cell sites sit 18 to 36 km from the AJK towns that lost mobile data">
      <defs>
        <clipPath id="map-clip"><rect x="24" y="112" width="712" height="648" rx="12" /></clipPath>
        {arrowDef("map-arrow", T.quiet)}
      </defs>
      <text x="24" y="32" fontSize="15" fontWeight="600" fill={T.ink}>Murree cell sites sit 18 to 36 km from the AJK towns that lost mobile data</text>
      <text x="24" y="52" fontSize="11.5" fill={T.quiet}>Approximate positions. Status per AJK orders and reports, August to October 2026.</text>
      <circle cx="30" cy="84" r="6" fill={T.crit} />
      <text x="42" y="88" fontSize="11.5" fill={T.ink}>All internet suspended</text>
      <circle cx="206" cy="84" r="6" fill={T.warn} />
      <text x="218" y="88" fontSize="11.5" fill={T.ink}>Mobile data off</text>
      <path d="M344 92L350 76L356 92M346 86H354" fill="none" stroke={T.accent} strokeWidth="1.75" />
      <text x="364" y="88" fontSize="11.5" fill={T.ink}>Punjab cells, outside the order</text>
      <circle cx="576" cy="84" r="7" fill="none" stroke={T.accent} strokeWidth="1.25" strokeDasharray="3 3" />
      <text x="590" y="88" fontSize="11.5" fill={T.ink}>Rings: km from Murree</text>
      <g clipPath="url(#map-clip)">
        <text x="96" y="230" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="1.5" fill={T.quiet}>PUNJAB</text>
        <path d={`${river}L736 760L736 112Z`} fill={T.tint} />
        <text x="600" y="196" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="1.5" fill={T.quiet}>AZAD JAMMU AND KASHMIR</text>
        <g fill="none" stroke={T.accent} strokeWidth="1" strokeOpacity="0.45" strokeDasharray="3 4">
          {[10, 20, 30, 40].map((r) => <circle key={r} cx={p.murree.x} cy={p.murree.y} r={r * km} />)}
        </g>
        <path d={river} fill="none" stroke="#3d7bb8" strokeWidth="4" strokeOpacity="0.55" strokeLinecap="round" />
      </g>
      <rect x="24" y="112" width="712" height="648" rx="12" fill="none" stroke={T.grid} strokeWidth="1.25" />
      <text x="176" y="274" fontSize="10.5" fill={T.accent}>10 km</text>
      <text x="380" y="312" fontSize="10.5" fill={T.accent}>20 km</text>
      <text x="484" y="274" fontSize="10.5" fill={T.accent}>30 km</text>
      <text x="588" y="236" fontSize="10.5" fill={T.accent}>40 km</text>
      <text x="420" y="700" fontSize="11.5" fontStyle="italic" fill="#3d7bb8">Jhelum river</text>
      <g fill="none" stroke={T.accent} strokeWidth="1.5" strokeDasharray="6 4">
        <path d={`M${p.murree.x} ${p.murree.y}L331 417M382 425L${p.rwk.x} ${p.rwk.y}`} />
        <path d={`M${p.murree.x} ${p.murree.y}L338 351M390 339L${p.bagh.x} ${p.bagh.y}`} />
        <path d={`M${p.ks.x} ${p.ks.y}L368 556M404 582L${p.pal.x} ${p.pal.y}`} />
      </g>
      {pill(364, 345, "36 km")}
      {pill(356, 421, "34 km")}
      {pill(386, 569, "18 km")}
      {tw(p.murree, T.accent)}
      {label(p.murree.x - 18, p.murree.y + 4, "Murree", "ridge-top cells", "end")}
      {tw(p.ks, T.accent)}
      {label(p.ks.x - 18, p.ks.y + 4, "Kotli Sattian", "Murree district", "end")}
      <circle cx={p.kohala.x} cy={p.kohala.y} r="5" fill={T.ink} />
      {label(p.kohala.x - 14, p.kohala.y + 4, "Kohala bridge", "data drops past here", "end")}
      {dot(p.dhirkot, T.warn)}
      {label(p.dhirkot.x + 16, p.dhirkot.y + 4, "Dhirkot", "DSL for banks and schools")}
      {dot(p.bagh, T.warn)}
      {label(p.bagh.x + 16, p.bagh.y + 4, "Bagh", "mobile data off")}
      {dot(p.rwk, T.crit)}
      {label(p.rwk.x + 16, p.rwk.y + 4, "Rawalakot", "all internet suspended")}
      {dot(p.pal, T.crit)}
      {label(p.pal.x + 16, p.pal.y + 4, "Pallandri (Sudhnoti)", "all internet suspended")}
      <g fill="none" stroke={T.quiet} strokeWidth="1.25">
        <path d="M516 160V128" markerEnd="url(#map-arrow)" />
        <path d="M560 712V744" markerEnd="url(#map-arrow)" />
        <path d="M96 640H44" markerEnd="url(#map-arrow)" />
      </g>
      <text x="528" y="144" fontSize="11.5" fill={T.quiet}>Muzaffarabad: data back 19 Oct</text>
      <text x="572" y="736" fontSize="11.5" fill={T.quiet}>Kotli: mobile data off</text>
      <text x="104" y="644" fontSize="11.5" fill={T.quiet}>Islamabad</text>
      <text x="24" y="786" fontSize="11.5" fill={T.quiet}>Distances are straight lines between town coordinates. River line approximate. Not a coverage survey.</text>
    </Svg>
  );
};

export const MobileCore = () => {
  const lbl = (x, y, name, sub) => (
    <g>
      <text x={x} y={y} textAnchor="middle" fontWeight="600" fill={T.ink}>{name}</text>
      {sub && <text x={x} y={y + 16} textAnchor="middle" fontSize="11.5" fill={T.quiet}>{sub}</text>}
    </g>
  );
  const badge = (x, y, n) => (
    <g>
      {cut(x, y)}
      <text x={x} y={y + 5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={T.crit}>{n}</text>
    </g>
  );
  return (
    <Svg w={760} h={480} label="Calls and data take separate roads, so data can be cut alone">
      <defs>{arrowDef("core-arrow", T.edge)}</defs>
      <text x="24" y="32" fontSize="15" fontWeight="600" fill={T.ink}>Calls and data take separate roads, so data can be cut alone</text>
      <rect x="250" y="62" width="486" height="150" rx="12" fill={T.good} fillOpacity="0.07" stroke={T.good} strokeWidth="1.25" />
      <text x="266" y="84" fontSize="11.5" fontWeight="600" fill={T.good}>VOICE AND SMS: STAYS ON</text>
      <rect x="250" y="232" width="486" height="176" rx="12" fill={T.accent} fillOpacity="0.07" stroke={T.accent} strokeWidth="1.25" />
      <text x="266" y="254" fontSize="11.5" fontWeight="600" fill={T.accent}>MOBILE DATA: THE PART THAT GETS CUT</text>
      <g fill="none" stroke={T.edge} strokeWidth="1.5">
        <path d="M82 236H138" markerEnd="url(#core-arrow)" />
        <path d="M200 214C240 160 300 136 350 136" markerEnd="url(#core-arrow)" />
        <path d="M410 136H610" markerEnd="url(#core-arrow)" />
        <path d="M200 258C240 300 270 330 300 330" markerEnd="url(#core-arrow)" />
        <path d="M354 330H470" markerEnd="url(#core-arrow)" />
        <path d="M524 330H632" markerEnd="url(#core-arrow)" />
      </g>
      {phone(60, 236, T.edge)}
      {lbl(60, 284, "Phone", "in AJK")}
      {tower(170, 236, T.edge)}
      {lbl(170, 292, "Cell site", "2G, 3G, 4G radio")}
      {badge(196, 192, "1")}
      {server(380, 136, T.good)}
      {lbl(380, 180, "MSC", "switches calls and SMS")}
      {phone(640, 136, T.good)}
      {lbl(640, 180, "Other phones", "any network")}
      {server(327, 330, T.accent)}
      {lbl(327, 374, "MME / SGSN", "opens data sessions")}
      {server(497, 330, T.accent)}
      {lbl(497, 374, "SGW + PGW", "hands out the IP address")}
      {globe(664, 330, T.accent)}
      {lbl(664, 374, "Internet")}
      {badge(412, 330, "2")}
      {badge(578, 330, "3")}
      <line x1="24" y1="428" x2="736" y2="428" stroke={T.grid} />
      {badge(38, 456, "1")}
      <text x="58" y="461" fontSize="11.5" fill={T.ink}>Cells off, phones fall to 2G</text>
      {badge(270, 456, "2")}
      <text x="290" y="461" fontSize="11.5" fill={T.ink}>Core refuses data in listed areas</text>
      {badge(512, 456, "3")}
      <text x="532" y="461" fontSize="11.5" fill={T.ink}>Operator's own gateway blocks</text>
    </Svg>
  );
};

export const RoamingPath = () => (
  <Svg w={760} h={470} label="Home-routed roaming tunnels around the local internet gateway">
    <defs>
      {arrowDef("roam-arrow", T.edge)}
      {arrowDef("roam-arrow-acc", T.accent)}
    </defs>
    <text x="24" y="32" fontSize="15" fontWeight="600" fill={T.ink}>Home-routed roaming tunnels around the local internet gateway</text>
    <rect x="24" y="58" width="420" height="300" rx="12" fill={T.tint} stroke={T.grid} strokeWidth="1.25" />
    <text x="40" y="80" fontSize="11.5" fontWeight="600" fill={T.quiet}>PAKISTANI OPERATOR (VISITED NETWORK)</text>
    <rect x="520" y="58" width="216" height="190" rx="12" fill={T.accent} fillOpacity="0.07" stroke={T.accent} strokeWidth="1.25" />
    <text x="536" y="80" fontSize="11.5" fontWeight="600" fill={T.accent}>UK OPERATOR (HOME)</text>
    <path d="M352 150H604" fill="none" stroke={T.accent} strokeWidth="18" strokeOpacity="0.18" strokeLinecap="round" />
    <path d="M352 150H600" fill="none" stroke={T.accent} strokeWidth="2" markerEnd="url(#roam-arrow-acc)" />
    <text x="482" y="126" textAnchor="middle" fontSize="12" fontWeight="600" fill={T.accent}>GTP tunnel (S8)</text>
    <text x="482" y="184" textAnchor="middle" fontSize="11.5" fill={T.quiet}>across the IPX network</text>
    <g fill="none" strokeWidth="1.75">
      <path d="M90 150H140" stroke={T.accent} markerEnd="url(#roam-arrow-acc)" />
      <path d="M206 150H286" stroke={T.accent} markerEnd="url(#roam-arrow-acc)" />
      <path d="M310 196V246" stroke={T.edge} markerEnd="url(#roam-arrow)" />
      <path d="M628 196V292" stroke={T.accent} markerEnd="url(#roam-arrow-acc)" />
      <path d="M336 270C440 270 520 318 598 318" stroke={T.crit} strokeDasharray="6 5" />
    </g>
    {phone(64, 150, T.accent)}
    {sim(86, 128, T.accent)}
    <text x="78" y="198" textAnchor="middle" fontWeight="600" fill={T.ink}>UK SIM phone</text>
    <text x="78" y="214" textAnchor="middle" fontSize="11.5" fill={T.quiet}>in Rawalakot</text>
    {tower(176, 150, T.edge)}
    <text x="182" y="206" textAnchor="middle" fontWeight="600" fill={T.ink}>Local cell</text>
    <text x="182" y="222" textAnchor="middle" fontWeight="600" fill={T.ink}>and MME</text>
    <text x="182" y="240" textAnchor="middle" fontSize="11.5" fill={T.quiet}>levers 1 and 2</text>
    <text x="182" y="256" textAnchor="middle" fontSize="11.5" fill={T.quiet}>still apply</text>
    {server(310, 150, T.edge)}
    <text x="310" y="112" textAnchor="middle" fontWeight="600" fill={T.ink}>Local SGW</text>
    <text x="320" y="226" fontSize="11.5" fill={T.quiet}>Pakistani SIMs</text>
    {server(310, 270, T.edge)}
    <text x="310" y="314" textAnchor="middle" fontWeight="600" fill={T.ink}>Local PGW</text>
    <text x="310" y="330" textAnchor="middle" fontSize="11.5" fill={T.quiet}>lever 3 sits here</text>
    <circle cx="468" cy="292" r="14" fill={T.crit} fillOpacity="0.15" stroke={T.crit} strokeWidth="2" />
    <path d="M461 285L475 299M475 285L461 299" stroke={T.crit} strokeWidth="2.5" strokeLinecap="round" />
    <text x="468" y="326" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={T.crit}>blocked</text>
    {server(628, 150, T.accent)}
    <text x="628" y="112" textAnchor="middle" fontWeight="600" fill={T.ink}>UK operator PGW</text>
    <text x="640" y="226" fontSize="11.5" fill={T.quiet}>assigns a UK IP</text>
    {globe(628, 318, T.good)}
    <text x="628" y="362" textAnchor="middle" fontWeight="600" fill={T.ink}>Public internet</text>
    <text x="628" y="378" textAnchor="middle" fontSize="11.5" fill={T.quiet}>apps see a UK user</text>
    <line x1="24" y1="404" x2="736" y2="404" stroke={T.grid} />
    <text x="24" y="430" fontSize="12" fill={T.ink}>Shutdown only at the local PGW: the UK SIM's tunnel never meets it.</text>
    <text x="24" y="452" fontSize="12" fill={T.quiet}>Cells off or bearers refused at the MME: the UK SIM is offline like everyone else.</text>
  </Svg>
);

export const TerrainProfile = () => (
  <Svg w={760} h={420} label="A ridge-top antenna can reach a cell the shutdown order does not list">
    <text x="24" y="32" fontSize="15" fontWeight="600" fill={T.ink}>A ridge-top antenna can reach a cell the shutdown order does not list</text>
    <path d="M24 370L24 250C70 200 100 152 130 150C170 148 210 210 250 260C300 320 340 340 380 340C420 340 470 300 520 260C570 225 610 208 640 208C680 208 710 220 736 230L736 370Z" fill={T.tint} stroke={T.edge} strokeWidth="1.5" />
    <ellipse cx="380" cy="338" rx="22" ry="4" fill="#3d7bb8" fillOpacity="0.8" />
    <text x="380" y="362" textAnchor="middle" fontSize="11.5" fontStyle="italic" fill={T.quiet}>Jhelum river valley</text>
    <text x="110" y="356" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={T.quiet}>PUNJAB</text>
    <text x="640" y="356" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={T.quiet}>AZAD JAMMU AND KASHMIR</text>
    <path d="M130 90L618 140" fill="none" stroke={T.accent} strokeWidth="2" strokeDasharray="7 5" />
    <text x="420" y="106" textAnchor="middle" fontSize="12" fontWeight="600" fill={T.accent}>line of sight, about 34 km</text>
    {tower(130, 120, T.good)}
    <text x="200" y="140" fontWeight="600" fill={T.ink}>Murree cell site</text>
    <text x="200" y="156" fontSize="11.5" fill={T.good}>ridge near 2,300 m, data still on</text>
    {tower(470, 268, T.edge)}
    <circle cx="490" cy="236" r="11" fill={T.crit} fillOpacity="0.15" stroke={T.crit} strokeWidth="2" />
    <path d="M485 231L495 241M495 231L485 241" stroke={T.crit} strokeWidth="2.25" strokeLinecap="round" />
    <text x="446" y="262" textAnchor="end" fontWeight="600" fill={T.ink}>Local AJK cell</text>
    <text x="446" y="278" textAnchor="end" fontSize="11.5" fill={T.crit}>data barred</text>
    <rect x="624" y="186" width="40" height="22" fill={T.edge} fillOpacity="0.18" stroke={T.edge} strokeWidth="1.5" />
    <path d="M618 186L644 168L670 186Z" fill={T.edge} fillOpacity="0.3" stroke={T.edge} strokeWidth="1.5" />
    <line x1="660" y1="176" x2="660" y2="140" stroke={T.ink} strokeWidth="2" />
    <g stroke={T.accent} strokeWidth="2" strokeLinecap="round">
      <line x1="618" y1="140" x2="660" y2="140" />
      <line x1="624" y1="134" x2="624" y2="146" />
      <line x1="633" y1="133" x2="633" y2="147" />
      <line x1="642" y1="132" x2="642" y2="148" />
      <line x1="651" y1="131" x2="651" y2="149" />
    </g>
    <text x="668" y="262" textAnchor="middle" fontWeight="600" fill={T.ink}>Rooftop mast</text>
    <text x="668" y="278" textAnchor="middle" fontSize="11.5" fill={T.quiet}>directional antenna</text>
    <text x="668" y="294" textAnchor="middle" fontSize="11.5" fill={T.quiet}>aimed at Murree</text>
    <text x="24" y="402" fontSize="11.5" fill={T.quiet}>Schematic, not to scale. A real link needs a clear path over every ridge between the two points.</text>
  </Svg>
);

