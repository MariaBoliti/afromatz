import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/home';
import Listings from './pages/listings';
import ProfileDetail from './pages/profile';
import Login from './pages/login';
import Messages from './pages/createListing';
import MyProfile from './pages/profile2';

/* ── Google Fonts ── */
const link = document.createElement("link");
link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Outfit:wght@300;400;500;600;700&display=swap";
link.rel  = "stylesheet";
document.head.appendChild(link);

/* ── Global reset ── */
const style = document.createElement("style");
style.textContent = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #111; display: flex; justify-content: center; font-family: 'Outfit', sans-serif; }
  input::placeholder { color: rgba(122,104,69,0.5); }
  select::-ms-expand { display: none; }
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(200,146,42,0.3); border-radius: 2px; }
`;
document.head.appendChild(style);

/* ── Splash Screen ── */
function Splash({ onNext }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 80); }, []);

  return (
    <div style={{
      minHeight:"100vh", background:"#152B1E",
      display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      padding:32, position:"relative", overflow:"hidden", textAlign:"center",
    }}>
      {/* Rings */}
      {[280,420,560].map((s,i) => (
        <div key={i} style={{
          position:"absolute", width:s, height:s, borderRadius:"50%",
          border:`1px solid rgba(200,146,42,${0.06+i*0.04})`,
          top:"50%", left:"50%", transform:"translate(-50%,-50%)",
          pointerEvents:"none",
        }}/>
      ))}
      <div style={{ position:"absolute", top:55, right:35,
        fontSize:80, opacity:0.06, pointerEvents:"none" }}>🌍</div>
      <div style={{ position:"absolute", bottom:110, left:28,
        fontSize:55, opacity:0.05, pointerEvents:"none" }}>🌍</div>

      <div style={{
        position:"relative", zIndex:1, maxWidth:340,
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(20px)",
        transition:"all 0.6s cubic-bezier(.22,.84,.44,1)",
      }}>
        <div style={{
          width:88, height:88, borderRadius:"50%",
          background:"linear-gradient(135deg,#C8922A,#B04832)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:40, margin:"0 auto 28px",
          boxShadow:"0 0 50px rgba(200,146,42,0.4)",
        }}>🌍</div>

        <h1 style={{
          fontFamily:"'Cormorant Garamond',serif",
          fontSize:54, fontWeight:700, color:"#FAF4E8",
          letterSpacing:"-1px", lineHeight:1, margin:"0 0 8px",
        }}>Afromatz</h1>

        <p style={{
          fontFamily:"'Outfit',sans-serif", fontSize:11,
          color:"#E8A83E", letterSpacing:4, textTransform:"uppercase",
          margin:"0 0 30px",
        }}>Find your people. Find your home.</p>

        <p style={{
          fontFamily:"'Outfit',sans-serif", fontSize:15,
          color:"rgba(237,217,163,0.6)", lineHeight:1.8,
          margin:"0 auto 40px", maxWidth:300,
        }}>
          Safe, verified roommate matching — built for Africans in the diaspora. 8 U.S. cities.
        </p>

        <button onClick={onNext} style={{
          width:"100%", padding:"16px", borderRadius:40, marginBottom:16,
          background:"linear-gradient(135deg,#C8922A,#E8A83E)",
          border:"none", color:"#1C1208", fontWeight:700,
          fontFamily:"'Outfit',sans-serif", fontSize:16, cursor:"pointer",
          boxShadow:"0 8px 32px rgba(200,146,42,0.4)", letterSpacing:0.4,
        }}>Create Free Account</button>

        <p style={{
          fontFamily:"'Outfit',sans-serif",
          color:"rgba(237,217,163,0.35)", fontSize:13, margin:"0 0 28px",
        }}>
          Already have an account?{" "}
          <span onClick={onNext} style={{ color:"#E8A83E", cursor:"pointer", fontWeight:600 }}>
            Sign in
          </span>
        </p>

        <div style={{ display:"flex", justifyContent:"center", gap:18, flexWrap:"wrap" }}>
          {["🔒 ID Verified","🤝 No Middleman","🌍 Culturally Built"].map(t => (
            <span key={t} style={{
              fontFamily:"'Outfit',sans-serif", fontSize:10,
              color:"rgba(237,217,163,0.4)", letterSpacing:0.4,
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Root App ── */
export default function App() {
  const [flow,      setFlow]      = useState("splash");  // splash | onboard | app
  const [page,      setPage]      = useState("home");
  const [user,      setUser]      = useState(null);
  const [detailId,  setDetailId]  = useState(null);
  const [prevPage,  setPrevPage]  = useState("listings");

  const goToDetail = (id) => {
    setPrevPage(page);
    setDetailId(id);
    setPage("detail");
  };

  const navPages = ["home","listings","messages","profile"];

  /* Splash → Onboarding */
  if (flow === "splash") {
    return (
      <div style={{ width:"100%", maxWidth:480, minHeight:"100vh" }}>
        <Splash onNext={() => setFlow("onboard")} />
      </div>
    );
  }

  /* Onboarding */
  if (flow === "onboard") {
    return (
      <div style={{ width:"100%", maxWidth:480, minHeight:"100vh" }}>
        <Login onDone={(data) => {
          setUser(data);
          setFlow("app");
        }} />
      </div>
    );
  }

  /* Main App */
  return (
    <div style={{ width:"100%", maxWidth:480, minHeight:"100vh", position:"relative" }}>

      {page === "home"     && <Home     user={user} setPage={setPage} setDetailId={goToDetail} />}
      {page === "listings" && <Listings setPage={setPage} setDetailId={goToDetail} />}
      {page === "messages" && <Messages />}
      {page === "profile"  && <MyProfile user={user} />}
      {page === "detail"   && (
        <ProfileDetail
          detailId={detailId}
          setPage={setPage}
          prevPage={prevPage}
        />
      )}

      {/* Hide nav on detail screen */}
      {navPages.includes(page) && (
        <Navbar page={page} setPage={setPage} />
      )}
    </div>
  );
}