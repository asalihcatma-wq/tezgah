import { useState, useEffect } from "react";
import { DURUMLAR } from "../durumlar.js";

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

  async function durumDegistir(id, durum) {
    try {
      const cevap = await fetch(`/api/siparisler/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ durum }),
      });
      if (!cevap.ok) {
        setMesaj("Durum değiştirilemedi");
        return;
      }
      setSiparisler(
        siparisler.map((s) => (s.id === id ? { ...s, durum: durum } : s)),
      );
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    }
  }
  return (
    <section className="siparisler">
      <h2>Siparişler ({siparisler.length})</h2>
      {mesaj && <p>{mesaj}</p>}
      {siparisler.map((s) => (
        <article className="siparis" key={s.id}>
          <strong>
            #{s.id.slice(-6).toUpperCase()} · {s.toplam.toLocaleString("tr-TR")}{" "}
            TL
          </strong>
          <span>{new Date(s.createdAt).toLocaleString("tr-TR")}</span>
          <span>
            {s.ad} · {s.telefon}
          </span>
          <span>{s.adres}</span>
          <select
            value={s.durum}
            onChange={(e) => durumDegistir(s.id, e.target.value)}
            aria-label="Sipariş durumu"
          >
            {DURUMLAR.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <ul>
            {s.urunler.map((u) => (
              <li key={u.urunId}>
                {u.adet} x {u.isim}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default Siparisler;
