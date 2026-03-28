
import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const INCIDENTS = [
  { id: 1, title: "Brahmaputra River Flooding", type: "Flood", severity: "Critical", city: "Guwahati, Assam", lat: 26.1445, lng: 91.7362, agency: "NDMA", status: "Active", time: "2025-03-28T04:30:00", description: "Massive flooding in Brahmaputra basin. 12 villages submerged.", affected: 4200 },
  { id: 2, title: "Cyclone Biparjoy Aftermath", type: "Cyclone", severity: "High", city: "Bhubaneswar, Odisha", lat: 20.2961, lng: 85.8245, agency: "SDMA", status: "Investigating", time: "2025-03-28T03:15:00", description: "Post-cyclone rescue operations underway.", affected: 8700 },
  { id: 3, title: "Building Collapse Fire", type: "Fire", severity: "Critical", city: "Mumbai, Maharashtra", lat: 19.0760, lng: 72.8777, agency: "Fire Brigade", status: "Active", time: "2025-03-28T05:00:00", description: "5-storey residential building fire in Dharavi area.", affected: 300 },
  { id: 4, title: "Kedarnath Landslide", type: "Landslide", severity: "High", city: "Uttarakhand", lat: 30.7346, lng: 79.0669, agency: "Indian Army", status: "Active", time: "2025-03-27T22:00:00", description: "Multiple landslides blocking NH-58. Pilgrims stranded.", affected: 950 },
  { id: 5, title: "Chennai Coastal Flooding", type: "Flood", severity: "Medium", city: "Chennai, Tamil Nadu", lat: 13.0827, lng: 80.2707, agency: "SDMA", status: "Investigating", time: "2025-03-27T18:00:00", description: "Low-lying coastal areas inundated following heavy rain.", affected: 1200 },
  { id: 6, title: "Delhi Industrial Fire", type: "Fire", severity: "Medium", city: "Delhi", lat: 28.6139, lng: 77.2090, agency: "Fire Brigade", status: "Resolved", time: "2025-03-27T14:00:00", description: "Factory fire in Okhla industrial zone, contained.", affected: 0 },
  { id: 7, title: "Sikkim Earthquake M5.4", type: "Earthquake", severity: "High", city: "Gangtok, Sikkim", lat: 27.3314, lng: 88.6138, agency: "NDMA", status: "Active", time: "2025-03-28T01:00:00", description: "M5.4 earthquake. Structural damage reported in old city.", affected: 620 },
  { id: 8, title: "Kerala Wayanad Floods", type: "Flood", severity: "Critical", city: "Wayanad, Kerala", lat: 11.6854, lng: 76.1320, agency: "Indian Red Cross", status: "Active", time: "2025-03-28T06:00:00", description: "Flash floods isolate 3 tribal hamlets. Air rescue ongoing.", affected: 2100 },
  { id: 9, title: "Kolkata Hailstorm Damage", type: "Other", severity: "Low", city: "Kolkata, WB", lat: 22.5726, lng: 88.3639, agency: "SDMA", status: "Resolved", time: "2025-03-27T10:00:00", description: "Hailstorm caused property damage in northern suburbs.", affected: 80 },
  { id: 10, title: "Rajasthan Heat Emergency", type: "Other", severity: "Medium", city: "Jodhpur, Rajasthan", lat: 26.2389, lng: 73.0243, agency: "Medical Corps", status: "Investigating", time: "2025-03-27T12:00:00", description: "Severe heatwave. 45+ temperature. Health advisory issued.", affected: 15000 },
];

const NEWS = [
  { id: 1, headline: "Brahmaputra floods displace over 4,000 in Assam; NDRF teams deployed", source: "NDTV", time: "2h ago", desc: "Rising water levels in Brahmaputra and its tributaries have flooded hundreds of villages across Assam.", trust: 92, tags: ["Multi-source confirmed", "Official source", "Geo-matched"], status: "verified" },
  { id: 2, headline: "Kedarnath highway cleared; rescue ops resume for stranded pilgrims", source: "ANI", time: "1h ago", desc: "Army teams cleared major debris blocking NH-58 near Kedarnath following yesterday's landslide.", trust: 88, tags: ["Official source", "Multi-source confirmed"], status: "verified" },
  { id: 3, headline: "FAKE: Tsunami warning issued for Kerala coastline", source: "Unknown Blog", time: "3h ago", desc: "Viral social media post claims a tsunami warning was issued for Kerala. No such warning exists per IMD.", trust: 12, tags: ["Bot detected", "Single source"], status: "flagged" },
  { id: 4, headline: "M5.4 earthquake shakes Sikkim; tremors felt in North Bengal", source: "PTI", time: "5h ago", desc: "A moderate earthquake with magnitude 5.4 struck near Gangtok at 1:00 AM. No major casualties reported yet.", trust: 78, tags: ["Multi-source confirmed", "Geo-matched"], status: "verified" },
  { id: 5, headline: "Relief camps operational in Odisha as cyclone aftermath continues", source: "Times of India", time: "4h ago", desc: "State government has set up 47 relief camps accommodating over 8,000 displaced persons.", trust: 65, tags: ["Single source", "Geo-matched"], status: "unverified" },
  { id: 6, headline: "UNCONFIRMED: 200 deaths reported in Kerala floods", source: "Anonymous Twitter", time: "30m ago", desc: "Unverified claim circulating on social media alleging 200 deaths in Wayanad. Authorities have not confirmed.", trust: 22, tags: ["Bot detected", "Single source"], status: "flagged" },
  { id: 7, headline: "Delhi fire department contains Okhla industrial blaze", source: "The Hindu", time: "6h ago", desc: "The Delhi Fire Service successfully contained the factory fire after a 3-hour operation.", trust: 95, tags: ["Official source", "Multi-source confirmed", "Geo-matched"], status: "verified" },
  { id: 8, headline: "Rajasthan govt issues heat advisory; hospitals on alert", source: "PTI", time: "7h ago", desc: "With temperatures soaring past 45°C in western Rajasthan, state health dept has issued a red alert.", trust: 55, tags: ["Single source", "Official source"], status: "unverified" },
];

const RESOURCES = {
  ambulances: [
    { id: "AMB-001", name: "Advanced Life Support Unit", location: "Guwahati Base", status: "Deployed", incident: "Brahmaputra Flooding" },
    { id: "AMB-002", name: "Medical Response Van", location: "Bhubaneswar HQ", status: "Available", incident: "—" },
    { id: "AMB-003", name: "Trauma Unit Alpha", location: "Mumbai Station 4", status: "Deployed", incident: "Building Collapse Fire" },
    { id: "AMB-004", name: "Field Medical Unit", location: "Wayanad Camp", status: "Deployed", incident: "Kerala Floods" },
    { id: "AMB-005", name: "Emergency Response Unit", location: "Delhi HQ", status: "Maintenance", incident: "—" },
  ],
  camps: [
    { id: "CMP-001", name: "Brahmaputra Relief Camp A", location: "Guwahati Stadium", status: "Deployed", incident: "Brahmaputra Flooding" },
    { id: "CMP-002", name: "Odisha Relief Center", location: "Bhubaneswar Grounds", status: "Deployed", incident: "Cyclone Biparjoy" },
    { id: "CMP-003", name: "Wayanad Tribal Shelter", location: "Kalpetta Town", status: "Critical Need", incident: "Kerala Floods" },
    { id: "CMP-004", name: "Sikkim Quake Relief Camp", location: "Gangtok Helipad Area", status: "Deployed", incident: "Sikkim Earthquake" },
    { id: "CMP-005", name: "Standby Camp Delta", location: "Chennai Coast", status: "Available", incident: "—" },
  ],
  personnel: [
    { id: "PER-001", name: "NDRF Team Bravo (45 members)", location: "Guwahati", status: "Deployed", incident: "Brahmaputra Flooding" },
    { id: "PER-002", name: "Indian Army 6th Battalion", location: "Uttarakhand", status: "Deployed", incident: "Kedarnath Landslide" },
    { id: "PER-003", name: "Coast Guard Unit Alpha", location: "Chennai Port", status: "Available", incident: "—" },
    { id: "PER-004", name: "Medical Corps Team Kerala", location: "Wayanad", status: "Deployed", incident: "Kerala Floods" },
    { id: "PER-005", name: "Fire Brigade Strike Force", location: "Mumbai", status: "Deployed", incident: "Building Fire" },
  ],
  supplies: [
    { id: "SUP-001", name: "Food Packets (50,000 units)", location: "Guwahati Depot", status: "Deployed", incident: "Brahmaputra Flooding" },
    { id: "SUP-002", name: "Water Purification Units x10", location: "Odisha Depot", status: "Deployed", incident: "Cyclone Biparjoy" },
    { id: "SUP-003", name: "Medical Supplies Batch C", location: "Kerala HQ", status: "Critical Need", incident: "Kerala Floods" },
    { id: "SUP-004", name: "Tarpaulins & Tents (200)", location: "Sikkim Base", status: "Deployed", incident: "Sikkim Earthquake" },
    { id: "SUP-005", name: "Rescue Boats x8", location: "Chennai Reserve", status: "Available", incident: "—" },
  ],
};

