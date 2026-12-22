import { useState, useEffect } from "react";
import "./App.css";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useSearchParams,
  useLocation,
} from "react-router";
import UrunListesi from "./components/UrunListesi.jsx";
import UrunDetay from "./components/UrunDetay.jsx";
import Sepet from "./components/Sepet.jsx";
import Admin from "./components/Admin.jsx";
import Siparislerim from "./components/Siparislerim.jsx";
import UyeGiris from "./components/UyeGiris.jsx";
import { User, Package, ShoppingCart } from "lucide-react";
import HesapMenusu from "./components/HesapMenusu.jsx";
import HesapBilgileri from "./components/HesapBilgileri.jsx";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [urunler, setUrunler] = useState([]);
  const [durum, setDurum] = useState("yukleniyor");
  const [uye, setUye] = useState(() =>
    JSON.parse(localStorage.getItem("uye") ?? "null"),
  );

  function uyeGirdi(veri) {
    localStorage.setItem("uye", JSON.stringify(veri));
    setUye(veri);
  }

  function cikisYap() {
    localStorage.removeItem("uye");
    setUye(null);
  }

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

  const kategoriler = [...new Set(urunler.map((u) => u.kategori))];
  const seciliKategori = params.get("kategori");

  const aranan = params.get("ara") ?? "";
  const tumUrunler = location.pathname === "/" && !seciliKategori && !aranan;

  function aramaYap(e) {
    e.preventDefault();
    const kelime = e.target.ara.value.trim();
    navigate(kelime ? `/?ara=${encodeURIComponent(kelime)}` : "/");
  }

  return (
    <div>
      <header className="ustbar">
        <div className="ustbar-satir">
          <Link to="/" className="logo">
            tezgah
          </Link>

          <form className="ust-arama" role="search" onSubmit={aramaYap}>
            <input
              key={aranan}
              name="ara"
              type="search"
              defaultValue={aranan}
              placeholder="Ürün ara"
              aria-label="Ürün ara"
            />
            <button>Ara</button>
          </form>

          <nav className="ust-linkler">
            {!uye && (
              <Link to="/siparislerim">
                <Package size={20} />
                Siparişlerim
              </Link>
            )}
            <Link to="/sepet" className="sepet-link">
              <ShoppingCart size={20} />
              Sepetim
              {toplamAdet > 0 && <span className="rozet">{toplamAdet}</span>}
            </Link>
            {uye ? (
              <HesapMenusu uye={uye} cikisYap={cikisYap} />
            ) : (
              <Link to="/uye">
                <User size={20} />
                Giriş Yap
              </Link>
            )}
          </nav>
        </div>

        <nav className="kategori-seridi">
          <Link to="/" className={tumUrunler ? "secili" : ""}>
            Tüm Ürünler
          </Link>
          {kategoriler.map((k) => (
            <Link
              key={k}
              to={`/?kategori=${encodeURIComponent(k)}`}
              className={k === seciliKategori ? "secili" : ""}
            >
              {k}
            </Link>
          ))}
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
              token={uye?.token}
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
        <Route
          path="/siparislerim"
          element={<Siparislerim token={uye?.token} />}
        />{" "}
        <Route path="/uye" element={<UyeGiris uyeGirdi={uyeGirdi} />} />
        <Route
          path="/hesabim"
          element={<HesapBilgileri uye={uye} uyeGirdi={uyeGirdi} />}
        />
      </Routes>
    </div>
  );
}

export default App;
