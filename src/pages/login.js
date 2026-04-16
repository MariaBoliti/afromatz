import { useState } from 'react';
import { C, CITIES, GoldBtn, OutlineBtn } from '../styles';

export default function Login({ onDone }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name:"", origin:"", city:"", budget:"",
    role:"", faith:"", diet:"", schedule:"", lang:""
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const steps = [
    {
      heading: "Let's meet you.",
      sub: "Quick setup — under 2 minutes.",
      fields: [
        { key:"name",   label:"Full Name",         type:"text",   ph:"e.g. Amara Osei" },
        { key:"origin", label:"Country of Origin", type:"text",   ph:"e.g. Ghana 🇬🇭" },
      ],
    },
    {
      heading: "Where are you headed?",
      sub: "We'll find matches in your city.",
      fields: [
        { key:"city",   label:"Target City",    type:"select", opts: CITIES },
        { key:"budget", label:"Monthly Budget", type:"select", opts: ["Under $700","$700–$950","$950–$1,200","$1,200–$1,500","$1,500+"] },
        { key:"role",   label:"I want to…",     type:"select", opts: ["Find a roommate (I need a room)","List a room (I have space)"] },
      ],
    },
    {
      heading: "Lifestyle preferences.",
      sub: "Better data = better matches.",
      fields: [
        { key:"faith",    label:"Faith / Religion", type:"select", opts: ["Christian","Muslim","Catholic","No preference","Other"] },
        { key:"diet",     label:"Diet",             type:"select", opts: ["No restrictions","No pork","Halal","Vegetarian","Vegan"] },
        { key:"schedule", label:"Daily Schedule",   type:"select", opts: ["Early riser","Night owl","Flexible"] },
        { key:"lang",     label:"Languages Spoken", type:"text",   ph:"e.g. English, Twi, Yoruba" },
      ],
    },
  ];
  const cur = steps[step];

  const inputStyle = (val) => ({
    width:"100%", padding:"13px 16px", borderRadius:12,
    border:`1.5px solid ${val ? C.gold : C.border}`,
    fontFamily:"'Outfit',sans-serif", fontSize:14,
    color:C.ink, background:"#fff", outline:"none",
    boxSizing:"border-box", appearance:"none",
    transition:"border-color 0.2s",
  });

  return (
    <div style={{ minHeight:"100vh", background:C.cream, display:"flex", flexDirection:"column" }}>

      {/* Top bar */}
      <div style={{
        background:C.forest, padding:"16px 20px",
        display:"flex", alignItems:"center", gap:14,
      }}>
        <span style={{ fontFamily:"'Cormorant Garamond',serif",
          color:C.amber, fontSize:20, fontWeight:700 }}>Afromatz</span>
        <div style={{ flex:1, display:"flex", gap:5 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              flex:1, height:3, borderRadius:2,
              background: i <= step ? C.gold : "rgba(237,217,163,0.15)",
              transition:"background 0.35s",
            }}/>
          ))}
        </div>
        <span style={{ fontFamily:"'Outfit',sans-serif", fontSize:11,
          color:"rgba(237,217,163,0.45)" }}>{step + 1} / {steps.length}</span>
      </div>

      <div style={{ flex:1, padding:"28px 24px 100px",
        maxWidth:460, width:"100%", margin:"0 auto" }}>

        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:30,
          fontWeight:700, color:C.ink, margin:"0 0 4px" }}>{cur.heading}</h2>
        <p style={{ fontFamily:"'Outfit',sans-serif", color:C.muted,
          fontSize:13, margin:"0 0 28px" }}>{cur.sub}</p>

        {cur.fields.map(f => (
          <div key={f.key} style={{ marginBottom:18 }}>
            <label style={{
              display:"block", fontFamily:"'Outfit',sans-serif", fontSize:11,
              fontWeight:700, color:C.muted, textTransform:"uppercase",
              letterSpacing:1.2, marginBottom:7,
            }}>{f.label}</label>

            {f.type === "select" ? (
              <select value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                style={inputStyle(form[f.key])}>
                <option value="">Select…</option>
                {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input type="text" value={form[f.key]} placeholder={f.ph}
                onChange={e => set(f.key, e.target.value)}
                style={inputStyle(form[f.key])} />
            )}
          </div>
        ))}

        <div style={{ display:"flex", gap:12, marginTop:28 }}>
          {step > 0 && (
            <OutlineBtn onClick={() => setStep(s => s-1)}
              style={{ flex:1, padding:"14px", fontSize:14 }}>← Back</OutlineBtn>
          )}
          <GoldBtn
            onClick={() => step < steps.length-1 ? setStep(s => s+1) : onDone(form)}
            style={{ flex:2, padding:"14px", fontSize:15 }}>
            {step < steps.length-1 ? "Continue →" : "🎉 Find My Matches"}
          </GoldBtn>
        </div>

        {step === 0 && (
          <div style={{
            marginTop:28, background:"rgba(21,43,30,0.06)", borderRadius:14,
            padding:16, border:"1px solid rgba(222,201,138,0.3)", textAlign:"center",
          }}>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
              color:C.muted, marginBottom:10 }}>🔒 Your data is safe with us</p>
            <div style={{ display:"flex", justifyContent:"center", gap:10, flexWrap:"wrap" }}>
              {["ID Verified","Income Check","Background Screen"].map(t => (
                <span key={t} style={{
                  background:"rgba(78,140,104,0.12)", color:C.sage,
                  border:"1px solid rgba(78,140,104,0.25)",
                  borderRadius:20, padding:"2px 9px",
                  fontSize:10, fontWeight:600, fontFamily:"'Outfit',sans-serif",
                }}>{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}