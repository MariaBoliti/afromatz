import { C } from '../styles';

export default function Navbar({ page, setPage }) {
  const tabs = [
    { key:"home",     icon:"🏠", label:"Home"     },
    { key:"listings", icon:"🔍", label:"Browse"   },
    { key:"messages", icon:"💬", label:"Messages" },
    { key:"profile",  icon:"👤", label:"Profile"  },
  ];

  return (
    <nav style={{
      position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
      width:"100%", maxWidth:480,
      background:C.forest,
      borderTop:`1px solid ${C.leaf}`,
      display:"flex", zIndex:999,
      boxShadow:"0 -4px 24px rgba(0,0,0,0.35)",
    }}>
      {tabs.map(t => (
        <button key={t.key} onClick={() => setPage(t.key)} style={{
          flex:1, padding:"11px 4px 7px",
          background:"transparent", border:"none", cursor:"pointer",
          display:"flex", flexDirection:"column", alignItems:"center", gap:3,
        }}>
          <span style={{
            fontSize:20,
            opacity: page===t.key ? 1 : 0.35,
            transition:"opacity 0.2s",
          }}>{t.icon}</span>
          <span style={{
            fontSize:9, fontFamily:"'Outfit',sans-serif", fontWeight:600,
            letterSpacing:0.7, textTransform:"uppercase",
            color: page===t.key ? C.amber : "rgba(237,217,163,0.35)",
            transition:"color 0.2s",
          }}>{t.label}</span>
          <div style={{
            width:18, height:2, borderRadius:1,
            background: page===t.key ? C.amber : "transparent",
            transition:"background 0.2s",
          }}/>
        </button>
      ))}
    </nav>
  );
}