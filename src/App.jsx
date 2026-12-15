import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, Link} from "react-router";
import urunler from "./urunler.js";
import UrunKarti from "./components/UrunKarti.jsx";
import UrunDetay from "./components/UrunDetay.jsx";
import Sepet from "./components/Sepet.jsx";




function App() {
const [sepet, setSepet] = useState(() => {
  const kayitli = localStorage.getItem("sepet");
  return kayitli ? JSON.parse(kayitli) : [];
});

useEffect(() => {
  localStorage.setItem("sepet", JSON.stringify(sepet));
}, [sepet]);

useEffect(() => {
  function defterDegisti(e) {
    if (e.key === "sepet") {
      setSepet(e.newValue ? JSON.parse(e.newValue) : []);
    }
  }

  window.addEventListener("storage", defterDegisti);
  return () => window.removeEventListener("storage", defterDegisti);
}, []);

   function sepeteEkle(urun) {
  const bulunan = sepet.find((s) => s.id === urun.id);

  if (bulunan) {
    setSepet(sepet.map((s) =>
      s.id === urun.id ? { ...s, adet: s.adet + 1 } : s
    ));
  } else {
    setSepet([...sepet, { ...urun, adet: 1 }]);
  }
}
function adetDegistir(id, yeniAdet) {
  if (yeniAdet < 0 || yeniAdet > 999) return;
  setSepet(sepet.map((s) =>
    s.id === id ? { ...s, adet: yeniAdet } : s
  ));
}

function sepettenSil(id) {
  setSepet(sepet.filter((s) => s.id !== id));
}

const toplamFiyat  = sepet.reduce((toplam, urun) => toplam + urun.fiyat * urun.adet, 0);
const toplamAdet = sepet.reduce((toplam, urun) => toplam + urun.adet, 0);

  
  return (
    <div>
      <header className="ustbar">
        <h1>Tezgah</h1>
        <Link to="/sepet" className="sepet-link">Sepetim ({toplamAdet})</Link>
      </header>

      <Routes>
        <Route path="/" element={
          <div className="urun-listesi">
            {urunler.map((urun) => (
              <UrunKarti urun={urun} key={urun.id} />
            ))}
          </div>
        } />
        <Route path="/urun/:id" element={<UrunDetay sepeteEkle={sepeteEkle} />} />
       <Route path="/sepet" element={<Sepet sepet={sepet} toplamFiyat={toplamFiyat} adetDegistir={adetDegistir} sepettenSil={sepettenSil}  />} />
        
      </Routes>
    </div>
  );
}

export default App;
