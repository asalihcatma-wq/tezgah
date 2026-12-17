import { useState } from "react";
import { useParams } from "react-router";

function UrunDetay(props) {
  const params = useParams();
  const [eklendi, setEklendi] = useState(false);
  const [secili, setSecili] = useState(0);

  if (props.durum === "yukleniyor") {
    return <p className="bilgi">Ürün yükleniyor...</p>;
  }

  if (props.durum === "hata") {
    return (
      <p className="bilgi">Ürün yüklenemedi. Sayfayı yenileyip tekrar dene.</p>
    );
  }

  const urun = props.urunler.find((u) => u.id === params.id);

  if (!urun) {
    return <h2 className="bilgi">Ürün bulunamadı</h2>;
  }

  const resimler = urun.resimler.length > 0 ? urun.resimler : [urun.resim];

  return (
    <div className="urun-detay">
      <div className="galeri">
        <img src={resimler[secili]} alt={urun.isim} />
        <div className="kucuk-resimler">
          {resimler.map((r, i) => (
            <button
              key={r}
              className={i === secili ? "secili" : ""}
              onClick={() => setSecili(i)}
              aria-label={`${i + 1}. fotoğraf`}
            >
              <img src={r} alt="" />
            </button>
          ))}
        </div>
      </div>
      <div className="urun-detay-bilgiler">
        <h2>{urun.isim}</h2>
        <p className="fiyat">Fiyat: {urun.fiyat} TL</p>
        <button
          className={eklendi ? "eklendi" : ""}
          onClick={() => {
            props.sepeteEkle(urun);
            setEklendi(true);
            setTimeout(() => {
              setEklendi(false);
            }, 2000);
          }}
        >
          {eklendi ? "Sepete Eklendi" : "Sepete Ekle"}{" "}
        </button>
        <button className="hemen-al" onClick={() => props.hemenAl(urun)}>
          Hemen Al
        </button>
        <p>{urun.aciklama}</p>
      </div>
    </div>
  );
}
export default UrunDetay;
