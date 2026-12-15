import UrunKarti from "./UrunKarti.jsx";

function UrunListesi(props) {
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

  return (
    <div className="urun-listesi">
      {props.urunler.map((urun) => (
        <UrunKarti urun={urun} key={urun.id} />
      ))}
    </div>
  );
}

export default UrunListesi;