const AGENCY_FEED = [
  { id: 1, agency: "NDMA", color: "#f59e0b", avatar: "ND", message: "NDRF Team Bravo successfully evacuated 340 people from Brahmaputra flood zone. Helicopter sorties ongoing.", time: "5 min ago", location: "Guwahati, Assam" },
  { id: 2, agency: "Indian Army", color: "#3b82f6", avatar: "IA", message: "Road clearance operation at Kedarnath NH-58 km 142 completed. Convoy of 23 vehicles now moving.", time: "12 min ago", location: "Uttarakhand" },
  { id: 3, agency: "Fire Brigade", color: "#ef4444", avatar: "FB", message: "Dharavi building fire under control. 6 casualties confirmed, 18 rescued. Investigation team deployed.", time: "20 min ago", location: "Mumbai" },
  { id: 4, agency: "Medical Corps", color: "#10b981", avatar: "MC", message: "Field hospital operational near Wayanad. Treating 87 patients. Requesting additional O+ blood supply.", time: "35 min ago", location: "Wayanad, Kerala" },
  { id: 5, agency: "Indian Red Cross", color: "#ec4899", avatar: "RC", message: "Distribution of 15,000 food packets completed in Odisha relief camps. Water situation improving.", time: "45 min ago", location: "Bhubaneswar, Odisha" },
  { id: 6, agency: "SDMA", color: "#8b5cf6", avatar: "SD", message: "Assessing structural damage in Gangtok following M5.4 earthquake. 47 buildings flagged for inspection.", time: "1h ago", location: "Gangtok, Sikkim" },
  { id: 7, agency: "NGO Relief India", color: "#f97316", avatar: "NR", message: "Volunteer teams mobilized in Rajasthan heatwave zones. Distributing ORS packets and water.", time: "1h 20m ago", location: "Jodhpur, Rajasthan" },
  { id: 8, agency: "Police", color: "#64748b", avatar: "PO", message: "Traffic diversion in place near Kolkata NH-12. Post-hailstorm debris clearance 80% complete.", time: "2h ago", location: "Kolkata, WB" },
  { id: 9, agency: "NDMA", color: "#f59e0b", avatar: "ND", message: "National crisis committee meeting scheduled at 10:00 AM. All state SDMA heads to attend via VC.", time: "2h 30m ago", location: "New Delhi" },
  { id: 10, agency: "Medical Corps", color: "#10b981", avatar: "MC", message: "Heat stroke cases in Rajasthan: 134 hospitalized, 12 critical. Requesting additional ventilators.", time: "3h ago", location: "Jodhpur, Rajasthan" },
];

// ─── HELPER COMPONENTS ───────────────────────────────────────────────────────

function Toast({ toasts, remove }) {
  return (
    <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding: "12px 18px", borderRadius: 8, minWidth: 280, maxWidth: 360,
          background: t.type === "success" ? "#052e16" : t.type === "error" ? "#1a0000" : "#1a1200",
          border: `1px solid ${t.type === "success" ? "#22c55e" : t.type === "error" ? "#ef4444" : "#f59e0b"}`,
          color: t.type === "success" ? "#22c55e" : t.type === "error" ? "#ef4444" : "#f59e0b",
          fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 10,
          animation: "slideIn 0.3s ease", boxShadow: "0 4px 20px rgba(0,0,0,0.5)"
        }}>
          <span>{t.type === "success" ? "✅" : t.type === "error" ? "🚨" : "⚠️"}</span>
          <span style={{ flex: 1 }}>{t.message}</span>
          <button onClick={() => remove(t.id)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontSize: 16 }}>×</button>
        </div>
      ))}
    </div>
  );
}

