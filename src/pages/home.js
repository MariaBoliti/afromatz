import { C, PROFILES, Avatar, Pill, MatchBar, GoldBtn } from '../styles';

export default function Home({ user, setPage, setDetailId }) {
  const first    = (user?.name || "Amara").split(" ")[0];
  const initials = (user?.name || "Amara Osei").split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();

  return (
    <div style={{ minHeight:"100vh", background:C.cream, paddingBottom:80 }}>

      {/* ── Header ── */}
      <div style={{
        background:`linear-gradient(160deg,${C.forest},${C.forestMid})`,
        padding:"52px 22px 26px", position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:180, height:180,
          borderRadius:"50%", background:"rgba(200,146,42,0.08)", pointerEvents:"none" }}/>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <p style={{ fontFamily:"'Outfit',sans-serif", color:"rgba(237,217,163,0.55)",
              fontSize:11, letterSpacing:1, textTransform:"uppercase", margin:"0 0 4px" }}>
              Good Morning
            </p>
            <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28,
              fontWeight:700, color:C.cream, margin:0 }}>
              {first} 👋
            </h2>
            <p style={{ fontFamily:"'Outfit',sans-serif", color:C.amber, fontSize:13, margin:"5px 0 0" }}>
              📍 {user?.city || "Atlanta"} · Looking for a room
            </p>
          </div>
          <Avatar av={initials} avc={["#C8922A","#B04832"]} size={46} border />
        </div>

        {/* Stats */}
        <div style={{ display:"flex", gap:12, marginTop:22 }}>
          {[["12","Matches"],["3","Messages"],["94%","Top Match"]].map(([n,l]) => (
            <div key={l} style={{
              flex:1, background:"rgba(250,244,232,0.07)", borderRadius:14,
              padding:"12px 8px", textAlign:"center",
              border:"1px solid rgba(200,146,42,0.18)",
            }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22,
                fontWeight:700, color:C.amber }}>{n}</div>
              <div style={{ fontFamily:"'Outfit',sans-serif", fontSize:9,
                color:"rgba(237,217,163,0.5)", textTransform:"uppercase",
                letterSpacing:0.5, marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"22px 20px" }}>

        {/* ── Top Match Banner ── */}
        <div onClick={() => { setDetailId(0); setPage("detail"); }} style={{
          background:`linear-gradient(135deg,${C.forestMid},${C.leaf})`,
          borderRadius:20, padding:20, marginBottom:22,
          border:"1px solid rgba(200,146,42,0.25)",
          cursor:"pointer", position:"relative", overflow:"hidden",
          transition:"transform 0.2s, box-shadow 0.2s",
        }}
          onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
          onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
        >
          <div style={{ position:"absolute", top:-20, right:-20, width:100,
            height:100, borderRadius:"50%", background:"rgba(200,146,42,0.08)", pointerEvents:"none" }}/>

          <div style={{ display:"flex", gap:16, alignItems:"center" }}>
            <Avatar av="AO" avc={["#C8922A","#B04832"]} size={54} border />
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:3 }}>
                <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:18,
                  fontWeight:700, color:C.cream }}>Amara Osei</span>
                <Pill label="✓ Verified" color={C.sage} sm />
              </div>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
                color:"rgba(237,217,163,0.6)", margin:"0 0 8px" }}>
                🇬🇭 Ghana · ATL · $800–$1,100/mo
              </p>
              <MatchBar pct={94} />
            </div>
          </div>
          <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:13,
            color:"rgba(237,217,163,0.75)", marginTop:12, lineHeight:1.6 }}>
            "Software engineer, tidy, love Afrobeats & weekend jollof cooking."
          </p>
          <div style={{ display:"flex", gap:7, marginTop:12, flexWrap:"wrap" }}>
            {["Christian","Early riser","No pork"].map(t => <Pill key={t} label={t} color={C.amber} sm />)}
          </div>
        </div>

        {/* ── Recent Matches ── */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20,
            fontWeight:700, color:C.ink, margin:0 }}>Recent Matches</h3>
          <span onClick={() => setPage("listings")} style={{
            fontFamily:"'Outfit',sans-serif", fontSize:12,
            color:C.gold, cursor:"pointer", fontWeight:600,
          }}>See all →</span>
        </div>

        <div style={{ display:"flex", gap:12, overflowX:"auto", paddingBottom:6 }}>
          {PROFILES.slice(1,4).map(p => (
            <div key={p.id} onClick={() => { setDetailId(p.id); setPage("detail"); }} style={{
              minWidth:148, background:"#fff", borderRadius:16, padding:15,
              border:"1px solid rgba(222,201,138,0.4)", cursor:"pointer",
              flexShrink:0, boxShadow:"0 2px 10px rgba(0,0,0,0.05)",
              transition:"all 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
            >
              <Avatar av={p.av} avc={p.avc} size={42} />
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:15,
                fontWeight:700, color:C.ink, margin:"10px 0 2px" }}>
                {p.name.split(" ")[0]}
              </p>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:11,
                color:C.muted, margin:"0 0 8px" }}>
                {p.flag} · {p.budget}/mo
              </p>
              <MatchBar pct={p.match} />
            </div>
          ))}
        </div>

        {/* ── Verify CTA ── */}
        <div style={{
          marginTop:20, background:"rgba(176,72,50,0.07)", borderRadius:16,
          padding:"16px 18px", border:"1px solid rgba(176,72,50,0.18)",
          display:"flex", alignItems:"center", gap:14,
        }}>
          <span style={{ fontSize:28, flexShrink:0 }}>🔒</span>
          <div>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontWeight:600,
              fontSize:14, color:C.ink, margin:"0 0 2px" }}>
              Complete your verification
            </p>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
              color:C.muted, margin:0 }}>
              Add ID & income check to unlock premium matches.
            </p>
          </div>
          <GoldBtn style={{ marginLeft:"auto", padding:"8px 14px",
            fontSize:12, flexShrink:0 }}>Verify</GoldBtn>
        </div>

        {/* ── Cities ── */}
        <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:20,
          fontWeight:700, color:C.ink, margin:"28px 0 14px" }}>Available Cities</h3>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {["🗽 New York","🍑 Atlanta","🌬️ Chicago","🤠 Houston",
            "🏛️ Washington DC","⭐ Dallas","🌴 Los Angeles","🏙️ Charlotte"].map(c => (
            <span key={c} style={{
              fontFamily:"'Outfit',sans-serif", fontSize:12, fontWeight:500,
              background:"#fff", color:C.ink, padding:"8px 14px", borderRadius:20,
              border:`1px solid ${C.border}`, cursor:"pointer",
            }}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}