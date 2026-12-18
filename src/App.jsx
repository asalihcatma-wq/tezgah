import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, Link, useNavigate } from "react-router";
import UrunListesi from "./components/UrunListesi.jsx";
import UrunDetay from "./components/UrunDetay.jsx";
import Sepet from "./components/Sepet.jsx";
import Admin from "./components/Admin.jsx";
import Siparislerim from "./components/Siparislerim.jsx";

function App() {
  const navigate = useNavigate();
  const [urunler, setUrunler] = useState([]);
  const [durum, setDurum] = useState("yukleniyor");

  useEffect(() => {
    fetch("/api/urunler")
      .then((cevap) => {
        if (!cevap.ok) throw new Error("Sunucu hatası");
        return cevap.json();
      })
      .then((veri) => {
        setUrunler(veri);
        setDurum("hazir");
      })
      .catch(() => setDurum("hata"));
  }, []);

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
      setSepet(
        sepet.map((s) => (s.id === urun.id ? { ...s, adet: s.adet + 1 } : s)),
      );
    } else {
      setSepet([...sepet, { ...urun, adet: 1 }]);
    }
  }
  function adetDegistir(id, yeniAdet) {
    if (yeniAdet < 0 || yeniAdet > 999) return;
    setSepet(sepet.map((s) => (s.id === id ? { ...s, adet: yeniAdet } : s)));
  }
  function urunEklendi(yeni) {
    setUrunler([...urunler, yeni]);
  }
  function urunSilindi(id) {
    setUrunler(urunler.filter((u) => u.id !== id));
  }
  function sepettenSil(id) {
    setSepet(sepet.filter((s) => s.id !== id));
  }
  function hemenAl(urun) {
    const sepette = sepet.some((s) => s.id === urun.id);
    if (!sepette) sepeteEkle(urun);
    navigate("/sepet");
  }
  const guncelSepet = sepet.map((s) => ({
    ...s,
    ...urunler.find((u) => u.id === s.id),
  }));
  const toplamFiyat = guncelSepet.reduce(
    (toplam, urun) => toplam + urun.fiyat * urun.adet,
    0,
  );
  const toplamAdet = guncelSepet.reduce(
    (toplam, urun) => toplam + urun.adet,
    0,
  );

  return (
    <div>
      <header className="ustbar">
        <h1>Tezgah</h1>
        <nav className="ust-linkler">
          <Link to="/siparislerim" className="sepet-link">
            Siparişlerim
          </Link>
          <Link to="/sepet" className="sepet-link">
            Sepetim ({toplamAdet})
          </Link>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={<UrunListesi urunler={urunler} durum={durum} />}
        />
        <Route
          path="/urun/:id"
          element={
            <UrunDetay
              urunler={urunler}
              durum={durum}
              sepeteEkle={sepeteEkle}
              hemenAl={hemenAl}
            />
          }
        />
        <Route
          path="/sepet"
          element={
            <Sepet
              sepet={guncelSepet}
              toplamFiyat={toplamFiyat}
              adetDegistir={adetDegistir}
              sepettenSil={sepettenSil}
              sepetiBosalt={() => setSepet([])}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <Admin
              urunler={urunler}
              urunEklendi={urunEklendi}
              urunSilindi={urunSilindi}
            />
          }
        />
        <Route path="/siparislerim" element={<Siparislerim />} />
      </Routes>
    </div>
  );
}

export default App;
