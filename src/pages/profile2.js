import { C, Avatar, Pill, GoldBtn } from '../styles';

export default function MyProfile({ user }) {
  const name     = user?.name     || "Amara Osei";
  const city     = user?.city     || "Atlanta";
  const initials = name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();

  const prefs = [
    ["🌍", "Origin",    user?.origin   || "Ghana"],
    ["💰", "Budget",    user?.budget   || "$800–$1,100/mo"],
    ["🙏", "Faith",     user?.faith    || "Christian"],
    ["🍽️", "Diet",     user?.diet     || "No pork"],
    ["⏰", "Schedule",  user?.schedule || "Early riser"],
    ["🗣️", "Languages", user?.lang    || "English, Twi"],
  ];

  const verif = [
    ["🔒", "ID Verification",   true ],
    ["💵", "Income Check",      true ],
    ["🔍", "Background Screen", false],
  ];

  return (
    <div style={{ minHeight:"100vh", background:C.cream, paddingBottom:80 }}>

      {/* Hero */}
      <div style={{
        background:`linear-gradient(160deg,${C.forest},${C.leaf})`,
        padding:"52px 24px 30px", textAlign:"center",
      }}>
        <Avatar av={initials} avc={["#C8922A","#B04832"]} size={72} border />
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26,
          fontWeight:700, color:C.cream, margin:"14px 0 4px" }}>{name}</h2>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:13,
          color:"rgba(237,217,163,0.6)", marginBottom:14 }}>📍 {city}</p>
        <div style={{ display:"flex", justifyContent:"center", gap:8 }}>
          <Pill label="Active Seeker" color={C.sage} />
          <Pill label="⭐ Premium"    color={C.gold} />
        </div>
      </div>

      <div style={{ padding:"20px 20px" }}>

        {/* Verification */}
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, fontWeight:700,
          color:C.muted, textTransform:"uppercase", letterSpacing:1.5,
          margin:"0 0 12px" }}>Verification Status</p>
        <div style={{ background:"#fff", borderRadius:16,
          border:"1px solid rgba(222,201,138,0.35)",
          overflow:"hidden", marginBottom:22 }}>
          {verif.map(([icon, label, ok], i, a) => (
            <div key={label} style={{
              display:"flex", alignItems:"center", gap:14,
              padding:"14px 18px",
              borderBottom: i < a.length-1 ? "1px solid rgba(222,201,138,0.2)" : "none",
            }}>
              <span style={{ fontSize:20 }}>{icon}</span>
              <span style={{ flex:1, fontFamily:"'Outfit',sans-serif",
                fontSize:14, color:C.ink }}>{label}</span>
              <Pill label={ok ? "Verified" : "Pending"}
                color={ok ? C.sage : C.rust} sm />
            </div>
          ))}
        </div>

        {/* Preferences */}
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:10, fontWeight:700,
          color:C.muted, textTransform:"uppercase", letterSpacing:1.5,
          margin:"0 0 12px" }}>My Preferences</p>
        <div style={{ background:"#fff", borderRadius:16,
          border:"1px solid rgba(222,201,138,0.35)",
          overflow:"hidden", marginBottom:22 }}>
          {prefs.map(([icon, key, val], i, a) => (
            <div key={key} style={{
              display:"flex", alignItems:"center", gap:14, padding:"13px 18px",
              borderBottom: i < a.length-1 ? "1px solid rgba(222,201,138,0.2)" : "none",
            }}>
              <span style={{ fontSize:18 }}>{icon}</span>
              <span style={{ flex:1, fontFamily:"'Outfit',sans-serif",
                fontSize:13, color:C.muted }}>{key}</span>
              <span style={{ fontFamily:"'Outfit',sans-serif",
                fontSize:13, fontWeight:600, color:C.ink }}>{val}</span>
            </div>
          ))}
        </div>

        {/* Upgrade */}
        <div style={{
          background:`linear-gradient(135deg,${C.forestMid},${C.leaf})`,
          borderRadius:18, padding:22, textAlign:"center",
          border:"1px solid rgba(200,146,42,0.3)",
        }}>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:24,
            fontWeight:700, color:C.cream, margin:"0 0 6px" }}>Go Premium ⭐</p>
          <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:13,
            color:"rgba(237,217,163,0.7)", lineHeight:1.6, margin:"0 0 18px" }}>
            Boost your listing · Verified badge · Priority matching
          </p>
          <GoldBtn style={{ padding:"12px 32px", fontSize:14 }}>
            Upgrade for $4.99/mo
          </GoldBtn>
        </div>

        {/* Sign out */}
        <button style={{
          width:"100%", marginTop:16, padding:"14px",
          background:"transparent", border:"1.5px solid rgba(176,72,50,0.3)",
          borderRadius:40, color:C.rust, fontFamily:"'Outfit',sans-serif",
          fontWeight:600, fontSize:14, cursor:"pointer",
        }}>Sign Out</button>
      </div>
    </div>
  );
}