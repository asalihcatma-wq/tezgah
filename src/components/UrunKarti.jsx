import { Link } from "react-router";

function UrunKarti(props) {
  const { id, isim, kategori, fiyat, eskiFiyat, stok, resim } = props.urun;
  const indirim = eskiFiyat > fiyat ? Math.round(((eskiFiyat - fiyat) / eskiFiyat) * 100) : 0;
  const kargoBedava = fiyat >= 500;

  return (
    <Link to={`/urun/${id}`} className="urun-karti" target="_blank">
      <div className="kart-resim">
        <img src={resim} alt={isim} />
        {indirim > 0 && <span className="kart-indirim">%{indirim} indirim</span>}
      </div>
      <div className="kart-bilgi">
        <span className="kart-kategori">{kategori}</span>
        <h2>{isim}</h2>
        {kargoBedava && <span className="kart-kargo">Kargo bedava</span>}
        {stok > 0 && stok <= 5 && <span className="kart-stok">Son {stok} ürün</span>}
        <div className="kart-fiyat">
          {indirim > 0 && <del>{eskiFiyat.toLocaleString("tr-TR")} TL</del>}
          <strong>{fiyat.toLocaleString("tr-TR")} TL</strong>
        </div>
      </div>
    </Link>
  );
}

export default UrunKarti;