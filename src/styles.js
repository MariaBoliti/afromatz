export const C = {
  forest:    "#152B1E",
  forestMid: "#1E3D2B",
  leaf:      "#2A5240",
  sage:      "#4E8C68",
  gold:      "#C8922A",
  amber:     "#E8A83E",
  rust:      "#B04832",
  cream:     "#FAF4E8",
  sand:      "#EDD9A3",
  ink:       "#1C1208",
  muted:     "#7A6845",
  border:    "#DEC98A",
};

export const CITIES = [
  "New York","Atlanta","Chicago","Houston",
  "Washington DC","Dallas","Los Angeles","Charlotte"
];

export const PROFILES = [
  { id:0, name:"Amara Osei",    age:28, flag:"🇬🇭", origin:"Ghana",   city:"Atlanta", budget:"$800–$1,100",   moveIn:"Jun 1",  faith:"Christian",   diet:"No pork",         lang:"English, Twi",    schedule:"Early riser", verified:true,  premium:true,  match:94, bio:"Software engineer, tidy, love Afrobeats & weekend jollof cooking.", av:"AO", avc:["#C8922A","#B04832"] },
  { id:1, name:"Chidi Eze",     age:31, flag:"🇳🇬", origin:"Nigeria", city:"Atlanta", budget:"$900–$1,200",   moveIn:"May 15", faith:"Catholic",    diet:"No restrictions", lang:"English, Igbo",   schedule:"Night owl",   verified:true,  premium:false, match:87, bio:"Finance analyst. Social but responsible. AFCON always on.", av:"CE", avc:["#2A5240","#C8922A"] },
  { id:2, name:"Fatou Diallo",  age:26, flag:"🇸🇳", origin:"Senegal", city:"Atlanta", budget:"$700–$950",     moveIn:"Jul 1",  faith:"Muslim",      diet:"Halal",           lang:"English, Wolof",  schedule:"Flexible",    verified:true,  premium:true,  match:82, bio:"PhD student in public health. Quiet studier, great cook.", av:"FD", avc:["#4E8C68","#1E3D2B"] },
  { id:3, name:"Kwame Asante",  age:33, flag:"🇬🇭", origin:"Ghana",   city:"Atlanta", budget:"$1,000–$1,400", moveIn:"Jun 15", faith:"Christian",   diet:"Vegetarian",      lang:"English, Twi",    schedule:"Early riser", verified:false, premium:false, match:76, bio:"UX Designer, minimalist lifestyle, loves Afrobeats.", av:"KA", avc:["#1E3D2B","#4E8C68"] },
  { id:4, name:"Ngozi Adeyemi", age:29, flag:"🇳🇬", origin:"Nigeria", city:"Houston", budget:"$750–$1,050",   moveIn:"Jun 1",  faith:"Pentecostal", diet:"No pork",         lang:"English, Yoruba", schedule:"Early riser", verified:true,  premium:true,  match:88, bio:"Nurse practitioner. Organized, spiritual, friendly.", av:"NA", avc:["#B04832","#C8922A"] },
  { id:5, name:"Kofi Mensah",   age:30, flag:"🇬🇭", origin:"Ghana",   city:"New York",budget:"$1,100–$1,500", moveIn:"Jul 1",  faith:"Christian",   diet:"No restrictions", lang:"English, Twi",    schedule:"Flexible",    verified:true,  premium:true,  match:85, bio:"Accountant, clean, respectful. Loves hiking and Highlife music.", av:"KM", avc:["#4E8C68","#C8922A"] },
  { id:6, name:"Aisha Bello",   age:27, flag:"🇳🇬", origin:"Nigeria", city:"Houston", budget:"$700–$900",     moveIn:"Jun 1",  faith:"Muslim",      diet:"Halal",           lang:"English, Hausa",  schedule:"Early riser", verified:true,  premium:false, match:80, bio:"Medical student. Quiet, focused, very clean and organized.", av:"AB", avc:["#2A5240","#B04832"] },
];

export const AUTO_REPLIES = [
  "That sounds great! 😊",
  "Let me know your availability.",
  "Perfect, looking forward to connecting!",
  "Thanks for reaching out 🙏",
  "Awesome, talk soon!",
];

// Shared component helpers
export function Avatar({ av, avc, size=44, border=false }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%", flexShrink:0,
      background:`linear-gradient(135deg,${avc[0]},${avc[1]})`,
      display:"flex", alignItems:"center", justifyContent:"center",
      color:"#FAF4E8", fontFamily:"'Cormorant Garamond',serif",
      fontWeight:700, fontSize:size*0.33,
      border: border ? `2px solid #C8922A` : `2px solid rgba(200,146,42,0.25)`,
      boxShadow:"0 2px 8px rgba(0,0,0,0.2)",
    }}>{av}</div>
  );
}

export function Pill({ label, color="#C8922A", sm=false }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center",
      background:`${color}18`, color, border:`1px solid ${color}33`,
      borderRadius:20, padding: sm ? "2px 9px" : "4px 12px",
      fontSize: sm ? 10 : 12, fontWeight:600,
      fontFamily:"'Outfit',sans-serif", whiteSpace:"nowrap",
    }}>{label}</span>
  );
}

export function MatchBar({ pct }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <div style={{flex:1,height:4,borderRadius:2,background:"rgba(222,201,138,0.3)",overflow:"hidden"}}>
        <div style={{width:`${pct}%`,height:"100%",borderRadius:2,
          background:"linear-gradient(90deg,#4E8C68,#C8922A)"}}/>
      </div>
      <span style={{fontSize:12,fontWeight:700,color:"#C8922A",
        fontFamily:"'Outfit',sans-serif",minWidth:32}}>{pct}%</span>
    </div>
  );
}

export function GoldBtn({ children, onClick, style={} }) {
  return (
    <button onClick={onClick} style={{
      background:"linear-gradient(135deg,#C8922A,#E8A83E)",
      border:"none", color:"#1C1208", fontFamily:"'Outfit',sans-serif",
      fontWeight:700, borderRadius:40, cursor:"pointer",
      boxShadow:"0 6px 20px rgba(200,146,42,0.3)",
      ...style,
    }}>{children}</button>
  );
}

export function OutlineBtn({ children, onClick, style={} }) {
  return (
    <button onClick={onClick} style={{
      background:"transparent", border:"1.5px solid #C8922A",
      color:"#C8922A", fontFamily:"'Outfit',sans-serif",
      fontWeight:600, borderRadius:40, cursor:"pointer",
      ...style,
    }}>{children}</button>
  );
}