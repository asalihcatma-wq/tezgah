import { useState } from "react";

function SiparisFormu(props) {
  const [form, setForm] = useState({ ad: "", telefon: "", adres: "" });
  const [mesaj, setMesaj] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);

  function degisti(e) {
    let deger = e.target.value;
    if (e.target.name === "telefon")
      deger = deger.replace(/\D/g, "").slice(0, 11);
    if (e.target.name === "ad") deger = deger.replace(/\d/g, "");
    setForm({ ...form, [e.target.name]: deger });
  }

  async function gonder(e) {
    e.preventDefault();
    setMesaj("");
    setGonderiliyor(true);
    try {
      const headers = { "Content-Type": "application/json" };
      if (props.token) headers.Authorization = `Bearer ${props.token}`;
      const cevap = await fetch("/api/siparisler", {
        method: "POST",
        headers,
        body: JSON.stringify({
          ...form,
          kalemler: props.sepet.map((s) => ({ id: s.id, adet: s.adet })),
        }),
      });
      const veri = await cevap.json();
      if (!cevap.ok) {
        setMesaj(veri.mesaj);
        return;
      }
      const eski = JSON.parse(localStorage.getItem("siparislerim") ?? "[]");
      const yeni = { id: veri.id, telefon: form.telefon };
      localStorage.setItem("siparislerim", JSON.stringify([...eski, yeni]));
      props.siparisVerildi(veri.id);
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    } finally {
      setGonderiliyor(false);
    }
  }

  return (
    <form className="admin-form siparis-formu" onSubmit={gonder}>
      <label>
        Ad soyad
        <input name="ad" value={form.ad} onChange={degisti} required />
      </label>
      <label>
        Telefon
        <input
          name="telefon"
          type="tel"
          value={form.telefon}
          onChange={degisti}
          required
        />
      </label>
      <label>
        Adres
        <textarea
          name="adres"
          rows="3"
          value={form.adres}
          onChange={degisti}
          required
        />
      </label>
      <button disabled={gonderiliyor}>
        {gonderiliyor ? "Gönderiliyor..." : "Siparişi tamamla"}
      </button>
      {mesaj && <p>{mesaj}</p>}
    </form>
  );
}

export default SiparisFormu;