function StatCard({ icon, label, value, color, glow }) {
  return (
    <div style={{
      background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: "20px 24px",
      flex: 1, minWidth: 160,
      boxShadow: `0 0 20px ${glow}20`,
      transition: "box-shadow 0.3s",
      cursor: "default"
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 30px ${glow}50`}
      onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 20px ${glow}20`}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        <span style={{ color: "#9ca3af", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: 1 }}>{label}</span>
      </div>
      <div style={{ fontSize: 36, fontWeight: 800, color, fontFamily: "'Space Grotesk', sans-serif" }}>{value}</div>
    </div>
  );
}

function SeverityBadge({ severity }) {
  const map = { Critical: ["#ef4444", "#1a0000"], High: ["#f97316", "#1a0800"], Medium: ["#eab308", "#1a1500"], Low: ["#22c55e", "#002200"] };
  const [color, bg] = map[severity] || ["#9ca3af", "#111"];
  return <span style={{ background: bg, color, border: `1px solid ${color}60`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{severity}</span>;
}

function StatusBadge({ status }) {
  const map = { Active: ["#ef4444", "#1a0000"], Resolved: ["#22c55e", "#002200"], Investigating: ["#f59e0b", "#1a1200"], Available: ["#22c55e", "#002200"], Deployed: ["#3b82f6", "#00153d"], Maintenance: ["#eab308", "#1a1500"], "Critical Need": ["#ef4444", "#1a0000"] };
  const [color, bg] = map[status] || ["#9ca3af", "#111"];
  return <span style={{ background: bg, color, border: `1px solid ${color}60`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{status}</span>;
}

// ─── PAGE COMPONENTS ─────────────────────────────────────────────────────────

function Dashboard({ incidents, addToast, setSosActive, sosActive }) {
  const active = incidents.filter(i => i.status === "Active").length;
  const verified = incidents.filter(i => i.status !== "Active").length;
  const critical = incidents.filter(i => i.severity === "Critical");

  return (
    <div style={{ padding: 28 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0 }}>Operations Dashboard</h1>
        <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>Real-time disaster response overview — India</p>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard icon="🔥" label="Active Incidents" value={active} color="#ef4444" glow="#ef4444" />
        <StatCard icon="✅" label="Verified Reports" value={verified} color="#22c55e" glow="#22c55e" />
        <StatCard icon="🚛" label="Resources Deployed" value="38" color="#3b82f6" glow="#3b82f6" />
        <StatCard icon="👥" label="Agencies Active" value="6" color="#f59e0b" glow="#f59e0b" />
      </div>

      {/* SOS Banner */}
      {critical.length > 0 && (
        <div style={{
          background: "#1a0000", border: "1px solid #ef4444", borderRadius: 10, padding: "12px 20px",
          marginBottom: 20, display: "flex", alignItems: "center", gap: 12,
          animation: "pulse 2s infinite"
        }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 14 }}>
            CRITICAL ALERTS ACTIVE — {critical.map(c => c.title).join(" • ")}
          </span>
        </div>
      )}

      {/* Main split */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {/* Mini Map placeholder */}
        <div style={{ flex: "3 1 400px", background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20, minHeight: 340 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 14, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
            🗺️ Live Incident Map Preview
          </div>
          {/* SVG India map mock */}
          <div style={{ background: "#0f0a00", borderRadius: 10, height: 280, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg viewBox="0 0 400 420" style={{ width: "100%", height: "100%", opacity: 0.9 }}>
              {/* India rough outline */}
              <path d="M160,20 L200,18 L240,25 L270,40 L290,60 L300,80 L310,110 L320,140 L315,170 L310,195 L300,220 L285,250 L270,275 L255,300 L235,330 L220,355 L210,375 L200,390 L190,375 L180,355 L165,330 L148,300 L132,275 L118,250 L108,225 L100,200 L95,175 L90,150 L88,125 L92,100 L100,75 L115,55 L135,38 Z" fill="#f59e0b15" stroke="#f59e0b40" strokeWidth="1.5" />
              {/* Incident dots */}
              {[
                [200, 100, "#ef4444", "Guwahati"],
                [260, 200, "#f97316", "Odisha"],
                [155, 260, "#ef4444", "Mumbai"],
                [195, 130, "#f97316", "Uttarakhand"],
                [220, 285, "#eab308", "Chennai"],
                [175, 260, "#eab308", "Delhi"],
                [230, 160, "#f97316", "Sikkim"],
                [180, 300, "#ef4444", "Kerala"],
                [230, 235, "#22c55e", "Kolkata"],
                [155, 200, "#eab308", "Rajasthan"],
              ].map(([x, y, color, name], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="10" fill={color + "30"} stroke={color} strokeWidth="1" />
                  <circle cx={x} cy={y} r="5" fill={color} />
                </g>
              ))}
            </svg>
            <div style={{ position: "absolute", bottom: 10, right: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[["#ef4444", "Critical"], ["#f97316", "High"], ["#eab308", "Medium"], ["#22c55e", "Low"]].map(([c, l]) => (
                <span key={l} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#9ca3af" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />{l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ flex: "2 1 280px", background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 14, fontSize: 14 }}>🕐 Recent Incidents</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxHeight: 320, overflowY: "auto" }}>
            {incidents.slice(0, 6).map(inc => (
              <div key={inc.id} style={{ borderBottom: "1px solid #f59e0b20", paddingBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                  <span style={{ color: "#e5e7eb", fontSize: 13, fontWeight: 600, flex: 1 }}>{inc.title}</span>
                  <SeverityBadge severity={inc.severity} />
                </div>
                <div style={{ color: "#9ca3af", fontSize: 11 }}>📍 {inc.city} • {inc.agency}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agency Status Row */}
      <div style={{ marginTop: 20, background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
        <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 14, fontSize: 14 }}>🏛️ Agency Status</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[["NDMA", "#f59e0b"], ["Indian Army", "#3b82f6"], ["Fire Brigade", "#ef4444"], ["Medical Corps", "#10b981"], ["Red Cross", "#ec4899"], ["SDMA", "#8b5cf6"]].map(([name, color]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, background: "#0f0a00", borderRadius: 8, padding: "8px 14px", border: `1px solid ${color}40` }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e", display: "inline-block" }} />
              <span style={{ color, fontSize: 12, fontWeight: 600 }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IncidentMap({ incidents }) {
  const [filter, setFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const severities = ["All", "Critical", "High", "Medium", "Low"];
  const types = ["All", "Flood", "Earthquake", "Fire", "Cyclone", "Landslide", "Other"];
  const sevColor = { Critical: "#ef4444", High: "#f97316", Medium: "#eab308", Low: "#22c55e" };

  const filtered = incidents.filter(i =>
    (filter === "All" || i.severity === filter) &&
    (typeFilter === "All" || i.type === typeFilter)
  );

  return (
    <div style={{ padding: 28 }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0 }}>Incident Map</h1>
          <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>All active incidents across India</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {severities.map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: "6px 14px", borderRadius: 20, border: `1px solid ${s === "All" ? "#f59e0b40" : sevColor[s] + "60" || "#f59e0b40"}`,
              background: filter === s ? (s === "All" ? "#f59e0b20" : sevColor[s] + "20") : "transparent",
              color: filter === s ? (s === "All" ? "#f59e0b" : sevColor[s]) : "#9ca3af", cursor: "pointer", fontSize: 12, fontWeight: 600
            }}>{s}</button>
          ))}
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ background: "#1a1200", border: "1px solid #f59e0b40", color: "#f59e0b", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        {/* Map */}
        <div style={{ flex: 1, background: "#0f0a00", border: "1px solid #f59e0b40", borderRadius: 12, minHeight: 520, position: "relative", overflow: "hidden" }}>
          <svg viewBox="0 0 500 540" style={{ width: "100%", height: "100%" }}>
            <rect width="500" height="540" fill="#050300" />
            {/* Grid lines */}
            {[100, 200, 300, 400].map(x => <line key={x} x1={x} y1="0" x2={x} y2="540" stroke="#f59e0b10" strokeWidth="1" />)}
            {[100, 200, 300, 400, 500].map(y => <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="#f59e0b10" strokeWidth="1" />)}
            {/* India outline */}
            <path d="M195,30 L235,25 L278,35 L310,55 L335,80 L348,110 L358,145 L360,180 L352,215 L340,250 L325,285 L308,315 L290,345 L270,372 L258,393 L248,410 L238,425 L228,415 L215,395 L205,378 L192,358 L175,330 L160,302 L147,272 L136,245 L128,218 L122,190 L118,162 L120,135 L128,108 L142,84 L160,62 L178,45 Z" fill="#f59e0b10" stroke="#f59e0b30" strokeWidth="2" />
            {/* Pins */}
            {filtered.map(inc => {
              // Map lat/lng roughly to SVG coords
              const x = ((inc.lng - 68) / (97 - 68)) * 380 + 60;
              const y = ((35 - inc.lat) / (35 - 8)) * 450 + 40;
              const color = sevColor[inc.severity] || "#9ca3af";
              return (
                <g key={inc.id} style={{ cursor: "pointer" }} onClick={() => setSelected(inc)}>
                  <circle cx={x} cy={y} r="18" fill={color + "20"} stroke={color + "50"} strokeWidth="1">
                    <animate attributeName="r" values="14;20;14" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={x} cy={y} r="8" fill={color} stroke="#000" strokeWidth="1.5" />
                  <text x={x + 12} y={y - 10} fill="#e5e7eb" fontSize="9" fontWeight="600">{inc.city.split(",")[0]}</text>
                </g>
              );
            })}
          </svg>

          {/* Popup */}
          {selected && (
            <div style={{
              position: "absolute", top: 20, left: 20, background: "#1a1200", border: "1px solid #f59e0b60",
              borderRadius: 12, padding: 16, minWidth: 240, maxWidth: 280, boxShadow: "0 8px 32px rgba(0,0,0,0.8)"
            }}>
              <button onClick={() => setSelected(null)} style={{ float: "right", background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontSize: 18 }}>×</button>
              <div style={{ fontWeight: 800, color: "#f59e0b", fontSize: 14, marginBottom: 8 }}>{selected.title}</div>
              <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                <SeverityBadge severity={selected.severity} />
                <StatusBadge status={selected.status} />
              </div>
              <div style={{ color: "#9ca3af", fontSize: 12, lineHeight: 1.6 }}>
                <div>📍 {selected.city}</div>
                <div>🏛️ {selected.agency}</div>
                <div>🕐 {new Date(selected.time).toLocaleString("en-IN")}</div>
                <div style={{ marginTop: 8, color: "#d1d5db" }}>{selected.description}</div>
                {selected.affected > 0 && <div style={{ marginTop: 4, color: "#f97316" }}>👥 {selected.affected.toLocaleString()} affected</div>}
              </div>
            </div>
          )}
        </div>

        {/* Incident List */}
        <div style={{ width: 260, background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 16, overflowY: "auto", maxHeight: 520 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 12, fontSize: 13 }}>Incidents ({filtered.length})</div>
          {filtered.map(inc => (
            <div key={inc.id} onClick={() => setSelected(inc)} style={{
              padding: "10px 12px", borderRadius: 8, marginBottom: 8, cursor: "pointer",
              background: selected?.id === inc.id ? "#f59e0b15" : "#0f0a00",
              border: `1px solid ${selected?.id === inc.id ? "#f59e0b60" : "#f59e0b20"}`,
              transition: "all 0.2s"
            }}>
              <div style={{ fontWeight: 600, color: "#e5e7eb", fontSize: 12, marginBottom: 4 }}>{inc.title}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#9ca3af", fontSize: 10 }}>{inc.city.split(",")[0]}</span>
                <SeverityBadge severity={inc.severity} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportIncident({ incidents, setIncidents, addToast }) {
  const [form, setForm] = useState({ title: "", type: "Flood", severity: "Medium", location: "", desc: "", agency: "NDMA" });
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const submit = () => {
    if (!form.title || !form.location) { addToast("Please fill in all required fields.", "warning"); return; }
    setLoading(true);
    setTimeout(() => {
      const newInc = {
        id: Date.now(), title: form.title, type: form.type, severity: form.severity,
        city: form.location, lat: 20.5, lng: 78.9, agency: form.agency,
        status: "Investigating", time: new Date().toISOString(), description: form.desc, affected: 0
      };
      setIncidents(prev => [newInc, ...prev]);
      addToast("Incident reported successfully! Assigned ID: INC-" + newInc.id.toString().slice(-4), "success");
      setForm({ title: "", type: "Flood", severity: "Medium", location: "", desc: "", agency: "NDMA" });
      setUploadedFile(null);
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ padding: 28, maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0, marginBottom: 6 }}>Report Incident</h1>
      <p style={{ color: "#9ca3af", fontSize: 13, marginBottom: 24 }}>Submit a new disaster or emergency incident for immediate coordination</p>

      <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 14, padding: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Incident Title *</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Flash flood in Yamuna floodplains"
              style={{ width: "100%", marginTop: 6, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "10px 14px", color: "#e5e7eb", fontSize: 14, boxSizing: "border-box", outline: "none" }} />
          </div>

          <div>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Incident Type</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
              style={{ width: "100%", marginTop: 6, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "10px 14px", color: "#e5e7eb", fontSize: 14, boxSizing: "border-box" }}>
              {["Flood", "Earthquake", "Fire", "Cyclone", "Landslide", "Other"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Reporting Agency</label>
            <select value={form.agency} onChange={e => setForm({ ...form, agency: e.target.value })}
              style={{ width: "100%", marginTop: 6, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "10px 14px", color: "#e5e7eb", fontSize: 14, boxSizing: "border-box" }}>
              {["NDMA", "SDMA", "Fire Brigade", "Indian Army", "Indian Red Cross", "NGO Relief India", "Medical Corps", "Police"].map(a => <option key={a}>{a}</option>)}
            </select>
          </div>

          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Severity Level</label>
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              {[["Low", "#22c55e"], ["Medium", "#eab308"], ["High", "#f97316"], ["Critical", "#ef4444"]].map(([s, c]) => (
                <label key={s} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", padding: "8px 16px", borderRadius: 8, border: `1px solid ${form.severity === s ? c : c + "40"}`, background: form.severity === s ? c + "20" : "transparent" }}>
                  <input type="radio" name="severity" value={s} checked={form.severity === s} onChange={e => setForm({ ...form, severity: e.target.value })} style={{ accentColor: c }} />
                  <span style={{ color: form.severity === s ? c : "#9ca3af", fontWeight: 700, fontSize: 13 }}>{s}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Location *</label>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                placeholder="City, State or coordinates"
                style={{ flex: 1, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "10px 14px", color: "#e5e7eb", fontSize: 14, outline: "none" }} />
              <button onClick={() => setForm({ ...form, location: "Meerut, Uttar Pradesh" })}
                style={{ padding: "10px 16px", background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 8, color: "#f59e0b", cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
                📍 Use Location
              </button>
            </div>
          </div>

          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Description</label>
            <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })}
              rows={4} placeholder="Provide detailed information about the incident..."
              style={{ width: "100%", marginTop: 6, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "10px 14px", color: "#e5e7eb", fontSize: 14, resize: "vertical", boxSizing: "border-box", outline: "none" }} />
          </div>

          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Photo Evidence</label>
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); setUploadedFile(e.dataTransfer.files[0]?.name || "photo.jpg"); }}
              onClick={() => setUploadedFile("incident_photo.jpg")}
              style={{
                marginTop: 6, border: `2px dashed ${dragging ? "#f59e0b" : "#f59e0b40"}`,
                borderRadius: 10, padding: "28px 20px", textAlign: "center", cursor: "pointer",
                background: dragging ? "#f59e0b10" : "#0a0600", transition: "all 0.2s"
              }}>
              {uploadedFile
                ? <div style={{ color: "#22c55e" }}>✅ {uploadedFile} uploaded</div>
                : <><div style={{ color: "#f59e0b", fontSize: 24 }}>📷</div><div style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>Drag & drop or click to upload photo</div></>
              }
            </div>
          </div>
        </div>

        <button onClick={submit} disabled={loading} style={{
          marginTop: 24, width: "100%", padding: "14px", borderRadius: 10,
          background: loading ? "#7c5a00" : "linear-gradient(135deg, #f59e0b, #d97706)",
          border: "none", color: "#000", fontSize: 15, fontWeight: 800, cursor: loading ? "not-allowed" : "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "opacity 0.2s"
        }}>
          {loading ? <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span> Submitting...</> : "🚨 Submit Incident Report"}
        </button>
      </div>
    </div>
  );
}

function TrustCircle({ score }) {
  const color = score >= 80 ? "#22c55e" : score >= 40 ? "#eab308" : "#ef4444";
  const r = 22, circ = 2 * Math.PI * r;
  return (
    <svg width="56" height="56">
      <circle cx="28" cy="28" r={r} fill="none" stroke="#ffffff15" strokeWidth="4" />
      <circle cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="4"
        strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ}
        strokeLinecap="round" transform="rotate(-90 28 28)" />
      <text x="28" y="33" textAnchor="middle" fill={color} fontSize="11" fontWeight="800">{score}%</text>
    </svg>
  );
}



const RSS_FEEDS = [
  { url: "https://feeds.feedburner.com/ndtvnews-india-news", source: "NDTV" },
  { url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", source: "Times of India" },
  { url: "https://www.thehindu.com/news/national/feeder/default.rss", source: "The Hindu" },
  { url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml", source: "Hindustan Times" },
];

async function fetchSingleFeed(feedUrl, source) {
  // Try rss2json proxy first
  try {
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&count=5`
    );
    const data = await res.json();
    if (data.items && data.items.length > 0) {
      return data.items.map((item, i) => ({
        id: `${source}-${i}-${Date.now()}`,
        headline: item.title?.trim() || "Untitled",
        desc: (item.description || item.content || "")
          .replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim().slice(0, 200) + "...",
        source,
        time: item.pubDate
          ? new Date(item.pubDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
          : "Recently",
        link: item.link || "#",
        trust: null, tags: [], status: "pending", aiReason: null,
      }));
    }
  } catch (e) {
    console.warn(`rss2json failed for ${source}:`, e.message);
  }

  // Fallback: allorigins proxy
  try {
    const res = await fetch(
      `https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`
    );
    const json = await res.json();
    const xml = json.contents;
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, "text/xml");
    const items = Array.from(doc.querySelectorAll("item")).slice(0, 5);
    if (items.length > 0) {
      return items.map((item, i) => ({
        id: `${source}-${i}-${Date.now()}`,
        headline: item.querySelector("title")?.textContent?.trim() || "Untitled",
        desc: (item.querySelector("description")?.textContent || "")
          .replace(/<[^>]+>/g, "").trim().slice(0, 200) + "...",
        source,
        time: item.querySelector("pubDate")?.textContent
          ? new Date(item.querySelector("pubDate").textContent).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
          : "Recently",
        link: item.querySelector("link")?.textContent || "#",
        trust: null, tags: [], status: "pending", aiReason: null,
      }));
    }
  } catch (e) {
    console.warn(`allorigins failed for ${source}:`, e.message);
  }

  return [];
}

async function fetchRSSNews() {
  const results = await Promise.allSettled(
    RSS_FEEDS.map(feed => fetchSingleFeed(feed.url, feed.source))
  );
  const allArticles = results
    .filter(r => r.status === "fulfilled")
    .flatMap(r => r.value);
  return allArticles;
}

async function verifyWithGemini(headline, desc, source) {
  const prompt = `You are a disaster news fact-checker for India. Analyze this news article and respond ONLY with a valid JSON object, no markdown, no explanation outside the JSON.

Headline: "${headline}"
Description: "${desc}"
Source: "${source}"

Return this exact JSON structure:
{
  "trust_score": <number 0-100>,
  "verdict": "<Verified|Unverified|Suspicious>",
  "reason": "<one sentence explanation>",
  "tags": ["<tag1>", "<tag2>"]
}

Tags must be chosen from: "Official source", "Multi-source confirmed", "Geo-matched", "Single source", "Bot detected", "Sensational language", "Credible report", "Unverified claim"`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    }
  );
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const clean = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(clean);
  return parsed;
}

function NewsVerification({ addToast }) {
  const [tab, setTab] = useState("All");
  const [news, setNews] = useState(NEWS);
  const [rssLoading, setRssLoading] = useState(false);
  const [verifyingId, setVerifyingId] = useState(null);
  const [rssLoaded, setRssLoaded] = useState(false);
  const tabs = ["All", "Verified", "Unverified", "Flagged", "Pending"];

  const filtered = news.filter(n =>
    tab === "All" || n.status === tab.toLowerCase()
  );

  const loadRSSNews = async () => {
    setRssLoading(true);
    addToast("Fetching live news from RSS feeds...", "warning");
    try {
      const articles = await fetchRSSNews();
      if (articles.length === 0) {
        addToast("No articles fetched. Using mock data.", "warning");
      } else {
        setNews(prev => [...articles, ...prev]);
        setRssLoaded(true);
        addToast(`✅ Loaded ${articles.length} live articles from RSS feeds!`, "success");
      }
    } catch (e) {
      addToast("Failed to fetch RSS news. Check your connection.", "error");
    }
    setRssLoading(false);
  };

  const verifyWithAI = async (id) => {
    const article = news.find(n => n.id === id);
    if (!article) return;
    setVerifyingId(id);
    try {
      const result = await verifyWithGemini(article.headline, article.desc, article.source);
      const status = result.verdict === "Verified" ? "verified" : result.verdict === "Suspicious" ? "flagged" : "unverified";
      setNews(prev => prev.map(n => n.id === id ? {
        ...n,
        trust: result.trust_score,
        tags: result.tags || [],
        status,
        aiReason: result.reason,
      } : n));
      addToast(`🤖 AI verified: ${result.verdict} (${result.trust_score}% trust)`, status === "verified" ? "success" : "warning");
    } catch (e) {
      addToast("Gemini API error. Please try again.", "error");
    }
    setVerifyingId(null);
  };

  const manualVerify = (id) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, status: "verified", trust: Math.min((n.trust || 50) + 20, 98) } : n));
    addToast("Manually marked as verified.", "success");
  };

  const manualFlag = (id) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, status: "flagged", trust: Math.max((n.trust || 50) - 20, 5) } : n));
    addToast("Manually flagged as suspicious.", "warning");
  };

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0 }}>News Verification</h1>
          <p style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>AI-powered trust scoring using Google Gemini</p>
        </div>
        <button onClick={loadRSSNews} disabled={rssLoading} style={{
          padding: "10px 20px", background: rssLoading ? "#1a1200" : "linear-gradient(135deg, #f59e0b, #d97706)",
          border: "1px solid #f59e0b60", borderRadius: 10, color: rssLoading ? "#f59e0b" : "#000",
          fontWeight: 800, cursor: rssLoading ? "not-allowed" : "pointer", fontSize: 13,
          display: "flex", alignItems: "center", gap: 8
        }}>
          {rssLoading
            ? <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span> Fetching...</>
            : <>{rssLoaded ? "🔄 Refresh" : "📡 Load Live News"} from RSS</>
          }
        </button>
      </div>

      {/* Stats bar */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        {[
          ["Total", news.length, "#9ca3af"],
          ["Verified", news.filter(n => n.status === "verified").length, "#22c55e"],
          ["Unverified", news.filter(n => n.status === "unverified").length, "#eab308"],
          ["Flagged", news.filter(n => n.status === "flagged").length, "#ef4444"],
          ["Pending AI", news.filter(n => n.status === "pending").length, "#3b82f6"],
        ].map(([l, v, c]) => (
          <div key={l} style={{ background: "#1a1200", border: `1px solid ${c}30`, borderRadius: 8, padding: "8px 16px", display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ color: c, fontWeight: 800, fontSize: 18 }}>{v}</span>
            <span style={{ color: "#9ca3af", fontSize: 11 }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, flexWrap: "wrap" }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "8px 18px", borderRadius: 8, border: "1px solid #f59e0b40",
            background: tab === t ? "#f59e0b20" : "transparent", color: tab === t ? "#f59e0b" : "#9ca3af",
            cursor: "pointer", fontSize: 12, fontWeight: 600
          }}>{t}</button>
        ))}
      </div>

      {/* News Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {filtered.map(n => {
          const trustColor = n.trust === null ? "#9ca3af" : n.trust >= 80 ? "#22c55e" : n.trust >= 40 ? "#eab308" : "#ef4444";
          const badge = n.trust === null ? "🔍 NOT ANALYZED" : n.trust >= 80 ? "✅ VERIFIED" : n.trust >= 40 ? "⚠️ UNVERIFIED" : "🚩 SUSPICIOUS";
          const isVerifying = verifyingId === n.id;

          return (
            <div key={n.id} style={{
              background: "#1a1200", border: `1px solid ${trustColor}30`, borderRadius: 12, padding: 18,
              transition: "box-shadow 0.3s", opacity: isVerifying ? 0.8 : 1
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 20px ${trustColor}20`}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>

              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "#e5e7eb", fontSize: 13, lineHeight: 1.5, marginBottom: 4 }}>{n.headline}</div>
                  <div style={{ color: "#9ca3af", fontSize: 11 }}>{n.source} · {n.time}</div>
                </div>
                {n.trust !== null
                  ? <TrustCircle score={n.trust} />
                  : <div style={{ width: 56, height: 56, borderRadius: "50%", border: "3px solid #9ca3af30", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: 10, textAlign: "center", lineHeight: 1.2 }}>N/A</div>
                }
              </div>

              {/* Description */}
              <p style={{ color: "#9ca3af", fontSize: 12, lineHeight: 1.6, margin: "0 0 10px" }}>{n.desc}</p>

              {/* AI Reason */}
              {n.aiReason && (
                <div style={{ background: "#0a0600", border: "1px solid #f59e0b20", borderRadius: 8, padding: "8px 12px", marginBottom: 10 }}>
                  <div style={{ color: "#f59e0b", fontSize: 10, fontWeight: 700, marginBottom: 3 }}>🤖 GEMINI AI ANALYSIS</div>
                  <div style={{ color: "#d1d5db", fontSize: 12, lineHeight: 1.5 }}>{n.aiReason}</div>
                </div>
              )}

              {/* Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                <span style={{ background: trustColor + "20", color: trustColor, border: `1px solid ${trustColor}50`, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700 }}>{badge}</span>
                {n.tags.map(t => (
                  <span key={t} style={{ background: "#0a0600", color: "#9ca3af", border: "1px solid #f59e0b20", borderRadius: 20, padding: "2px 10px", fontSize: 10 }}>{t}</span>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => verifyWithAI(n.id)} disabled={isVerifying} style={{
                  flex: 2, padding: "8px", background: isVerifying ? "#0a0600" : "#001a3d",
                  border: "1px solid #3b82f660", borderRadius: 7, color: "#3b82f6",
                  cursor: isVerifying ? "not-allowed" : "pointer", fontSize: 12, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6
                }}>
                  {isVerifying
                    ? <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span> Analyzing...</>
                    : "🤖 Verify with AI"
                  }
                </button>
                <button onClick={() => manualVerify(n.id)} style={{ flex: 1, padding: "8px", background: "#052e16", border: "1px solid #22c55e40", borderRadius: 7, color: "#22c55e", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>✅</button>
                <button onClick={() => manualFlag(n.id)} style={{ flex: 1, padding: "8px", background: "#1a0000", border: "1px solid #ef444440", borderRadius: 7, color: "#ef4444", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>🚩</button>
              </div>

              {/* External link for RSS articles */}
              {n.link && (
                <a href={n.link} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 8, color: "#f59e0b80", fontSize: 11, textDecoration: "none", textAlign: "right" }}>
                  Read full article ↗
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ResourceTracker({ addToast }) {
  const [tab, setTab] = useState("ambulances");
  const tabs = [["ambulances", "🚑 Ambulances"], ["camps", "⛺ Relief Camps"], ["personnel", "👥 Personnel"], ["supplies", "📦 Supplies"]];
  const [resources, setResources] = useState(RESOURCES);

  const toggle = (tab, id) => {
    setResources(prev => ({
      ...prev,
      [tab]: prev[tab].map(r => r.id === id ? { ...r, status: r.status === "Available" ? "Deployed" : "Available" } : r)
    }));
    addToast("Resource status updated.", "success");
  };

  const allResources = Object.values(resources).flat();
  const deployed = allResources.filter(r => r.status === "Deployed").length;
  const available = allResources.filter(r => r.status === "Available").length;
  const critical = allResources.filter(r => r.status === "Critical Need").length;
  const utilization = Math.round((deployed / allResources.length) * 100);

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0, marginBottom: 20 }}>Resource Tracker</h1>

      {/* Summary Bar */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        {[["Total", allResources.length, "#9ca3af"], ["Deployed", deployed, "#3b82f6"], ["Available", available, "#22c55e"], ["Critical Need", critical, "#ef4444"]].map(([l, v, c]) => (
          <div key={l} style={{ background: "#1a1200", border: `1px solid ${c}40`, borderRadius: 10, padding: "14px 20px", flex: 1, minWidth: 120 }}>
            <div style={{ color: "#9ca3af", fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{l}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: c }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Utilization */}
      <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 10, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 13 }}>Overall Resource Utilization</span>
          <span style={{ color: "#f59e0b", fontWeight: 800 }}>{utilization}%</span>
        </div>
        <div style={{ background: "#0a0600", borderRadius: 4, height: 8 }}>
          <div style={{ width: utilization + "%", height: "100%", borderRadius: 4, background: "linear-gradient(90deg, #f59e0b, #ef4444)", transition: "width 0.5s" }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
        {tabs.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            padding: "8px 16px", borderRadius: 8, border: "1px solid #f59e0b40",
            background: tab === key ? "#f59e0b20" : "transparent", color: tab === key ? "#f59e0b" : "#9ca3af",
            cursor: "pointer", fontSize: 12, fontWeight: 600
          }}>{label}</button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#0f0a00" }}>
              {["ID", "Name / Type", "Location", "Status", "Assigned To", "Action"].map(h => (
                <th key={h} style={{ padding: "12px 16px", color: "#f59e0b", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, textAlign: "left", borderBottom: "1px solid #f59e0b30" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {resources[tab].map((r, i) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #f59e0b15", background: i % 2 === 0 ? "#0a0600" : "transparent" }}>
                <td style={{ padding: "12px 16px", color: "#f59e0b", fontSize: 12, fontFamily: "monospace" }}>{r.id}</td>
                <td style={{ padding: "12px 16px", color: "#e5e7eb", fontSize: 13, fontWeight: 500 }}>{r.name}</td>
                <td style={{ padding: "12px 16px", color: "#9ca3af", fontSize: 12 }}>📍 {r.location}</td>
                <td style={{ padding: "12px 16px" }}><StatusBadge status={r.status} /></td>
                <td style={{ padding: "12px 16px", color: "#9ca3af", fontSize: 12 }}>{r.incident}</td>
                <td style={{ padding: "12px 16px" }}>
                  <button onClick={() => toggle(tab, r.id)} style={{
                    padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer",
                    background: r.status === "Available" ? "#00153d" : "#052e16",
                    border: `1px solid ${r.status === "Available" ? "#3b82f660" : "#22c55e60"}`,
                    color: r.status === "Available" ? "#3b82f6" : "#22c55e"
                  }}>{r.status === "Available" ? "Deploy" : "Recall"}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AgencyFeed({ addToast }) {
  const [feed, setFeed] = useState(AGENCY_FEED);
  const [message, setMessage] = useState("");
  const [agency, setAgency] = useState("NDMA");
  const agencies = [["NDMA", "#f59e0b"], ["Indian Army", "#3b82f6"], ["Fire Brigade", "#ef4444"], ["Medical Corps", "#10b981"], ["SDMA", "#8b5cf6"], ["NGO Relief India", "#f97316"], ["Police", "#64748b"], ["Indian Red Cross", "#ec4899"]];
  const agencyColor = Object.fromEntries(agencies);

  const post = () => {
    if (!message.trim()) return;
    const newUpdate = { id: Date.now(), agency, color: agencyColor[agency], avatar: agency.slice(0, 2).toUpperCase(), message, time: "Just now", location: "India" };
    setFeed(prev => [newUpdate, ...prev]);
    setMessage("");
    addToast(`Update posted by ${agency}`, "success");
  };

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0, marginBottom: 20 }}>Agency Feed</h1>
      <div style={{ display: "flex", gap: 20 }}>
        {/* Feed */}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 480, overflowY: "auto", paddingRight: 4 }}>
            {feed.map(update => (
              <div key={update.id} style={{ background: "#1a1200", border: `1px solid ${update.color}30`, borderRadius: 10, padding: 16, display: "flex", gap: 12, animation: "slideIn 0.3s ease" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: update.color + "25", border: `2px solid ${update.color}60`, display: "flex", alignItems: "center", justifyContent: "center", color: update.color, fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{update.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <span style={{ color: update.color, fontWeight: 700, fontSize: 13 }}>{update.agency}</span>
                    <span style={{ color: "#9ca3af", fontSize: 11 }}>{update.time}</span>
                  </div>
                  <p style={{ color: "#d1d5db", fontSize: 13, margin: 0, lineHeight: 1.6 }}>{update.message}</p>
                  <span style={{ color: "#9ca3af", fontSize: 11, marginTop: 4, display: "block" }}>📍 {update.location}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Post Update */}
          <div style={{ marginTop: 16, background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 10, padding: 16 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <select value={agency} onChange={e => setAgency(e.target.value)}
                style={{ background: "#0a0600", border: "1px solid #f59e0b40", color: "#f59e0b", borderRadius: 8, padding: "8px 12px", fontSize: 12, fontWeight: 700 }}>
                {agencies.map(([a]) => <option key={a}>{a}</option>)}
              </select>
              <input value={message} onChange={e => setMessage(e.target.value)}
                placeholder="Post a field update..."
                onKeyDown={e => e.key === "Enter" && post()}
                style={{ flex: 1, background: "#0a0600", border: "1px solid #f59e0b40", borderRadius: 8, padding: "8px 14px", color: "#e5e7eb", fontSize: 13, outline: "none" }} />
              <button onClick={post} style={{ padding: "8px 20px", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", borderRadius: 8, color: "#000", fontWeight: 800, cursor: "pointer", fontSize: 13 }}>Send</button>
            </div>
          </div>
        </div>

        {/* Active Agencies */}
        <div style={{ width: 220, background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 16 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", fontSize: 13, marginBottom: 14 }}>Active Agencies</div>
          {agencies.map(([name, color]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid #f59e0b15" }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e", flexShrink: 0 }} />
              <span style={{ color, fontSize: 12, fontWeight: 600 }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Statistics() {
  const barMax = 12;
  const incByType = [["Flood", 4, "#3b82f6"], ["Fire", 2, "#ef4444"], ["Earthquake", 1, "#8b5cf6"], ["Cyclone", 1, "#06b6d4"], ["Landslide", 1, "#f97316"], ["Other", 2, "#22c55e"]];
  const dailyData = [3, 5, 2, 7, 4, 8, 6];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const agencyRT = [["NDMA", 12], ["Army", 8], ["Fire", 5], ["Medical", 15], ["Red Cross", 20], ["Police", 18]];

  return (
    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f59e0b", margin: 0, marginBottom: 20 }}>Analytics & Insights</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Bar: Incidents by Type */}
        <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 18, fontSize: 13 }}>Incidents by Type</div>
          {incByType.map(([type, val, color]) => (
            <div key={type} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ color: "#d1d5db", fontSize: 12 }}>{type}</span>
                <span style={{ color, fontWeight: 700, fontSize: 12 }}>{val}</span>
              </div>
              <div style={{ background: "#0a0600", borderRadius: 4, height: 8 }}>
                <div style={{ width: (val / barMax * 100) + "%", height: "100%", borderRadius: 4, background: color, transition: "width 0.8s ease" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Line: Past 7 Days */}
        <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 18, fontSize: 13 }}>Incidents Last 7 Days</div>
          <svg viewBox="0 0 300 140" style={{ width: "100%" }}>
            {[0, 3, 6, 9].map(v => (
              <g key={v}>
                <line x1="30" y1={120 - v * 12} x2="290" y2={120 - v * 12} stroke="#f59e0b15" strokeWidth="1" />
                <text x="22" y={124 - v * 12} fill="#9ca3af" fontSize="8" textAnchor="middle">{v}</text>
              </g>
            ))}
            {dailyData.map((v, i) => (
              <text key={i} x={35 + i * 38} y="134" fill="#9ca3af" fontSize="8" textAnchor="middle">{days[i]}</text>
            ))}
            <polyline
              points={dailyData.map((v, i) => `${35 + i * 38},${120 - v * 12}`).join(" ")}
              fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {dailyData.map((v, i) => (
              <circle key={i} cx={35 + i * 38} cy={120 - v * 12} r="4" fill="#f59e0b" stroke="#1a1200" strokeWidth="2" />
            ))}
          </svg>
        </div>

        {/* Donut: Resource Utilization */}
        <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 18, fontSize: 13 }}>Resource Utilization</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg viewBox="0 0 100 100" style={{ width: 110 }}>
              {[
                [38, "#3b82f6", 0], [25, "#22c55e", 38], [22, "#f59e0b", 63], [15, "#ef4444", 85]
              ].map(([pct, color, offset]) => {
                const circ = 2 * Math.PI * 35;
                return <circle key={color} cx="50" cy="50" r="35" fill="none" stroke={color} strokeWidth="16"
                  strokeDasharray={circ} strokeDashoffset={circ - (pct / 100) * circ}
                  strokeLinecap="butt" transform={`rotate(${offset * 3.6 - 90} 50 50)`} />;
              })}
              <text x="50" y="53" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="800">75%</text>
            </svg>
            <div style={{ flex: 1 }}>
              {[["Deployed", "38%", "#3b82f6"], ["Available", "25%", "#22c55e"], ["Standby", "22%", "#f59e0b"], ["Critical", "15%", "#ef4444"]].map(([l, v, c]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#d1d5db", fontSize: 12 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: c, display: "inline-block" }} />{l}
                  </span>
                  <span style={{ color: c, fontWeight: 700, fontSize: 12 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar: Agency Response Times */}
        <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 700, color: "#f59e0b", marginBottom: 18, fontSize: 13 }}>Agency Avg Response Time (min)</div>
          <svg viewBox="0 0 280 140" style={{ width: "100%" }}>
            {[0, 10, 20].map(v => (
              <g key={v}>
                <line x1="30" y1={120 - v * 4} x2="270" y2={120 - v * 4} stroke="#f59e0b15" strokeWidth="1" />
                <text x="22" y={124 - v * 4} fill="#9ca3af" fontSize="7" textAnchor="middle">{v}</text>
              </g>
            ))}
            {agencyRT.map(([name, val], i) => {
              const x = 42 + i * 40;
              const h = val * 4;
              return (
                <g key={name}>
                  <rect x={x - 12} y={120 - h} width="24" height={h} fill="#f59e0b60" rx="3" stroke="#f59e0b" strokeWidth="1" />
                  <text x={x} y="132" fill="#9ca3af" fontSize="7" textAnchor="middle">{name.split(" ")[0]}</text>
                  <text x={x} y={115 - h} fill="#f59e0b" fontSize="8" textAnchor="middle" fontWeight="700">{val}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* History Table */}
      <div style={{ background: "#1a1200", border: "1px solid #f59e0b40", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid #f59e0b30", fontWeight: 700, color: "#f59e0b", fontSize: 13 }}>Incident History</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#0f0a00" }}>
              {["ID", "Title", "Type", "Location", "Severity", "Status", "Affected"].map(h => (
                <th key={h} style={{ padding: "10px 14px", color: "#f59e0b", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, textAlign: "left", borderBottom: "1px solid #f59e0b20" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INCIDENTS.map((inc, i) => (
              <tr key={inc.id} style={{ borderBottom: "1px solid #f59e0b10", background: i % 2 === 0 ? "#0a060099" : "transparent" }}>
                <td style={{ padding: "10px 14px", color: "#f59e0b", fontSize: 11, fontFamily: "monospace" }}>INC-00{inc.id}</td>
                <td style={{ padding: "10px 14px", color: "#d1d5db", fontSize: 12 }}>{inc.title}</td>
                <td style={{ padding: "10px 14px", color: "#9ca3af", fontSize: 12 }}>{inc.type}</td>
                <td style={{ padding: "10px 14px", color: "#9ca3af", fontSize: 12 }}>{inc.city}</td>
                <td style={{ padding: "10px 14px" }}><SeverityBadge severity={inc.severity} /></td>
                <td style={{ padding: "10px 14px" }}><StatusBadge status={inc.status} /></td>
                <td style={{ padding: "10px 14px", color: "#f97316", fontSize: 12, fontWeight: 600 }}>{inc.affected > 0 ? inc.affected.toLocaleString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function DisasterSync() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [sosActive, setSosActive] = useState(false);
  const [sosModal, setSosModal] = useState(false);
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [time, setTime] = useState(new Date());
  const [alertsCount] = useState(INCIDENTS.filter(i => i.severity === "Critical").length);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  };

  const nav = [
    ["dashboard", "🏠", "Dashboard"],
    ["map", "🗺️", "Incident Map"],
    ["report", "📋", "Report Incident"],
    ["news", "📰", "News Verification"],
    ["resources", "🚛", "Resource Tracker"],
    ["feed", "📡", "Agency Feed"],
    ["stats", "📊", "Statistics"],
  ];

  const pages = {
    dashboard: <Dashboard incidents={incidents} addToast={addToast} sosActive={sosActive} setSosActive={setSosActive} />,
    map: <IncidentMap incidents={incidents} />,
    report: <ReportIncident incidents={incidents} setIncidents={setIncidents} addToast={addToast} />,
    news: <NewsVerification addToast={addToast} />,
    resources: <ResourceTracker addToast={addToast} />,
    feed: <AgencyFeed addToast={addToast} />,
    stats: <Statistics />,
  };

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif", color: "#e5e7eb" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #f59e0b40; border-radius: 3px; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes slideIn { from{transform:translateX(20px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes sosGlow { 0%,100%{box-shadow:0 0 16px #ef444460,0 4px 20px #ef444440} 50%{box-shadow:0 0 32px #ef4444,0 4px 30px #ef444480} }
      `}</style>

      {/* Toasts */}
      <Toast toasts={toasts} remove={(id) => setToasts(prev => prev.filter(t => t.id !== id))} />

      {/* SOS Banner */}
      {sosActive && (
        <div style={{ background: "#1a0000", borderBottom: "2px solid #ef4444", padding: "10px 20px", textAlign: "center", color: "#ef4444", fontWeight: 800, fontSize: 13, animation: "pulse 1.5s infinite", zIndex: 100, position: "relative" }}>
          ⚠️ CRITICAL ALERT ACTIVE — Kerala Flash Floods & Mumbai Building Fire — All agencies mobilized
        </div>
      )}

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 90, height: 58,
        background: "#0f0a00dd", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #f59e0b30",
        display: "flex", alignItems: "center", padding: "0 20px", gap: 16
      }}>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", color: "#f59e0b", cursor: "pointer", fontSize: 18, padding: "4px 8px" }}>☰</button>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>🛡️</span>
          <span style={{
            fontWeight: 900, fontSize: 18, letterSpacing: 1,
            background: "linear-gradient(90deg, #f59e0b, #fde68a, #f59e0b, #fde68a)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite"
          }}>DisasterSync</span>
        </div>

        <div style={{ flex: 1 }} />

        {/* Clock */}
        <div style={{ color: "#9ca3af", fontSize: 13, fontFamily: "monospace" }}>
          {time.toLocaleTimeString("en-IN", { hour12: false })}
        </div>

        {/* LIVE */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#1a0000", border: "1px solid #ef444450", borderRadius: 20, padding: "4px 12px" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#ef4444", display: "inline-block", animation: "blink 1s infinite" }} />
          <span style={{ color: "#ef4444", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>LIVE</span>
        </div>

        {/* Alert Count */}
        <div style={{ background: "#1a0800", border: "1px solid #f9731650", borderRadius: 20, padding: "4px 14px", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 12 }}>🔔</span>
          <span style={{ color: "#f97316", fontSize: 12, fontWeight: 700 }}>{alertsCount} Alerts</span>
        </div>
      </nav>

      <div style={{ display: "flex", minHeight: "calc(100vh - 58px)" }}>
        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={{
            width: 220, background: "#0f0a00", borderRight: "1px solid #f59e0b25",
            padding: "16px 10px", flexShrink: 0, position: "sticky", top: 58, height: "calc(100vh - 58px)", overflowY: "auto"
          }}>
            {nav.map(([key, icon, label]) => (
              <button key={key} onClick={() => setPage(key)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10,
                padding: "11px 14px", borderRadius: 9, marginBottom: 4, border: "none",
                background: page === key ? "#f59e0b20" : "transparent",
                color: page === key ? "#f59e0b" : "#9ca3af",
                cursor: "pointer", fontSize: 13, fontWeight: page === key ? 700 : 500,
                borderLeft: page === key ? "3px solid #f59e0b" : "3px solid transparent",
                transition: "all 0.2s", textAlign: "left"
              }}>
                <span style={{ fontSize: 16 }}>{icon}</span>{label}
              </button>
            ))}

            <div style={{ marginTop: 20, padding: "14px", background: "#1a1200", borderRadius: 10, border: "1px solid #f59e0b30" }}>
              <div style={{ fontSize: 10, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>System Status</div>
              {[["All Systems", "#22c55e"], ["API Connected", "#22c55e"], ["Map Live", "#22c55e"]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />
                  <span style={{ fontSize: 11, color: "#9ca3af" }}>{l}</span>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Main */}
        <main style={{ flex: 1, overflowY: "auto", background: "#0a0a0a", minHeight: "calc(100vh - 58px)" }}>
          {pages[page]}
        </main>
      </div>

      {/* SOS Button */}
      <button onClick={() => setSosModal(true)} style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 200,
        width: 58, height: 58, borderRadius: "50%",
        background: "linear-gradient(135deg, #ef4444, #b91c1c)",
        border: "2px solid #ef444480", color: "#fff", fontSize: 14, fontWeight: 900,
        cursor: "pointer", animation: "sosGlow 2s ease-in-out infinite",
        letterSpacing: 0.5
      }}>SOS</button>

      {/* SOS Modal */}
      {sosModal && (
        <div style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#1a0000", border: "1px solid #ef4444", borderRadius: 16, padding: 28, maxWidth: 420, width: "90%", textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🚨</div>
            <div style={{ fontWeight: 800, color: "#ef4444", fontSize: 20, marginBottom: 8 }}>Trigger Emergency Alert</div>
            <p style={{ color: "#9ca3af", fontSize: 13, marginBottom: 24 }}>This will notify all active agencies and mark a critical incident as ACTIVE across all dashboards.</p>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => { setSosModal(false); setSosActive(true); addToast("🚨 CRITICAL ALERT TRIGGERED! All agencies notified.", "error"); }} style={{ flex: 1, padding: 14, background: "linear-gradient(135deg, #ef4444, #b91c1c)", border: "none", borderRadius: 10, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: 14 }}>⚠️ Confirm Alert</button>
              <button onClick={() => setSosModal(false)} style={{ flex: 1, padding: 14, background: "transparent", border: "1px solid #ef444440", borderRadius: 10, color: "#9ca3af", cursor: "pointer", fontWeight: 700 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
