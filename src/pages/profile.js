import { useState } from 'react';
import { C, PROFILES, Avatar, Pill, MatchBar, GoldBtn, OutlineBtn } from '../styles';

export default function ProfileDetail({ detailId, setPage, prevPage }) {
  const p = PROFILES[detailId];
  const [sent, setSent] = useState(false);
  if (!p) return null;

  return (
    <div style={{ minHeight:"100vh", background:C.cream, paddingBottom:100 }}>

      {/* Hero */}
      <div style={{
        background:`linear-gradient(160deg,${C.forest},${C.leaf})`,
        padding:"52px 24px 32px", textAlign:"center", position:"relative",
      }}>
        <button onClick={() => setPage(prevPage || "listings")} style={{
          position:"absolute", top:52, left:18,
          background:"rgba(250,244,232,0.12)", border:"none",
          color:C.cream, fontSize:22, cursor:"pointer",
          width:38, height:38, borderRadius:"50%",
          display:"flex", alignItems:"center", justifyContent:"center",
        }}>‹</button>

        <Avatar av={p.av} avc={p.avc} size={80} />
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28,
          fontWeight:700, color:C.cream, margin:"14px 0 4px" }}>
          {p.name}, {p.age}
        </h2>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:13,
          color:"rgba(237,217,163,0.7)", marginBottom:14 }}>
          {p.flag} {p.origin} · 📍 {p.city}
        </p>
        <div style={{ display:"flex", justifyContent:"center", gap:8, flexWrap:"wrap" }}>
          {p.verified && <Pill label="✓ ID Verified" color={C.sage} />}
          {p.premium  && <Pill label="⭐ Premium"    color={C.gold} />}
          <Pill label={`${p.match}% Match`} color={C.amber} />
        </div>
      </div>

      <div style={{ padding:"20px 20px" }}>

        {/* Compatibility */}
        <div style={{
          background:"rgba(21,43,30,0.05)", borderRadius:16,
          padding:"16px 18px", border:"1px solid rgba(200,146,42,0.22)",
          marginBottom:14,
        }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <span style={{ fontFamily:"'Outfit',sans-serif", fontSize:13,
              fontWeight:600, color:C.ink }}>Compatibility Score</span>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22,
              fontWeight:700, color:C.gold }}>{p.match}%</span>
          </div>
          <MatchBar pct={p.match} />
          <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:11,
            color:C.muted, marginTop:8 }}>
            Based on faith, diet, schedule, budget & location.
          </p>
        </div>

        {/* Bio */}
        <div style={{ background:"#fff", borderRadius:16, padding:"16px 18px",
          border:"1px solid rgba(222,201,138,0.35)", marginBottom:14 }}>
          <h4 style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, fontWeight:700,
            color:C.muted, textTransform:"uppercase", letterSpacing:1.5,
            margin:"0 0 10px" }}>About</h4>
          <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:14,
            color:C.ink, lineHeight:1.7, margin:0 }}>"{p.bio}"</p>
        </div>

        {/* Lifestyle */}
        <div style={{ background:"#fff", borderRadius:16, padding:"16px 18px",
          border:"1px solid rgba(222,201,138,0.35)", marginBottom:14 }}>
          <h4 style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, fontWeight:700,
            color:C.muted, textTransform:"uppercase", letterSpacing:1.5,
            margin:"0 0 12px" }}>Lifestyle Details</h4>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            {[
              ["🙏", p.faith], ["🍽️", p.diet],
              ["⏰", p.schedule], ["🗣️", p.lang],
              ["💰", p.budget+"/mo"], ["📅", "From "+p.moveIn],
            ].map(([icon, val]) => (
              <div key={val} style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:17 }}>{icon}</span>
                <span style={{ fontFamily:"'Outfit',sans-serif",
                  fontSize:13, color:C.ink }}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:12 }}>
          <OutlineBtn style={{ flex:1, padding:"15px", fontSize:14 }}>💾 Save</OutlineBtn>
          <GoldBtn
            onClick={() => setSent(true)}
            style={{
              flex:2, padding:"15px", fontSize:15,
              background: sent ? C.sage : undefined,
              boxShadow: sent ? "none" : undefined,
              color: sent ? "#fff" : undefined,
              transition:"all 0.25s",
            }}
          >
            {sent ? "✓ Message Sent!" : `💬 Message ${p.name.split(" ")[0]}`}
          </GoldBtn>
        </div>
      </div>
    </div>
  );
}