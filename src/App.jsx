import { useState } from "react";
import "./App.css";
import { Routes, Route, Link, useNavigate, useParams } from "react-router";

const urunler = [
    {
      id: 1,
      isim: "çaydanlık",
      fiyat: 100,
      resim: "/urunler/urun1.png",
      aciklama: "Zebra desenli çaydanlık. 1 yıl garantilidir.",
    },
    {
      id: 2,
      isim: "çaydanlık 2",
      fiyat: 200,
      resim: "/urunler/urun2.png",
      aciklama: "Garantisi 1 yıldır. Paslanmaz çelikten üretilmiştir.",
    },
    {
      id: 3,
      isim: "çaydanlık 3",
      fiyat: 300,
      resim: "/urunler/urun3.png",
      aciklama: "Paslanmaz çelikten üretilmiştir. 2 yıl garantilidir.",
    },
  ];


  function UrunKarti(props) {
  const navigate = useNavigate();
  return ( <div  className="urun-karti"  onClick={() => navigate(`/urun/${props.urun.id}`)}> {/*template literal*/} 
           <img src={props.urun.resim} alt={props.urun.isim} />
            <h2>{props.urun.isim}</h2>
            <p>Fiyat: {props.urun.fiyat}  TL</p> 
          </div>);
}

function UrunDetay(props) {
  const params = useParams();
  const [eklendi, setEklendi] = useState(false);
  const urun = urunler.find((u) => u.id === parseInt(params.id));

  if (!urun) {
    return <h2>Ürün bulunamadı</h2>;
  }

  return (
    <div className="urun-detay">
      <img src={urun.resim} alt={urun.isim} />
      <div className="urun-detay-bilgiler">
      <h2>{urun.isim}</h2>
      <p className="fiyat">Fiyat: {urun.fiyat} TL</p>
      <button className={eklendi ? "eklendi" : ""} onClick={() => {
        props.sepeteEkle(urun);
        setEklendi(true);
        setTimeout(() => {
          setEklendi(false);
        }, 2000);
      }}> 
    {eklendi ? "Sepete Eklendi" : "Sepete Ekle"}      </button>
      <p>{urun.aciklama}</p>
      </div>
    </div>
  );
}

function Sepet(props) {
  if (props.sepet.length === 0) {
    return <h2 className="sepet-bos">Sepetin boş</h2>;
  }

  return (
    <div className="sepet-sayfasi">
      <div className="sepet-liste">
        {props.sepet.map((s) => (
          <div className="sepet-satir" key={s.id}>
            <img src={s.resim} alt={s.isim} />
            <h2>{s.isim}</h2>
            <div className="adet-secici">
  <button disabled={s.adet === 1} onClick={() => props.adetDegistir(s.id, s.adet - 1)}>-</button>
  <input
  inputMode="numeric"
  aria-label="Adet"
  value={s.adet === 0 ? "" : s.adet}
  onChange={(e) => props.adetDegistir(s.id, Number(e.target.value.replace(/\D/g, "")))}
  onBlur={() => { if (s.adet === 0) props.sepettenSil(s.id); }}
/>
  <button onClick={() => props.adetDegistir(s.id, s.adet + 1)}>+</button>
</div>
            <span className="fiyat">{s.fiyat * s.adet} TL</span>
            <button className="sil" onClick={() => props.sepettenSil(s.id)}>Sil</button>
          </div>
          
        ))}
      </div>

      <div className="sepet-ozet">
        <h2>Sepet Özeti</h2>
        <p>Toplam: {props.toplamFiyat} TL</p>
      </div>
    </div>
  );
}


function App() {
  const [sepet, setSepet] = useState([]);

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
