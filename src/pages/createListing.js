import { useState } from 'react';
import { C, AUTO_REPLIES, Avatar } from '../styles';

const INIT_CHATS = [
  { name:"Amara Osei",   av:"AO", avc:["#C8922A","#B04832"], time:"2m", unread:2, msgs:[{me:false,text:"Hey! I saw your profile and think we'd be a great match 👋"}] },
  { name:"Fatou Diallo", av:"FD", avc:["#4E8C68","#1E3D2B"], time:"1h", unread:1, msgs:[{me:false,text:"Are you still available for June 1?"}] },
  { name:"Chidi Eze",    av:"CE", avc:["#2A5240","#C8922A"], time:"3h", unread:0, msgs:[{me:false,text:"Cool, let me know when you're free to chat."}] },
  { name:"Ngozi Adeyemi",av:"NA", avc:["#B04832","#C8922A"], time:"5h", unread:0, msgs:[{me:false,text:"Hi! Do you have any questions about the room?"}] },
];

export default function MessagesPage() {
  const [chats,  setChats]  = useState(INIT_CHATS);
  const [active, setActive] = useState(null);
  const [input,  setInput]  = useState("");

  const sendMsg = () => {
    if (!input.trim() || active === null) return;
    const txt = input.trim();
    setChats(prev => prev.map((c,i) =>
      i === active ? { ...c, msgs:[...c.msgs,{me:true,text:txt}], unread:0 } : c
    ));
    setInput("");
    setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setChats(prev => prev.map((c,i) =>
        i === active ? { ...c, msgs:[...c.msgs,{me:false,text:reply}] } : c
      ));
    }, 900);
  };

  // ── Chat View ──
  if (active !== null) {
    const c = chats[active];
    return (
      <div style={{ height:"100vh", display:"flex", flexDirection:"column", background:C.cream }}>
        {/* Chat header */}
        <div style={{
          background:C.forest, padding:"52px 20px 16px",
          display:"flex", alignItems:"center", gap:12, flexShrink:0,
        }}>
          <button onClick={() => setActive(null)} style={{
            background:"transparent", border:"none",
            color:C.cream, fontSize:24, cursor:"pointer", padding:0,
          }}>‹</button>
          <Avatar av={c.av} avc={c.avc} size={38} />
          <div>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:700,
              fontSize:17, color:C.cream, margin:0 }}>{c.name}</p>
            <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:11,
              color:"rgba(237,217,163,0.5)", margin:0 }}>Online</p>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex:1, padding:"16px 16px 80px",
          overflowY:"auto", display:"flex",
          flexDirection:"column", gap:10,
        }}>
          {c.msgs.map((m,i) => (
            <div key={i} style={{ display:"flex", justifyContent:m.me?"flex-end":"flex-start" }}>
              <div style={{
                maxWidth:"72%", padding:"10px 14px",
                fontFamily:"'Outfit',sans-serif", fontSize:14, lineHeight:1.5,
                boxShadow:"0 2px 8px rgba(0,0,0,0.08)",
                borderRadius: m.me ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: m.me
                  ? `linear-gradient(135deg,${C.gold},${C.amber})`
                  : "#fff",
                color:C.ink,
                border: m.me ? "none" : "1px solid rgba(222,201,138,0.3)",
              }}>{m.text}</div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={{
          position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
          width:"100%", maxWidth:480, background:"#fff",
          borderTop:"1px solid rgba(222,201,138,0.35)",
          padding:"12px 16px", display:"flex", gap:10,
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMsg()}
            placeholder="Type a message…"
            style={{
              flex:1, padding:"12px 16px", borderRadius:24,
              border:`1.5px solid ${C.border}`,
              fontFamily:"'Outfit',sans-serif", fontSize:14,
              color:C.ink, background:C.cream, outline:"none",
            }}
          />
          <button onClick={sendMsg} style={{
            width:46, height:46, borderRadius:"50%",
            background:`linear-gradient(135deg,${C.gold},${C.amber})`,
            border:"none", fontSize:16, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
          }}>➤</button>
        </div>
      </div>
    );
  }

  // ── Inbox View ──
  return (
    <div style={{ minHeight:"100vh", background:C.cream, paddingBottom:80 }}>
      <div style={{
        background:`linear-gradient(160deg,${C.forest},${C.forestMid})`,
        padding:"52px 22px 24px",
      }}>
        <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26,
          fontWeight:700, color:C.cream, margin:"0 0 4px" }}>Messages</h2>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:12,
          color:"rgba(237,217,163,0.55)", margin:0 }}>
          Direct connections only — no middlemen.
        </p>
      </div>

      <div>
        {chats.map((c, i) => (
          <div key={i} onClick={() => setActive(i)} style={{
            display:"flex", gap:14, alignItems:"center",
            padding:"15px 20px", background:"#fff",
            borderBottom:"1px solid rgba(222,201,138,0.18)",
            cursor:"pointer", transition:"background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background="rgba(250,244,232,0.7)"}
            onMouseLeave={e => e.currentTarget.style.background="#fff"}
          >
            <Avatar av={c.av} avc={c.avc} size={48} />
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                <span style={{ fontFamily:"'Cormorant Garamond',serif",
                  fontSize:17, fontWeight:700, color:C.ink }}>{c.name}</span>
                <span style={{ fontFamily:"'Outfit',sans-serif",
                  fontSize:11, color:C.muted }}>{c.time}</span>
              </div>
              <p style={{
                fontFamily:"'Outfit',sans-serif", fontSize:13,
                color: c.unread ? C.ink : C.muted,
                fontWeight: c.unread ? 500 : 400,
                margin:0, whiteSpace:"nowrap",
                overflow:"hidden", textOverflow:"ellipsis",
              }}>
                {c.msgs[c.msgs.length-1].text}
              </p>
            </div>
            {c.unread > 0 && (
              <div style={{
                width:20, height:20, borderRadius:"50%",
                background:C.gold, display:"flex",
                alignItems:"center", justifyContent:"center", flexShrink:0,
              }}>
                <span style={{ fontSize:10, fontWeight:700,
                  color:C.ink, fontFamily:"'Outfit',sans-serif" }}>{c.unread}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}