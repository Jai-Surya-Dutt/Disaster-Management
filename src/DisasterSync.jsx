import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const SUPABASE_URL = "https://whgdlszzxlxzqytwegux.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoZ2Rsc3p6eGx4enF5dHdlZ3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3MTM2MjEsImV4cCI6MjA5MDI4OTYyMX0.jAkVSFhXUHz6Ogxs4F1Hft5bqcOdyThC56vqZ7tPRKI";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const GEMINI_API_KEY = "AIzaSyBSwCVB2Z25X-SDATXcTjKPXw_jY_runzI";

const T = {
  bg: "#F8FAFC", bgCard: "#FFFFFF", bgSidebar: "#0B1E3C", bgNav: "#132F5B",
  primary: "#132F5B", accent: "#1E88E5", red: "#EF4444", orange: "#F97316",
  green: "#22C55E", yellow: "#EAB308", purple: "#8B5CF6",
  text: "#0F172A", textSecondary: "#64748B", textMuted: "#94A3B8",
  border: "#E2E8F0", borderStrong: "#CBD5E1",
  shadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
  shadowMd: "0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.04)",
  shadowLg: "0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.04)",
};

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
  { id: 1, agency: "NDMA", color: "#1E88E5", avatar: "ND", message: "NDRF Team Bravo successfully evacuated 340 people from Brahmaputra flood zone. Helicopter sorties ongoing.", time: "5 min ago", location: "Guwahati, Assam" },
  { id: 2, agency: "Indian Army", color: "#132F5B", avatar: "IA", message: "Road clearance operation at Kedarnath NH-58 km 142 completed. Convoy of 23 vehicles now moving.", time: "12 min ago", location: "Uttarakhand" },
  { id: 3, agency: "Fire Brigade", color: "#EF4444", avatar: "FB", message: "Dharavi building fire under control. 6 casualties confirmed, 18 rescued. Investigation team deployed.", time: "20 min ago", location: "Mumbai" },
  { id: 4, agency: "Medical Corps", color: "#22C55E", avatar: "MC", message: "Field hospital operational near Wayanad. Treating 87 patients. Requesting additional O+ blood supply.", time: "35 min ago", location: "Wayanad, Kerala" },
  { id: 5, agency: "Indian Red Cross", color: "#F97316", avatar: "RC", message: "Distribution of 15,000 food packets completed in Odisha relief camps. Water situation improving.", time: "45 min ago", location: "Bhubaneswar, Odisha" },
  { id: 6, agency: "SDMA", color: "#8B5CF6", avatar: "SD", message: "Assessing structural damage in Gangtok following M5.4 earthquake. 47 buildings flagged for inspection.", time: "1h ago", location: "Gangtok, Sikkim" },
  { id: 7, agency: "NGO Relief India", color: "#EAB308", avatar: "NR", message: "Volunteer teams mobilized in Rajasthan heatwave zones. Distributing ORS packets and water.", time: "1h 20m ago", location: "Jodhpur, Rajasthan" },
  { id: 8, agency: "Police", color: "#64748B", avatar: "PO", message: "Traffic diversion in place near Kolkata NH-12. Post-hailstorm debris clearance 80% complete.", time: "2h ago", location: "Kolkata, WB" },
];

const RSS_FEEDS = [
  { url: "https://feeds.feedburner.com/ndtvnews-india-news", source: "NDTV" },
  { url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", source: "Times of India" },
  { url: "https://www.thehindu.com/news/national/feeder/default.rss", source: "The Hindu" },
  { url: "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml", source: "Hindustan Times" },
];

async function fetchSingleFeed(feedUrl, source) {
  try {
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&count=5`);
    const data = await res.json();
    if (data.items && data.items.length > 0) {
      return data.items.map((item, i) => ({
        id: `${source}-${i}-${Date.now()}`,
        headline: item.title?.trim() || "Untitled",
        desc: (item.description || item.content || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) + "...",
        source, time: item.pubDate ? new Date(item.pubDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Recently",
        link: item.link || "#", trust: null, tags: [], status: "pending", aiReason: null,
      }));
    }
  } catch (e) { console.warn(`rss2json failed for ${source}`); }
  try {
    const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`);
    const json = await res.json();
    const doc = new DOMParser().parseFromString(json.contents, "text/xml");
    const items = Array.from(doc.querySelectorAll("item")).slice(0, 5);
    if (items.length > 0) return items.map((item, i) => ({
      id: `${source}-${i}-${Date.now()}`,
      headline: item.querySelector("title")?.textContent?.trim() || "Untitled",
      desc: (item.querySelector("description")?.textContent || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) + "...",
      source, time: "Recently", link: item.querySelector("link")?.textContent || "#",
      trust: null, tags: [], status: "pending", aiReason: null,
    }));
  } catch (e) { console.warn(`allorigins failed for ${source}`); }
  return [];
}

async function fetchRSSNews() {
  const results = await Promise.allSettled(RSS_FEEDS.map(f => fetchSingleFeed(f.url, f.source)));
  return results.filter(r => r.status === "fulfilled").flatMap(r => r.value);
}

async function verifyWithGemini(headline, desc, source) {
  const prompt = `You are a disaster news fact-checker for India. Analyze this news and respond ONLY with a JSON object, no markdown.
Headline: "${headline}"
Description: "${desc}"
Source: "${source}"
Return: {"trust_score":<0-100>,"verdict":"<Verified|Unverified|Suspicious>","reason":"<one sentence>","tags":["<tag1>","<tag2>"]}
Tags from: "Official source","Multi-source confirmed","Geo-matched","Single source","Bot detected","Sensational language","Credible report","Unverified claim"`;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 512 } }),
  });
  if (!res.ok) { const e = await res.json(); throw new Error(e?.error?.message || "Gemini failed"); }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const match = text.replace(/```json|```/gi, "").trim().match(/\{[\s\S]*\}/);
  if (!match) throw new Error("No JSON in response");
  return JSON.parse(match[0]);
}

// ─── RESPONSIVE HOOK ──────────────────────────────────────────────────────────
function useBreakpoint() {
  const [bp, setBp] = useState({ isMobile: false, isTablet: false, isDesktop: true, width: 1200 });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setBp({ isMobile: w < 640, isTablet: w >= 640 && w < 1024, isDesktop: w >= 1024, width: w });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return bp;
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Toast({ toasts, remove }) {
  return (
    <div style={{ position: "fixed", top: 16, right: 16, left: 16, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding: "12px 16px", borderRadius: 10, maxWidth: 380, marginLeft: "auto", width: "100%",
          background: t.type === "success" ? "#F0FDF4" : t.type === "error" ? "#FEF2F2" : "#FFFBEB",
          border: `1px solid ${t.type === "success" ? "#22C55E" : t.type === "error" ? "#EF4444" : "#F97316"}40`,
          color: t.type === "success" ? "#16A34A" : t.type === "error" ? "#DC2626" : "#D97706",
          fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 10,
          boxShadow: T.shadowLg, pointerEvents: "all",
        }}>
          <span>{t.type === "success" ? "✅" : t.type === "error" ? "❌" : "⚠️"}</span>
          <span style={{ flex: 1 }}>{t.message}</span>
          <button onClick={() => remove(t.id)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontSize: 18, lineHeight: 1 }}>×</button>
        </div>
      ))}
    </div>
  );
}

