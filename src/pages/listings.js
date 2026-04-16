import { useState } from 'react';
import { C, CITIES, PROFILES, Avatar, Pill, MatchBar } from '../styles';

export default function Listings({ setPage, setDetailId }) {
  const [city,   setCity]   = useState("Atlanta");
  const [budget, setBudget] = useState("");
  const [faith,  setFaith]  = useState("");
  const [search, setSearch] = useState("");

  const filtered = PROFILES.filter(p =>
    p.city === city &&
    (!budget || p.budget.includes(budget.replace("$",""))) &&
    (!faith  || p.faith === faith) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.origin.toLowerCase().includes(search.toLowerCase()))
  );

  const selStyle = (active) => ({
    padding:"8px 12px", borderRadius:20,
    fontFamily:"'Outfit',sans-serif", fontSize:12, fontWeight:600,
    cursor:"pointer", outline:"none", flexShrink:0,
    appearance:"none", background:"#fff",
    border:`1.5px solid ${active ? C.gold : C.border}`,
    color: active ? C.gold : C.muted,
  });

  return (
    <div style={{ minHeight:"100vh", background:C.cream, paddingBottom:80 }}>

      {/* Header */}
      <div style={{
        background:`linear-gradient(160deg,${C.forest},${C.forestMid})`,
        padding:"52px 22px 20px", position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:160, height:160,
          borderRadius:"50%", background:"rgba(200,146,42,0.07)", pointerEvents:"none" }}/>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26,
          fontWeight:700, color:C.cream, margin:"0 0 14px" }}>
          Find Roommates
        </h2>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search by name or country…"
          style={{
            width:"100%", padding:"12px 16px", borderRadius:12,
            border:`1.5px solid ${C.leaf}`, background:"rgba(250,244,232,0.1)",
            fontFamily:"'Outfit',sans-serif", fontSize:14,
            color:C.cream, outline:"none", boxSizing:"border-box",
          }}
        />
      </div>

      {/* Filters */}
      <div style={{
        display:"flex", gap:10, overflowX:"auto", padding:"14px 20px",
        background:"#fff", borderBottom:`1px solid rgba(222,201,138,0.3)`,
      }}>
        <select value={city} onChange={e => setCity(e.target.value)} style={selStyle(true)}>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={budget} onChange={e => setBudget(e.target.value)} style={selStyle(!!budget)}>
          <option value="">Budget</option>
          {["$700–$950","$950–$1,200","$1,200–$1,500"].map(o =>
            <option key={o} value={o}>{o}</option>)}
        </select>
        <select value={faith} onChange={e => setFaith(e.target.value)} style={selStyle(!!faith)}>
          <option value="">Faith</option>
          {["Christian","Muslim","Catholic","No preference","Pentecostal"].map(o =>
            <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      {/* Results */}
      <div style={{ padding:"16px 20px" }}>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
          color:C.muted, marginBottom:14 }}>
          {filtered.length} roommate{filtered.length !== 1 ? "s" : ""} in{" "}
          <strong style={{ color:C.gold }}>{city}</strong>
        </p>

        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"60px 20px",
            color:C.muted, fontFamily:"'Outfit',sans-serif" }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🌍</div>
            <p>No matches — try adjusting your filters.</p>
          </div>
        )}

        {filtered.map(p => (
          <div key={p.id}
            onClick={() => { setDetailId(p.id); setPage("detail"); }}
            style={{
              background:"#fff", borderRadius:18, padding:18, marginBottom:14,
              border:`1px solid ${p.premium ? "rgba(200,146,42,0.3)" : "rgba(222,201,138,0.4)"}`,
              cursor:"pointer",
              boxShadow: p.premium
                ? "0 4px 20px rgba(200,146,42,0.12)"
                : "0 2px 8px rgba(0,0,0,0.05)",
              display:"flex", gap:16, alignItems:"flex-start",
              transition:"all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
          >
            <Avatar av={p.av} avc={p.avc} size={52} />
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", alignItems:"center",
                gap:7, flexWrap:"wrap", marginBottom:2 }}>
                <span style={{ fontFamily:"'Cormorant Garamond',serif",
                  fontSize:18, fontWeight:700, color:C.ink }}>{p.name}</span>
                {p.verified && <Pill label="✓ ID Verified" color={C.sage} sm />}
                {p.premium  && <Pill label="⭐ Featured"   color={C.gold} sm />}
              </div>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
                color:C.muted, margin:"0 0 8px" }}>
                {p.flag} {p.origin} · {p.budget}/mo · Move-in {p.moveIn}
              </p>
              <MatchBar pct={p.match} />
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
                color:C.muted, margin:"8px 0 0", whiteSpace:"nowrap",
                overflow:"hidden", textOverflow:"ellipsis" }}>
                {p.bio}
              </p>
            </div>
            <span style={{ fontSize:18, color:C.border, alignSelf:"center" }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}