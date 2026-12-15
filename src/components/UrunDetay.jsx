import { useState } from "react";
import { useParams } from "react-router";

function UrunDetay(props) {
  const params = useParams();
  const [eklendi, setEklendi] = useState(false);

  if (props.durum === "yukleniyor") {
    return <p className="bilgi">Ürün yükleniyor...</p>;
  }

  if (props.durum === "hata") {
    return <p className="bilgi">Ürün yüklenemedi. Sayfayı yenileyip tekrar dene.</p>;
  }

  const urun = props.urunler.find((u) => u.id === parseInt(params.id));

  if (!urun) {
    return <h2 className="bilgi">Ürün bulunamadı</h2>;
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
 export default UrunDetay;