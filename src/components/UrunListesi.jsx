import { useSearchParams } from "react-router";
import UrunKarti from "./UrunKarti.jsx";

function sadelestir(yazi) {
  return yazi.toLocaleLowerCase("tr").replaceAll("ı", "i");
}

function UrunListesi(props) {
  const [params] = useSearchParams();
  const arama = params.get("ara") ?? "";
  const kategori = params.get("kategori") ?? "Tümü";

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

  const gorunenler = props.urunler.filter((u) => {
    const aramaUygun = sadelestir(u.isim).includes(sadelestir(arama.trim()));
    const kategoriUygun = kategori === "Tümü" || u.kategori === kategori;
    return aramaUygun && kategoriUygun;
  });

  return (
    <div>
      {arama && (
        <p className="sonuc-baslik">
          "{arama}" için {gorunenler.length} ürün bulundu
        </p>
      )}

      {gorunenler.length === 0 && (
        <p className="bilgi">Aramana uygun ürün bulunamadı.</p>
      )}

      <div className="urun-listesi">
        {gorunenler.map((urun) => (
          <UrunKarti urun={urun} key={urun.id} />
        ))}
      </div>
    </div>
  );
}

export default UrunListesi;
