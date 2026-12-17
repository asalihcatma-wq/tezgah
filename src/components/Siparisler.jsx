import { useState, useEffect } from "react";

function Siparisler({ token }) {
  const [siparisler, setSiparisler] = useState([]);
  const [mesaj, setMesaj] = useState("Yükleniyor...");

  useEffect(() => {
    fetch("/api/siparisler", { headers: { Authorization: `Bearer ${token}` } })
      .then((cevap) => {
        if (!cevap.ok) throw new Error("Siparişler alınamadı");
        return cevap.json();
      })
      .then((veri) => {
        setSiparisler(veri);
        setMesaj(veri.length === 0 ? "Henüz sipariş yok" : "");
      })
      .catch(() => setMesaj("Siparişler alınamadı, çıkış yapıp tekrar gir"));
  }, [token]);

  return (
    <section className="siparisler">
      <h2>Siparişler ({siparisler.length})</h2>
      {mesaj && <p>{mesaj}</p>}
      {siparisler.map((s) => (
        <article className="siparis" key={s.id}>
          <strong>
            #{s.id.slice(-6).toUpperCase()} · {s.toplam.toLocaleString("tr-TR")} TL
          </strong>
          <span>{new Date(s.createdAt).toLocaleString("tr-TR")}</span>
          <span>{s.ad} · {s.telefon}</span>
          <span>{s.adres}</span>
          <ul>
            {s.urunler.map((u) => (
              <li key={u.urunId}>{u.adet} x {u.isim}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default Siparisler;