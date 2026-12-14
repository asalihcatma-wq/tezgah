import { useState } from "react";
import { useParams } from "react-router";
import urunler from "../urunler.js";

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
 export default UrunDetay;