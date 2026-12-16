import { useState } from "react";
import UrunKarti from "./UrunKarti.jsx";

function sadelestir(yazi) {
  return yazi.toLocaleLowerCase("tr").replaceAll("ı", "i");
}

function UrunListesi(props) {
  const [arama, setArama] = useState("");
  const [kategori, setKategori] = useState("Tümü");

  if (props.durum === "yukleniyor") {
    return <p className="bilgi">Ürünler yükleniyor...</p>;
  }

  if (props.durum === "hata") {
    return (
      <div className="bilgi">
        <p>Ürünler yüklenemedi.</p>
        <button onClick={() => window.location.reload()}>Tekrar dene</button>
      </div>
    );
  }

  const kategoriler = ["Tümü", ...new Set(props.urunler.map((u) => u.kategori))];

  const gorunenler = props.urunler.filter((u) => {
    const aramaUygun = sadelestir(u.isim).includes(sadelestir(arama.trim()));
    const kategoriUygun = kategori === "Tümü" || u.kategori === kategori;
    return aramaUygun && kategoriUygun;
  });

  return (
    <div>
      <div className="filtre">
        <input
          type="search"
          value={arama}
          onChange={(e) => setArama(e.target.value)}
          placeholder="Ürün ara"
          aria-label="Ürün ara"
        />
        <div className="kategoriler">
          {kategoriler.map((k) => (
            <button key={k} className={k === kategori ? "secili" : ""} onClick={() => setKategori(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>

      {gorunenler.length === 0 && <p className="bilgi">Aramana uygun ürün bulunamadı.</p>}

      <div className="urun-listesi">
        {gorunenler.map((urun) => (
          <UrunKarti urun={urun} key={urun.id} />
        ))}
      </div>
    </div>
  );
}

export default UrunListesi;