function SeverityBadge({ severity }) {
  const map = { Critical: [T.red, "#FEF2F2"], High: [T.orange, "#FFF7ED"], Medium: [T.yellow, "#FEFCE8"], Low: [T.green, "#F0FDF4"] };
  const [color, bg] = map[severity] || [T.textMuted, T.bg];
  return <span style={{ background: bg, color, border: `1px solid ${color}30`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{severity}</span>;
}

function StatusBadge({ status }) {
  const map = { Active: [T.red, "#FEF2F2"], Resolved: [T.green, "#F0FDF4"], Investigating: [T.accent, "#EFF6FF"], Available: [T.green, "#F0FDF4"], Deployed: [T.accent, "#EFF6FF"], Maintenance: [T.yellow, "#FEFCE8"], "Critical Need": [T.red, "#FEF2F2"] };
  const [color, bg] = map[status] || [T.textMuted, T.bg];
  return <span style={{ background: bg, color, border: `1px solid ${color}30`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{status}</span>;
}

function Card({ children, style = {}, ...props }) {
  return (
    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 14, boxShadow: T.shadow, ...style }} {...props}>
      {children}
    </div>
  );
}

function StatCard({ icon, label, value, color, sub }) {
  return (
    <Card style={{ padding: "16px 20px", flex: "1 1 140px", minWidth: 0, transition: "box-shadow 0.2s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ color: T.textSecondary, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>{label}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: T.text, lineHeight: 1 }}>{value}</div>
          {sub && <div style={{ color: T.textMuted, fontSize: 11, marginTop: 4 }}>{sub}</div>}
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
      </div>
      <div style={{ marginTop: 12, height: 3, borderRadius: 2, background: T.border }}>
        <div style={{ width: "60%", height: "100%", borderRadius: 2, background: color }} />
      </div>
    </Card>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ incidents, addToast, sosActive, setSosActive }) {
  const { isMobile, isTablet } = useBreakpoint();
  const active = incidents.filter(i => i.status === "Active").length;
  const critical = incidents.filter(i => i.severity === "Critical");
  const resolved = incidents.filter(i => i.status === "Resolved").length;

  return (
    <div style={{ padding: isMobile ? "16px" : "24px 28px" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0 }}>National Incident Monitoring Dashboard</h1>
        <p style={{ color: T.textSecondary, fontSize: 13, marginTop: 4 }}>Real-Time Disaster Control Center</p>
      </div>

      {critical.length > 0 && (
        <div style={{ background: "#FEF2F2", border: `1px solid ${T.red}30`, borderLeft: `4px solid ${T.red}`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 10 }}>
          <span style={{ fontSize: 16, flexShrink: 0 }}>🚨</span>
          <span style={{ color: T.red, fontWeight: 700, fontSize: 12, lineHeight: 1.5 }}>CRITICAL ALERTS ACTIVE — {critical.map(c => c.title).join(" • ")}</span>
        </div>
      )}

      {/* Stats Grid — wraps on mobile */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <StatCard icon="🚨" label="Active Incidents" value={active} color={T.red} sub={`${critical.length} critical`} />
        <StatCard icon="✅" label="Resolved" value={resolved} color={T.green} sub="last 24 hours" />
        <StatCard icon="🚁" label="Resources" value="38" color={T.accent} sub="6 states" />
        <StatCard icon="🏛️" label="Agencies" value="6" color={T.purple} sub="all active" />
      </div>

      {/* Main content stacks on mobile */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <Card style={{ flex: "2 1 300px", padding: isMobile ? 14 : 20, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontWeight: 700, color: T.text, fontSize: 14 }}>🔴 Live Incident Feed</div>
            <span style={{ background: "#FEF2F2", color: T.red, border: `1px solid ${T.red}30`, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>LIVE</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 360, overflowY: "auto" }}>
            {incidents.slice(0, 7).map(inc => (
              <div key={inc.id} style={{ padding: "10px 12px", background: T.bg, borderRadius: 10, border: `1px solid ${T.border}`, borderLeft: `3px solid ${inc.severity === "Critical" ? T.red : inc.severity === "High" ? T.orange : inc.severity === "Medium" ? T.yellow : T.green}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: T.text, fontSize: 12, fontWeight: 600, flex: 1, lineHeight: 1.4 }}>{inc.title}</span>
                  <SeverityBadge severity={inc.severity} />
                </div>
                <div style={{ color: T.textSecondary, fontSize: 11, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <span>📍 {inc.city}</span>
                  <span>🏛️ {inc.agency}</span>
                  <StatusBadge status={inc.status} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right column — full width on mobile */}
        <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <Card style={{ padding: isMobile ? 14 : 20 }}>
            <div style={{ fontWeight: 700, color: T.text, fontSize: 14, marginBottom: 12 }}>⚡ Real-time Alerts</div>
            {[
              { msg: "Kerala flash flood escalating — air rescue needed", color: T.red, time: "2m ago" },
              { msg: "Mumbai fire: structural collapse risk detected", color: T.red, time: "8m ago" },
              { msg: "Kedarnath road partially cleared by Army", color: T.orange, time: "15m ago" },
              { msg: "Odisha cyclone: 47 relief camps operational", color: T.accent, time: "32m ago" },
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: i < 3 ? `1px solid ${T.border}` : "none" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, marginTop: 4, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: T.text, fontSize: 12, fontWeight: 500, lineHeight: 1.4 }}>{a.msg}</div>
                  <div style={{ color: T.textMuted, fontSize: 10, marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </Card>

          <Card style={{ padding: isMobile ? 14 : 20 }}>
            <div style={{ fontWeight: 700, color: T.text, fontSize: 14, marginBottom: 12 }}>🏛️ Agency Status</div>
            {[["NDMA", T.accent], ["Indian Army", T.primary], ["Fire Brigade", T.red], ["Medical Corps", T.green], ["Red Cross", T.orange], ["SDMA", T.purple]].map(([name, color]) => (
              <div key={name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${T.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.green }} />
                  <span style={{ color: T.text, fontSize: 12, fontWeight: 600 }}>{name}</span>
                </div>
                <span style={{ background: "#F0FDF4", color: T.green, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>ONLINE</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── INCIDENT MAP ─────────────────────────────────────────────────────────────
function FlyToMarker({ incident }) {
  const map = useMap();
  useEffect(() => { if (incident?.lat && incident?.lng) map.flyTo([incident.lat, incident.lng], 7, { duration: 1 }); }, [incident, map]);
  return null;
}

function IncidentMap({ incidents }) {
  const { isMobile } = useBreakpoint();
  const [filter, setFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [listOpen, setListOpen] = useState(false);
  const sevColor = { Critical: T.red, High: T.orange, Medium: T.yellow, Low: T.green };
  const filtered = incidents.filter(i => (filter === "All" || i.severity === filter) && (typeFilter === "All" || i.type === typeFilter));

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px" }}>
      <style>{`
        .leaflet-container { background: #EFF6FF !important; }
        .leaflet-popup-content-wrapper { background: #fff !important; border: 1px solid ${T.border} !important; border-radius: 12px !important; box-shadow: ${T.shadowLg} !important; max-width: 240px !important; }
        .leaflet-popup-tip { background: #fff !important; }
        .leaflet-popup-close-button { color: ${T.textSecondary} !important; }
        .leaflet-control-zoom a { background: #fff !important; color: ${T.primary} !important; border-color: ${T.border} !important; }
      `}</style>

      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0 }}>Incident Map</h1>
          <p style={{ color: T.textSecondary, fontSize: 13, marginTop: 4 }}>Live incidents across India</p>
        </div>
        {/* Filters scrollable on mobile */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", overflowX: "auto" }}>
          {["All", "Critical", "High", "Medium", "Low"].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: "5px 12px", borderRadius: 20, border: `1px solid ${filter === s ? (sevColor[s] || T.accent) : T.border}`,
              background: filter === s ? (sevColor[s] || T.accent) + "15" : T.bgCard,
              color: filter === s ? (sevColor[s] || T.accent) : T.textSecondary,
              cursor: "pointer", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap"
            }}>{s}</button>
          ))}
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
            style={{ background: T.bgCard, border: `1px solid ${T.border}`, color: T.text, borderRadius: 8, padding: "5px 10px", fontSize: 11 }}>
            {["All", "Flood", "Earthquake", "Fire", "Cyclone", "Landslide", "Other"].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        {Object.entries(sevColor).map(([sev, color]) => (
          <div key={sev} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
            <span style={{ color: T.textSecondary, fontSize: 11 }}>{sev}</span>
          </div>
        ))}
      </div>

      {/* On mobile: map full width, list below as collapsible */}
      <div style={{ display: "flex", gap: 16, flexDirection: isMobile ? "column" : "row" }}>
        <div style={{ flex: 1, borderRadius: 14, overflow: "hidden", border: `1px solid ${T.border}`, height: isMobile ? 340 : 540, boxShadow: T.shadow }}>
          <MapContainer center={[20.5937, 78.9629]} zoom={isMobile ? 4 : 5} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
            <FlyToMarker incident={selected} />
            {filtered.map(inc => inc.lat && inc.lng ? (
              <CircleMarker key={inc.id} center={[inc.lat, inc.lng]}
                radius={inc.severity === "Critical" ? 16 : inc.severity === "High" ? 13 : inc.severity === "Medium" ? 10 : 8}
                pathOptions={{ color: sevColor[inc.severity] || T.accent, fillColor: sevColor[inc.severity] || T.accent, fillOpacity: 0.7, weight: 2 }}
                eventHandlers={{ click: () => setSelected(inc) }}>
                <Popup>
                  <div style={{ minWidth: 180 }}>
                    <div style={{ fontWeight: 800, color: T.text, fontSize: 13, marginBottom: 6 }}>{inc.title}</div>
                    <div style={{ display: "flex", gap: 6, marginBottom: 6, flexWrap: "wrap" }}><SeverityBadge severity={inc.severity} /><StatusBadge status={inc.status} /></div>
                    <div style={{ color: T.textSecondary, fontSize: 12, lineHeight: 1.8 }}>
                      <div>📍 {inc.city}</div><div>🔥 {inc.type}</div><div>🏛️ {inc.agency}</div>
                      {inc.description && <div style={{ marginTop: 6, color: T.text, borderTop: `1px solid ${T.border}`, paddingTop: 6 }}>{inc.description}</div>}
                      {inc.affected > 0 && <div style={{ marginTop: 4, color: T.orange, fontWeight: 700 }}>👥 {inc.affected.toLocaleString()} affected</div>}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ) : null)}
          </MapContainer>
        </div>

        {/* Incident list: sidebar on desktop, collapsible on mobile */}
        {isMobile ? (
          <div>
            <button onClick={() => setListOpen(o => !o)} style={{ width: "100%", padding: "10px 14px", background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, color: T.text, fontSize: 13, fontWeight: 700, cursor: "pointer", textAlign: "left", display: "flex", justifyContent: "space-between" }}>
              <span>Incidents ({filtered.length})</span>
              <span>{listOpen ? "▲" : "▼"}</span>
            </button>
            {listOpen && (
              <Card style={{ marginTop: 8, padding: 12, maxHeight: 300, overflowY: "auto" }}>
                {filtered.map(inc => (
                  <div key={inc.id} onClick={() => { setSelected(inc); setListOpen(false); }} style={{
                    padding: "10px 12px", borderRadius: 10, marginBottom: 8, cursor: "pointer",
                    background: selected?.id === inc.id ? T.accent + "10" : T.bg,
                    border: `1px solid ${selected?.id === inc.id ? T.accent + "60" : T.border}`,
                    borderLeft: `3px solid ${sevColor[inc.severity] || T.accent}`
                  }}>
                    <div style={{ fontWeight: 600, color: T.text, fontSize: 12, marginBottom: 4 }}>{inc.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: T.textMuted, fontSize: 10 }}>📍 {inc.city.split(",")[0]}</span>
                      <span style={{ color: sevColor[inc.severity], fontSize: 10, fontWeight: 700 }}>{inc.severity}</span>
                    </div>
                  </div>
                ))}
              </Card>
            )}
          </div>
        ) : (
          <Card style={{ width: 240, padding: 14, overflowY: "auto", maxHeight: 540, flexShrink: 0 }}>
            <div style={{ fontWeight: 700, color: T.text, marginBottom: 10, fontSize: 13 }}>
              Incidents <span style={{ background: T.accent + "15", color: T.accent, borderRadius: 20, padding: "1px 8px", fontSize: 11 }}>{filtered.length}</span>
            </div>
            {filtered.map(inc => (
              <div key={inc.id} onClick={() => setSelected(inc)} style={{
                padding: "10px 12px", borderRadius: 10, marginBottom: 8, cursor: "pointer",
                background: selected?.id === inc.id ? T.accent + "10" : T.bg,
                border: `1px solid ${selected?.id === inc.id ? T.accent + "60" : T.border}`,
                borderLeft: `3px solid ${sevColor[inc.severity] || T.accent}`, transition: "all 0.2s"
              }}>
                <div style={{ fontWeight: 600, color: T.text, fontSize: 12, marginBottom: 4 }}>{inc.title}</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: T.textMuted, fontSize: 10 }}>📍 {inc.city.split(",")[0]}</span>
                  <span style={{ color: sevColor[inc.severity], fontSize: 10, fontWeight: 700 }}>{inc.severity}</span>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}

// ─── REPORT INCIDENT ──────────────────────────────────────────────────────────
function ReportIncident({ incidents, setIncidents, addToast }) {
  const { isMobile } = useBreakpoint();
  const [form, setForm] = useState({ title: "", type: "Flood", severity: "Medium", location: "", desc: "", agency: "NDMA" });
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [submitted, setSubmitted] = useState([]);
  const [dbLoading, setDbLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      setDbLoading(true);
      try {
        const { data, error } = await supabase.from("incidents").select("*").order("time", { ascending: false });
        if (error) throw error;
        if (data) setSubmitted(data.map(r => ({ id: r.id, incId: r.inc_id, title: r.title, type: r.type, severity: r.severity, city: r.city, agency: r.agency, status: r.status, time: r.time, description: r.description, photo: r.photo })));
      } catch (e) { addToast("Could not load reports from database.", "error"); }
      setDbLoading(false);
    };
    fetchReports();
  }, []);

  const submit = async () => {
    if (!form.title || !form.location) { addToast("Please fill in all required fields.", "warning"); return; }
    setLoading(true);
    try {
      const incId = "INC-" + Date.now().toString().slice(-4);
      const payload = { inc_id: incId, title: form.title, type: form.type, severity: form.severity, city: form.location, agency: form.agency, status: "Investigating", description: form.desc, photo: uploadedFile || null, time: new Date().toISOString() };
      const { data, error } = await supabase.from("incidents").insert([payload]).select().single();
      if (error) throw error;
      const newInc = { id: data.id, incId: data.inc_id, title: data.title, type: data.type, severity: data.severity, city: data.city, agency: data.agency, status: data.status, time: data.time, description: data.description, photo: data.photo };
      setIncidents(prev => [newInc, ...prev]);
      setSubmitted(prev => [newInc, ...prev]);
      addToast("✅ Incident saved! ID: " + incId, "success");
      setForm({ title: "", type: "Flood", severity: "Medium", location: "", desc: "", agency: "NDMA" });
      setUploadedFile(null);
    } catch (e) { addToast("❌ Failed to save: " + e.message, "error"); }
    setLoading(false);
  };

  const clearAll = async () => {
    if (window.confirm("Delete ALL reports from the database?")) {
      try {
        const { error } = await supabase.from("incidents").delete().neq("id", 0);
        if (error) throw error;
        setSubmitted([]);
        addToast("All reports deleted.", "warning");
      } catch (e) { addToast("Failed to delete: " + e.message, "error"); }
    }
  };

  const sevColor = { Critical: T.red, High: T.orange, Medium: T.yellow, Low: T.green };
  const typeIcon = { Flood: "🌊", Earthquake: "🌍", Fire: "🔥", Cyclone: "🌀", Landslide: "⛰️", Other: "⚠️" };
  const inputStyle = { width: "100%", marginTop: 6, background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, padding: "10px 14px", color: T.text, fontSize: 14, boxSizing: "border-box", outline: "none", fontFamily: "inherit" };

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px", maxWidth: 960 }}>
      <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0, marginBottom: 6 }}>Report Incident</h1>
      <p style={{ color: T.textSecondary, fontSize: 13, marginBottom: 20 }}>Submit a new disaster or emergency incident for immediate coordination</p>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <Card style={{ flex: "1 1 300px", padding: isMobile ? 16 : 28, minWidth: 0 }}>
          <div style={{ fontWeight: 700, color: T.text, fontSize: 15, marginBottom: 18 }}>📋 Incident Details</div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 16 }}>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Incident Title *</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Flash flood in Yamuna floodplains" style={inputStyle} />
            </div>
            <div>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Incident Type</label>
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={inputStyle}>
                {["Flood", "Earthquake", "Fire", "Cyclone", "Landslide", "Other"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Reporting Agency</label>
              <select value={form.agency} onChange={e => setForm({ ...form, agency: e.target.value })} style={inputStyle}>
                {["NDMA", "SDMA", "Fire Brigade", "Indian Army", "Indian Red Cross", "NGO Relief India", "Medical Corps", "Police"].map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Severity Level</label>
              <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                {[["Low", T.green], ["Medium", T.yellow], ["High", T.orange], ["Critical", T.red]].map(([s, c]) => (
                  <label key={s} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", padding: "7px 12px", borderRadius: 8, border: `1px solid ${form.severity === s ? c : T.border}`, background: form.severity === s ? c + "15" : T.bg, flex: "1 1 auto" }}>
                    <input type="radio" name="severity" value={s} checked={form.severity === s} onChange={e => setForm({ ...form, severity: e.target.value })} style={{ accentColor: c }} />
                    <span style={{ color: form.severity === s ? c : T.textSecondary, fontWeight: 700, fontSize: 12 }}>{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Location *</label>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, State" style={{ ...inputStyle, marginTop: 0 }} />
                <button onClick={() => setForm({ ...form, location: "Meerut, Uttar Pradesh" })}
                  style={{ padding: "10px 12px", background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, color: T.accent, cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0 }}>📍 Locate</button>
              </div>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Description</label>
              <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} rows={3} placeholder="Provide detailed information..." style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ color: T.textSecondary, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8 }}>Photo Evidence</label>
              <div onDragOver={e => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)}
                onDrop={e => { e.preventDefault(); setDragging(false); setUploadedFile(e.dataTransfer.files[0]?.name || "photo.jpg"); }}
                onClick={() => setUploadedFile("incident_photo.jpg")}
                style={{ marginTop: 6, border: `2px dashed ${dragging ? T.accent : T.border}`, borderRadius: 10, padding: "18px", textAlign: "center", cursor: "pointer", background: dragging ? T.accent + "08" : T.bg }}>
                {uploadedFile ? <div style={{ color: T.green, fontWeight: 600 }}>✅ {uploadedFile}</div> : <><div style={{ fontSize: 20 }}>📁</div><div style={{ color: T.textMuted, fontSize: 12, marginTop: 4 }}>Drag & drop or click to upload</div></>}
              </div>
            </div>
          </div>
          <button onClick={submit} disabled={loading} style={{
            marginTop: 20, width: "100%", padding: "13px", borderRadius: 10,
            background: loading ? T.borderStrong : T.red, border: "none",
            color: "#fff", fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          }}>
            {loading ? "⟳ Submitting..." : "🚨 Submit Incident Report"}
          </button>
        </Card>

        {/* Submitted Reports */}
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontWeight: 700, color: T.text, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
              📋 Submitted Reports
              <span style={{ background: T.accent + "15", color: T.accent, borderRadius: 20, padding: "2px 10px", fontSize: 11 }}>{submitted.length}</span>
            </div>
            {submitted.length > 0 && (
              <button onClick={clearAll} style={{ padding: "4px 10px", background: "#FEF2F2", border: `1px solid ${T.red}30`, borderRadius: 6, color: T.red, cursor: "pointer", fontSize: 11, fontWeight: 600 }}>🗑️ Clear</button>
            )}
          </div>
          <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 10 }}>💾 Saved to Supabase — persists after refresh</div>

          {dbLoading ? (
            <Card style={{ padding: 32, textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>⟳</div>
              <div style={{ color: T.textSecondary, fontSize: 13 }}>Loading from database...</div>
            </Card>
          ) : submitted.length === 0 ? (
            <Card style={{ padding: 32, textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>📭</div>
              <div style={{ color: T.textSecondary, fontSize: 13 }}>No reports in database yet.</div>
            </Card>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 580, overflowY: "auto" }}>
              {submitted.map(inc => (
                <Card key={inc.id} style={{ padding: 14, borderLeft: `3px solid ${sevColor[inc.severity] || T.accent}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 8 }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 14 }}>{typeIcon[inc.type] || "⚠️"}</span>
                        <span style={{ color: T.text, fontWeight: 700, fontSize: 12 }}>{inc.title}</span>
                      </div>
                      <span style={{ color: T.accent, fontSize: 11, fontFamily: "monospace", fontWeight: 700 }}>{inc.incId}</span>
                    </div>
                    <SeverityBadge severity={inc.severity} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
                    {[["📍 Location", inc.city], ["🏛️ Agency", inc.agency], ["🔥 Type", inc.type], ["🕐 Time", new Date(inc.time).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })]].map(([l, v]) => (
                      <div key={l} style={{ background: T.bg, borderRadius: 6, padding: "6px 8px" }}>
                        <div style={{ color: T.textMuted, fontSize: 10 }}>{l}</div>
                        <div style={{ color: T.text, fontSize: 11, fontWeight: 600 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {inc.description && <div style={{ color: T.textSecondary, fontSize: 12, lineHeight: 1.5, borderTop: `1px solid ${T.border}`, paddingTop: 8 }}>{inc.description}</div>}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, flexWrap: "wrap", gap: 6 }}>
                    {inc.photo ? <span style={{ color: T.green, fontSize: 11 }}>📸 {inc.photo}</span> : <span style={{ color: T.textMuted, fontSize: 11 }}>No photo</span>}
                    <StatusBadge status={inc.status} />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── NEWS VERIFICATION ────────────────────────────────────────────────────────
function TrustCircle({ score }) {
  const color = score >= 80 ? T.green : score >= 40 ? T.yellow : T.red;
  const r = 22, circ = 2 * Math.PI * r;
  return (
    <svg width="52" height="52" style={{ flexShrink: 0 }}>
      <circle cx="26" cy="26" r={r} fill="none" stroke={T.border} strokeWidth="4" />
      <circle cx="26" cy="26" r={r} fill="none" stroke={color} strokeWidth="4"
        strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ}
        strokeLinecap="round" transform="rotate(-90 26 26)" />
      <text x="26" y="31" textAnchor="middle" fill={color} fontSize="11" fontWeight="800">{score}%</text>
    </svg>
  );
}

function NewsVerification({ addToast }) {
  const { isMobile } = useBreakpoint();
  const [tab, setTab] = useState("All");
  const [news, setNews] = useState(NEWS);
  const [rssLoading, setRssLoading] = useState(false);
  const [verifyingId, setVerifyingId] = useState(null);
  const [verifyingAll, setVerifyingAll] = useState(false);
  const [verifyProgress, setVerifyProgress] = useState({ done: 0, total: 0 });
  const [rssLoaded, setRssLoaded] = useState(false);
  const tabs = ["All", "Verified", "Unverified", "Flagged", "Pending"];
  const filtered = news.filter(n => tab === "All" || n.status === tab.toLowerCase());
  const pendingCount = news.filter(n => n.status === "pending").length;

  const loadRSSNews = async () => {
    setRssLoading(true);
    addToast("Fetching live news from RSS feeds...", "warning");
    try {
      const articles = await fetchRSSNews();
      if (articles.length === 0) { addToast("No articles fetched. Try again.", "warning"); }
      else { setNews(prev => [...articles, ...prev]); setRssLoaded(true); addToast(`✅ Loaded ${articles.length} live articles!`, "success"); }
    } catch (e) { addToast("Failed to fetch RSS news.", "error"); }
    setRssLoading(false);
  };

  const verifyAllWithAI = async () => {
    const pending = news.filter(n => n.status === "pending");
    if (pending.length === 0) { addToast("No pending articles to verify.", "warning"); return; }
    setVerifyingAll(true); setVerifyProgress({ done: 0, total: pending.length });
    for (let i = 0; i < pending.length; i++) {
      const article = pending[i];
      try {
        const result = await verifyWithGemini(article.headline, article.desc, article.source);
        const status = result.verdict === "Verified" ? "verified" : result.verdict === "Suspicious" ? "flagged" : "unverified";
        setNews(prev => prev.map(n => n.id === article.id ? { ...n, trust: result.trust_score, tags: result.tags || [], status, aiReason: result.reason } : n));
        setVerifyProgress({ done: i + 1, total: pending.length });
        await new Promise(r => setTimeout(r, 800));
      } catch (e) {
        setNews(prev => prev.map(n => n.id === article.id ? { ...n, status: "unverified", trust: 50, aiReason: "AI analysis failed." } : n));
        setVerifyProgress({ done: i + 1, total: pending.length });
      }
    }
    setVerifyingAll(false); setVerifyProgress({ done: 0, total: 0 });
    addToast("✅ AI verification complete!", "success");
  };

  const verifyWithAI = async (id) => {
    const article = news.find(n => n.id === id); if (!article) return;
    setVerifyingId(id);
    try {
      const result = await verifyWithGemini(article.headline, article.desc, article.source);
      const status = result.verdict === "Verified" ? "verified" : result.verdict === "Suspicious" ? "flagged" : "unverified";
      setNews(prev => prev.map(n => n.id === id ? { ...n, trust: result.trust_score, tags: result.tags || [], status, aiReason: result.reason } : n));
      addToast(`✅ ${result.verdict} (${result.trust_score}% trust)`, status === "verified" ? "success" : "warning");
    } catch (e) { addToast("Gemini API error: " + e.message, "error"); }
    setVerifyingId(null);
  };

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0 }}>News Verification</h1>
          <p style={{ color: T.textSecondary, fontSize: 13, marginTop: 4 }}>AI-powered trust scoring using Google Gemini</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={loadRSSNews} disabled={rssLoading || verifyingAll} style={{ padding: "8px 14px", background: rssLoading ? T.bg : T.primary, border: `1px solid ${T.border}`, borderRadius: 9, color: rssLoading ? T.textSecondary : "#fff", fontWeight: 700, cursor: (rssLoading || verifyingAll) ? "not-allowed" : "pointer", fontSize: 12 }}>
            {rssLoading ? "⟳ Fetching..." : rssLoaded ? "🔄 Refresh" : "📡 Load Live News"}
          </button>
          <button onClick={verifyAllWithAI} disabled={verifyingAll || rssLoading || pendingCount === 0} style={{ padding: "8px 14px", background: pendingCount === 0 ? T.bg : T.accent, border: `1px solid ${T.border}`, borderRadius: 9, color: pendingCount === 0 ? T.textMuted : "#fff", fontWeight: 700, cursor: (verifyingAll || pendingCount === 0) ? "not-allowed" : "pointer", fontSize: 12 }}>
            {verifyingAll ? `⟳ ${verifyProgress.done}/${verifyProgress.total}...` : `🤖 Verify All ${pendingCount > 0 ? `(${pendingCount})` : ""}`}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        {[["Total", news.length, T.accent], ["Verified", news.filter(n => n.status === "verified").length, T.green], ["Flagged", news.filter(n => n.status === "flagged").length, T.red], ["Pending", pendingCount, T.yellow]].map(([l, v, c]) => (
          <div key={l} style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 16px", display: "flex", gap: 8, alignItems: "center", boxShadow: T.shadow, flex: "1 1 80px" }}>
            <span style={{ color: c, fontWeight: 800, fontSize: 20 }}>{v}</span>
            <span style={{ color: T.textSecondary, fontSize: 12 }}>{l}</span>
          </div>
        ))}
      </div>

      {verifyingAll && (
        <Card style={{ padding: "12px 16px", marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: T.accent, fontWeight: 700, fontSize: 13 }}>🤖 Gemini AI analyzing articles...</span>
            <span style={{ color: T.accent, fontWeight: 800 }}>{verifyProgress.done}/{verifyProgress.total}</span>
          </div>
          <div style={{ background: T.bg, borderRadius: 4, height: 6 }}>
            <div style={{ width: verifyProgress.total > 0 ? `${(verifyProgress.done / verifyProgress.total) * 100}%` : "0%", height: "100%", borderRadius: 4, background: T.accent, transition: "width 0.5s" }} />
          </div>
        </Card>
      )}

      {/* Tabs — scrollable */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${tab === t ? T.accent : T.border}`, background: tab === t ? T.accent + "15" : T.bgCard, color: tab === t ? T.accent : T.textSecondary, cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{t}</button>
        ))}
      </div>

      {/* News Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${isMobile ? "100%" : "320px"}, 1fr))`, gap: 14 }}>
        {filtered.map(n => {
          const trustColor = n.trust === null ? T.textMuted : n.trust >= 80 ? T.green : n.trust >= 40 ? T.yellow : T.red;
          const badge = n.trust === null ? "🔍 NOT ANALYZED" : n.trust >= 80 ? "✅ VERIFIED" : n.trust >= 40 ? "⚠️ UNVERIFIED" : "❌ SUSPICIOUS";
          const isVerifying = verifyingId === n.id;
          return (
            <Card key={n.id} style={{ padding: 16, borderTop: `3px solid ${trustColor}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: T.text, fontSize: 13, lineHeight: 1.5, marginBottom: 4 }}>{n.headline}</div>
                  <div style={{ color: T.textMuted, fontSize: 11 }}>{n.source} · {n.time}</div>
                </div>
                {n.trust !== null ? <TrustCircle score={n.trust} /> : <div style={{ width: 52, height: 52, borderRadius: "50%", border: `3px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: T.textMuted, fontSize: 10, flexShrink: 0 }}>N/A</div>}
              </div>
              <p style={{ color: T.textSecondary, fontSize: 12, lineHeight: 1.6, margin: "0 0 10px" }}>{n.desc}</p>
              {n.aiReason && (
                <div style={{ background: T.accent + "08", border: `1px solid ${T.accent}20`, borderRadius: 8, padding: "8px 12px", marginBottom: 10 }}>
                  <div style={{ color: T.accent, fontSize: 10, fontWeight: 700, marginBottom: 3 }}>🤖 GEMINI AI ANALYSIS</div>
                  <div style={{ color: T.text, fontSize: 12, lineHeight: 1.5 }}>{n.aiReason}</div>
                </div>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
                <span style={{ background: trustColor + "15", color: trustColor, border: `1px solid ${trustColor}30`, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 700 }}>{badge}</span>
                {n.tags.map(t => <span key={t} style={{ background: T.bg, color: T.textSecondary, border: `1px solid ${T.border}`, borderRadius: 20, padding: "2px 8px", fontSize: 10 }}>{t}</span>)}
              </div>
              {/* Buttons stack on mobile */}
              <div style={{ display: "flex", gap: 6, flexWrap: isMobile ? "wrap" : "nowrap" }}>
                <button onClick={() => verifyWithAI(n.id)} disabled={isVerifying} style={{ flex: 2, minWidth: isMobile ? "100%" : 0, padding: "8px", background: isVerifying ? T.bg : T.accent + "15", border: `1px solid ${T.accent}40`, borderRadius: 8, color: T.accent, cursor: isVerifying ? "not-allowed" : "pointer", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  {isVerifying ? "⟳ Analyzing..." : "🤖 Verify with AI"}
                </button>
                <button onClick={() => setNews(prev => prev.map(nx => nx.id === n.id ? { ...nx, status: "verified", trust: Math.min((nx.trust || 50) + 20, 98) } : nx))} style={{ flex: 1, padding: "8px", background: "#F0FDF4", border: `1px solid ${T.green}40`, borderRadius: 8, color: T.green, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>✅ Valid</button>
                <button onClick={() => setNews(prev => prev.map(nx => nx.id === n.id ? { ...nx, status: "flagged", trust: Math.max((nx.trust || 50) - 20, 5) } : nx))} style={{ flex: 1, padding: "8px", background: "#FEF2F2", border: `1px solid ${T.red}40`, borderRadius: 8, color: T.red, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>❌ Flag</button>
              </div>
              {n.link && <a href={n.link} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginTop: 8, color: T.accent, fontSize: 11, textDecoration: "none", textAlign: "right" }}>Read full article ↗</a>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── RESOURCE TRACKER ─────────────────────────────────────────────────────────
function ResourceTracker({ addToast }) {
  const { isMobile } = useBreakpoint();
  const [tab, setTab] = useState("ambulances");
  const [resources, setResources] = useState(RESOURCES);
  const tabs = [["ambulances", "🚑 Ambulances"], ["camps", "⛺ Camps"], ["personnel", "👥 Personnel"], ["supplies", "📦 Supplies"]];
  const allRes = Object.values(resources).flat();
  const deployed = allRes.filter(r => r.status === "Deployed").length;
  const available = allRes.filter(r => r.status === "Available").length;
  const critical = allRes.filter(r => r.status === "Critical Need").length;
  const utilization = Math.round((deployed / allRes.length) * 100);

  const toggle = (tab, id) => {
    setResources(prev => ({ ...prev, [tab]: prev[tab].map(r => r.id === id ? { ...r, status: r.status === "Available" ? "Deployed" : "Available" } : r) }));
    addToast("Resource status updated.", "success");
  };

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px" }}>
      <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0, marginBottom: 16 }}>Resource Tracker</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        {[["Total", allRes.length, T.accent], ["Deployed", deployed, T.primary], ["Available", available, T.green], ["Critical", critical, T.red]].map(([l, v, c]) => (
          <Card key={l} style={{ padding: "14px 18px", flex: "1 1 100px", minWidth: 0 }}>
            <div style={{ color: T.textSecondary, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: c }}>{v}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding: "12px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: T.text, fontWeight: 700, fontSize: 13 }}>Overall Resource Utilization</span>
          <span style={{ color: T.accent, fontWeight: 800 }}>{utilization}%</span>
        </div>
        <div style={{ background: T.bg, borderRadius: 4, height: 8 }}>
          <div style={{ width: utilization + "%", height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${T.accent}, ${T.orange})` }} />
        </div>
      </Card>

      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
        {tabs.map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${tab === key ? T.accent : T.border}`, background: tab === key ? T.accent + "15" : T.bgCard, color: tab === key ? T.accent : T.textSecondary, cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{label}</button>
        ))}
      </div>

      {/* Table scrollable on mobile */}
      <Card style={{ overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isMobile ? 500 : "auto" }}>
            <thead>
              <tr style={{ background: T.bg }}>
                {["ID", "Name", "Location", "Status", "Assigned To", "Action"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, textAlign: "left", borderBottom: `1px solid ${T.border}`, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resources[tab].map((r, i) => (
                <tr key={r.id} style={{ borderBottom: `1px solid ${T.border}`, background: i % 2 === 0 ? T.bgCard : T.bg }}>
                  <td style={{ padding: "10px 12px", color: T.accent, fontSize: 11, fontFamily: "monospace", fontWeight: 700, whiteSpace: "nowrap" }}>{r.id}</td>
                  <td style={{ padding: "10px 12px", color: T.text, fontSize: 12, fontWeight: 500 }}>{r.name}</td>
                  <td style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 12, whiteSpace: "nowrap" }}>📍 {r.location}</td>
                  <td style={{ padding: "10px 12px" }}><StatusBadge status={r.status} /></td>
                  <td style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 12 }}>{r.incident}</td>
                  <td style={{ padding: "10px 12px" }}>
                    <button onClick={() => toggle(tab, r.id)} style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", background: r.status === "Available" ? T.accent + "15" : T.green + "15", border: `1px solid ${r.status === "Available" ? T.accent : T.green}40`, color: r.status === "Available" ? T.accent : T.green, whiteSpace: "nowrap" }}>
                      {r.status === "Available" ? "Deploy" : "Recall"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── AGENCY FEED ──────────────────────────────────────────────────────────────
function AgencyFeed({ addToast }) {
  const { isMobile } = useBreakpoint();
  const [feed, setFeed] = useState(AGENCY_FEED);
  const [message, setMessage] = useState("");
  const [agency, setAgency] = useState("NDMA");
  const agencies = [["NDMA", T.accent], ["Indian Army", T.primary], ["Fire Brigade", T.red], ["Medical Corps", T.green], ["SDMA", T.purple], ["NGO Relief India", T.orange], ["Police", T.textSecondary], ["Indian Red Cross", "#EC4899"]];
  const agencyColor = Object.fromEntries(agencies);

  const post = () => {
    if (!message.trim()) return;
    setFeed(prev => [{ id: Date.now(), agency, color: agencyColor[agency], avatar: agency.slice(0, 2).toUpperCase(), message, time: "Just now", location: "India" }, ...prev]);
    setMessage(""); addToast(`Update posted by ${agency}`, "success");
  };

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px" }}>
      <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0, marginBottom: 16 }}>Agency Feed</h1>
      {/* Stack vertically on mobile */}
      <div style={{ display: "flex", gap: 16, flexDirection: isMobile ? "column" : "row" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: isMobile ? 400 : 500, overflowY: "auto", paddingRight: 2 }}>
            {feed.map(update => (
              <Card key={update.id} style={{ padding: 14, display: "flex", gap: 10, borderLeft: `3px solid ${update.color}` }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: update.color + "20", border: `2px solid ${update.color}50`, display: "flex", alignItems: "center", justifyContent: "center", color: update.color, fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{update.avatar}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, flexWrap: "wrap", gap: 4 }}>
                    <span style={{ color: update.color, fontWeight: 700, fontSize: 13 }}>{update.agency}</span>
                    <span style={{ color: T.textMuted, fontSize: 11 }}>{update.time}</span>
                  </div>
                  <p style={{ color: T.text, fontSize: 13, margin: 0, lineHeight: 1.5 }}>{update.message}</p>
                  <span style={{ color: T.textMuted, fontSize: 11, marginTop: 4, display: "block" }}>📍 {update.location}</span>
                </div>
              </Card>
            ))}
          </div>
          {/* Post bar */}
          <Card style={{ marginTop: 12, padding: 12 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: isMobile ? "wrap" : "nowrap" }}>
              <select value={agency} onChange={e => setAgency(e.target.value)} style={{ background: T.bg, border: `1px solid ${T.border}`, color: T.text, borderRadius: 8, padding: "8px 10px", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                {agencies.map(([a]) => <option key={a}>{a}</option>)}
              </select>
              <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Post a field update..." onKeyDown={e => e.key === "Enter" && post()}
                style={{ flex: 1, minWidth: 0, background: T.bg, border: `1px solid ${T.border}`, borderRadius: 8, padding: "8px 12px", color: T.text, fontSize: 13, outline: "none", fontFamily: "inherit", width: isMobile ? "100%" : "auto" }} />
              <button onClick={post} style={{ padding: "8px 18px", background: T.primary, border: "none", borderRadius: 8, color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 13, whiteSpace: "nowrap", width: isMobile ? "100%" : "auto" }}>Send</button>
            </div>
          </Card>
        </div>

        {/* Agency list — hidden on mobile to save space, shown as compact row */}
        {isMobile ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {agencies.map(([name, color]) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 20, padding: "4px 12px" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.green }} />
                <span style={{ color, fontSize: 11, fontWeight: 600 }}>{name}</span>
              </div>
            ))}
          </div>
        ) : (
          <Card style={{ width: 200, padding: 14, flexShrink: 0 }}>
            <div style={{ fontWeight: 700, color: T.text, fontSize: 13, marginBottom: 12 }}>Active Agencies</div>
            {agencies.map(([name, color]) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${T.border}` }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.green, flexShrink: 0 }} />
                <span style={{ color, fontSize: 12, fontWeight: 600 }}>{name}</span>
              </div>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}

// ─── STATISTICS ───────────────────────────────────────────────────────────────
function Statistics() {
  const { isMobile } = useBreakpoint();
  const incByType = [["Flood", 4, T.accent], ["Fire", 2, T.red], ["Earthquake", 1, T.purple], ["Cyclone", 1, T.orange], ["Landslide", 1, T.yellow], ["Other", 2, T.green]];
  const dailyData = [3, 5, 2, 7, 4, 8, 6];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const agencyRT = [["NDMA", 12], ["Army", 8], ["Fire", 5], ["Medical", 15], ["Red Cross", 20], ["Police", 18]];
  const barMax = 12;

  return (
    <div style={{ padding: isMobile ? "14px" : "24px 28px" }}>
      <h1 style={{ fontSize: isMobile ? 18 : 24, fontWeight: 800, color: T.text, margin: 0, marginBottom: 16 }}>Analytics & Insights</h1>

      {/* Charts grid — 1 col on mobile */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, color: T.text, marginBottom: 14, fontSize: 14 }}>Incidents by Type</div>
          {incByType.map(([type, val, color]) => (
            <div key={type} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ color: T.textSecondary, fontSize: 12 }}>{type}</span>
                <span style={{ color, fontWeight: 700, fontSize: 12 }}>{val}</span>
              </div>
              <div style={{ background: T.bg, borderRadius: 4, height: 8 }}>
                <div style={{ width: (val / barMax * 100) + "%", height: "100%", borderRadius: 4, background: color }} />
              </div>
            </div>
          ))}
        </Card>

        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, color: T.text, marginBottom: 14, fontSize: 14 }}>Incidents Last 7 Days</div>
          <svg viewBox="0 0 300 140" style={{ width: "100%" }}>
            {[0, 3, 6, 9].map(v => (
              <g key={v}>
                <line x1="30" y1={120 - v * 12} x2="290" y2={120 - v * 12} stroke={T.border} strokeWidth="1" />
                <text x="22" y={124 - v * 12} fill={T.textMuted} fontSize="8" textAnchor="middle">{v}</text>
              </g>
            ))}
            {dailyData.map((v, i) => <text key={i} x={35 + i * 38} y="134" fill={T.textMuted} fontSize="8" textAnchor="middle">{days[i]}</text>)}
            <polyline points={dailyData.map((v, i) => `${35 + i * 38},${120 - v * 12}`).join(" ")} fill="none" stroke={T.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {dailyData.map((v, i) => <circle key={i} cx={35 + i * 38} cy={120 - v * 12} r="4" fill={T.accent} stroke="#fff" strokeWidth="2" />)}
          </svg>
        </Card>

        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, color: T.text, marginBottom: 14, fontSize: 14 }}>Resource Utilization</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <svg viewBox="0 0 100 100" style={{ width: 100, flexShrink: 0 }}>
              {[[38, T.accent, 0], [25, T.green, 38], [22, T.yellow, 63], [15, T.red, 85]].map(([pct, color, offset]) => {
                const circ = 2 * Math.PI * 35;
                return <circle key={color} cx="50" cy="50" r="35" fill="none" stroke={color} strokeWidth="16" strokeDasharray={circ} strokeDashoffset={circ - (pct / 100) * circ} transform={`rotate(${offset * 3.6 - 90} 50 50)`} />;
              })}
              <text x="50" y="53" textAnchor="middle" fill={T.text} fontSize="12" fontWeight="800">75%</text>
            </svg>
            <div style={{ flex: 1, minWidth: 0 }}>
              {[["Deployed", "38%", T.accent], ["Available", "25%", T.green], ["Standby", "22%", T.yellow], ["Critical", "15%", T.red]].map(([l, v, c]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6, color: T.textSecondary, fontSize: 12 }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: c, display: "inline-block" }} />{l}
                  </span>
                  <span style={{ color: c, fontWeight: 700, fontSize: 12 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, color: T.text, marginBottom: 14, fontSize: 14 }}>Agency Response Time (min)</div>
          <svg viewBox="0 0 280 140" style={{ width: "100%" }}>
            {[0, 10, 20].map(v => (
              <g key={v}>
                <line x1="30" y1={120 - v * 4} x2="270" y2={120 - v * 4} stroke={T.border} strokeWidth="1" />
                <text x="22" y={124 - v * 4} fill={T.textMuted} fontSize="7" textAnchor="middle">{v}</text>
              </g>
            ))}
            {agencyRT.map(([name, val], i) => (
              <g key={name}>
                <rect x={42 + i * 40 - 12} y={120 - val * 4} width="24" height={val * 4} fill={T.accent + "80"} rx="3" stroke={T.accent} strokeWidth="1" />
                <text x={42 + i * 40} y="132" fill={T.textMuted} fontSize="7" textAnchor="middle">{name}</text>
                <text x={42 + i * 40} y={115 - val * 4} fill={T.accent} fontSize="8" textAnchor="middle" fontWeight="700">{val}</text>
              </g>
            ))}
          </svg>
        </Card>
      </div>

      {/* Table — scrollable on mobile */}
      <Card style={{ overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.border}`, fontWeight: 700, color: T.text, fontSize: 14 }}>Incident History</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isMobile ? 560 : "auto" }}>
            <thead>
              <tr style={{ background: T.bg }}>
                {["ID", "Title", "Type", "Location", "Severity", "Status", "Affected"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, textAlign: "left", borderBottom: `1px solid ${T.border}`, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INCIDENTS.map((inc, i) => (
                <tr key={inc.id} style={{ borderBottom: `1px solid ${T.border}`, background: i % 2 === 0 ? T.bgCard : T.bg }}>
                  <td style={{ padding: "10px 12px", color: T.accent, fontSize: 11, fontFamily: "monospace", fontWeight: 700, whiteSpace: "nowrap" }}>INC-00{inc.id}</td>
                  <td style={{ padding: "10px 12px", color: T.text, fontSize: 12 }}>{inc.title}</td>
                  <td style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 12, whiteSpace: "nowrap" }}>{inc.type}</td>
                  <td style={{ padding: "10px 12px", color: T.textSecondary, fontSize: 12, whiteSpace: "nowrap" }}>{inc.city}</td>
                  <td style={{ padding: "10px 12px" }}><SeverityBadge severity={inc.severity} /></td>
                  <td style={{ padding: "10px 12px" }}><StatusBadge status={inc.status} /></td>
                  <td style={{ padding: "10px 12px", color: T.orange, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{inc.affected > 0 ? inc.affected.toLocaleString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function DisasterSync() {
  const { isMobile, isTablet } = useBreakpoint();
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [sosActive, setSosActive] = useState(false);
  const [sosModal, setSosModal] = useState(false);
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [time, setTime] = useState(new Date());
  const alertsCount = incidents.filter(i => i.severity === "Critical").length;

  // Close sidebar by default on mobile/tablet
  useEffect(() => {
    setSidebarOpen(!isMobile && !isTablet);
  }, [isMobile, isTablet]);

  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  };

  const nav = [
    ["dashboard", "📊", "Dashboard"],
    ["map", "🗺️", "Incident Map"],
    ["report", "📝", "Report Incident"],
    ["news", "📰", "News Verification"],
    ["resources", "🚁", "Resource Tracker"],
    ["feed", "📡", "Agency Feed"],
    ["stats", "📈", "Statistics"],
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

  const handleNavClick = (key) => {
    setPage(key);
    // Close sidebar on mobile after navigation
    if (isMobile) setSidebarOpen(false);
  };

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "'Inter', 'Segoe UI', sans-serif", color: T.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: ${T.borderStrong}; border-radius: 3px; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes slideIn { from{transform:translateX(20px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes sosGlow { 0%,100%{box-shadow:0 0 16px ${T.red}60} 50%{box-shadow:0 0 32px ${T.red}} }
      `}</style>

      <Toast toasts={toasts} remove={id => setToasts(prev => prev.filter(t => t.id !== id))} />

      {sosActive && (
        <div style={{ background: "#FEF2F2", borderBottom: `2px solid ${T.red}`, padding: "8px 16px", textAlign: "center", color: T.red, fontWeight: 800, fontSize: isMobile ? 11 : 13, animation: "pulse 1.5s infinite" }}>
          🚨 CRITICAL ALERT ACTIVE — Kerala Flash Floods & Mumbai Building Fire — All agencies mobilized
        </div>
      )}

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 90, height: 56,
        background: T.bgNav, boxShadow: "0 2px 8px rgba(11,30,60,0.15)",
        display: "flex", alignItems: "center", padding: "0 14px", gap: 10
      }}>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 20, padding: "4px 6px", opacity: 0.8, flexShrink: 0 }}>☰</button>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: T.red, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🚨</div>
          {!isMobile && (
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>DisasterSync</div>
              <div style={{ fontSize: 9, color: "#93C5FD" }}>Emergency Response System</div>
            </div>
          )}
          {isMobile && <span style={{ fontWeight: 800, fontSize: 14, color: "#fff" }}>DisasterSync</span>}
        </div>

        <div style={{ flex: 1 }} />

        {/* Hide clock on small mobile */}
        {!isMobile && <div style={{ color: "#93C5FD", fontSize: 12, fontFamily: "monospace" }}>{time.toLocaleTimeString("en-IN", { hour12: false })}</div>}

        <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#EF444420", border: `1px solid ${T.red}50`, borderRadius: 20, padding: "3px 10px" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.red, display: "inline-block", animation: "blink 1s infinite" }} />
          <span style={{ color: T.red, fontSize: 11, fontWeight: 700 }}>LIVE</span>
        </div>

        <div style={{ background: "#F9731620", border: `1px solid ${T.orange}50`, borderRadius: 20, padding: "3px 10px", display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ fontSize: 12 }}>🔔</span>
          <span style={{ color: T.orange, fontSize: 11, fontWeight: 700 }}>{alertsCount}</span>
        </div>

        <div style={{ width: 30, height: 30, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 12, cursor: "pointer", flexShrink: 0 }}>OP</div>
      </nav>

      <div style={{ display: "flex", minHeight: "calc(100vh - 56px)", position: "relative" }}>
        {/* Sidebar overlay on mobile */}
        {sidebarOpen && isMobile && (
          <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "#00000050", zIndex: 80, top: 56 }} />
        )}

        {/* Sidebar */}
        {sidebarOpen && (
          <aside style={{
            width: 220,
            background: T.bgSidebar,
            padding: "16px 10px",
            flexShrink: 0,
            position: isMobile ? "fixed" : "sticky",
            top: isMobile ? 56 : 56,
            left: 0,
            height: "calc(100vh - 56px)",
            overflowY: "auto",
            zIndex: isMobile ? 85 : "auto",
          }}>
            <div style={{ fontSize: 10, color: "#4B6A9B", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8, paddingLeft: 10 }}>Navigation</div>
            {nav.map(([key, icon, label]) => (
              <button key={key} onClick={() => handleNavClick(key)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10,
                padding: "10px 12px", borderRadius: 10, marginBottom: 3, border: "none",
                background: page === key ? "#1E88E520" : "transparent",
                color: page === key ? "#60A5FA" : "#94A3B8",
                cursor: "pointer", fontSize: 13, fontWeight: page === key ? 700 : 500,
                borderLeft: page === key ? `3px solid #60A5FA` : "3px solid transparent",
                textAlign: "left"
              }}>
                <span style={{ fontSize: 15 }}>{icon}</span>{label}
              </button>
            ))}

            <div style={{ marginTop: 20, padding: "12px", background: "#0B1E3C", borderRadius: 10, border: "1px solid #1E3A6E" }}>
              <div style={{ fontSize: 10, color: "#4B6A9B", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>System Status</div>
              {[["All Systems Operational", T.green], ["Supabase Connected", T.green], ["Gemini AI Active", T.green], ["Map Live", T.green]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />
                  <span style={{ fontSize: 10, color: "#64748B" }}>{l}</span>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main style={{ flex: 1, overflowY: "auto", background: T.bg, minWidth: 0 }}>
          {pages[page]}
        </main>
      </div>

      {/* SOS Button */}
      <button onClick={() => setSosModal(true)} style={{
        position: "fixed", bottom: 20, right: 20, zIndex: 200,
        width: 54, height: 54, borderRadius: "50%",
        background: `linear-gradient(135deg, ${T.red}, #B91C1C)`,
        border: `2px solid ${T.red}80`, color: "#fff", fontSize: 12, fontWeight: 900,
        cursor: "pointer", animation: "sosGlow 2s ease-in-out infinite", boxShadow: T.shadowLg
      }}>SOS</button>

      {/* SOS Modal */}
      {sosModal && (
        <div style={{ position: "fixed", inset: 0, background: "#00000066", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <Card style={{ padding: isMobile ? 24 : 32, maxWidth: 400, width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🚨</div>
            <div style={{ fontWeight: 800, color: T.red, fontSize: 18, marginBottom: 8 }}>Trigger Emergency Alert</div>
            <p style={{ color: T.textSecondary, fontSize: 13, marginBottom: 20 }}>This will notify all active agencies and mark a critical incident as ACTIVE across all dashboards.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setSosModal(false); setSosActive(true); addToast("🚨 CRITICAL ALERT TRIGGERED! All agencies notified.", "error"); }}
                style={{ flex: 1, padding: 12, background: T.red, border: "none", borderRadius: 10, color: "#fff", fontWeight: 800, cursor: "pointer", fontSize: 14 }}>⚠️ Confirm Alert</button>
              <button onClick={() => setSosModal(false)}
                style={{ flex: 1, padding: 12, background: T.bg, border: `1px solid ${T.border}`, borderRadius: 10, color: T.textSecondary, cursor: "pointer", fontWeight: 700 }}>Cancel</button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
