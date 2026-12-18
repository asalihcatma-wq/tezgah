import { useState, useEffect } from "react";

function Siparislerim() {
  const [siparisler, setSiparisler] = useState([]);
  const [mesaj, setMesaj] = useState("Yükleniyor...");

  useEffect(() => {
    const kayitlar = JSON.parse(localStorage.getItem("siparislerim") ?? "[]");
    fetch("/api/siparislerim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kayitlar }),
    })
      .then((cevap) => {
        if (!cevap.ok) throw new Error("Siparişler alınamadı");
        return cevap.json();
      })
      .then((veri) => {
        setSiparisler(veri);
        setMesaj(veri.length === 0 ? "Henüz siparişin yok" : "");
      })
      .catch(() => setMesaj("Siparişler alınamadı"));
  }, []);

  return (
    <section className="siparisler siparislerim">
      <h2>Siparişlerim</h2>
      {mesaj && <p>{mesaj}</p>}
      {siparisler.map((s) => (
        <article className="siparis" key={s.id}>
          <strong>#{s.id.slice(-6).toUpperCase()} · {s.durum}</strong>
          <span>{new Date(s.tarih).toLocaleString("tr-TR")}</span>
          <ul>
            {s.urunler.map((u) => (
              <li key={u.urunId}>{u.adet} x {u.isim}</li>
            ))}
          </ul>
          <span>Toplam: {s.toplam.toLocaleString("tr-TR")} TL</span>
        </article>
      ))}
    </section>
  );
}

export default Siparislerim;