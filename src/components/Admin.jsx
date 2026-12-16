import { useState } from "react";

const bosForm = { isim: "", fiyat: "", resim: "", aciklama: "" };

function Admin(props) {
  const [form, setForm] = useState(bosForm);
  const [mesaj, setMesaj] = useState("");

  function alanDegisti(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function kaydet(e) {
    e.preventDefault();
    try {
      const cevap = await fetch("/api/urunler", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, fiyat: Number(form.fiyat) }),
      });
      const veri = await cevap.json();
      if (!cevap.ok) {
        setMesaj(veri.mesaj);
        return;
      }
      props.urunEklendi(veri);
      setForm(bosForm);
      setMesaj("Ürün eklendi");
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    }
  }

  return (
    <div className="admin">
      <form className="admin-form" onSubmit={kaydet}>
        <h2>Yeni ürün</h2>
        <label>İsim <input name="isim" value={form.isim} onChange={alanDegisti} required /></label>
        <label>Fiyat (TL) <input name="fiyat" type="number" min="1" step="0.01" value={form.fiyat} onChange={alanDegisti} required /></label>
        <label>Resim yolu <input name="resim" value={form.resim} onChange={alanDegisti} placeholder="/urunler/urun1.png" required /></label>
        <label>Açıklama <textarea name="aciklama" rows="3" value={form.aciklama} onChange={alanDegisti} /></label>
        <button>Ekle</button>
        {mesaj && <p>{mesaj}</p>}
      </form>

      <div className="admin-liste">
        <h2>Ürünler ({props.urunler.length})</h2>
        {props.urunler.map((u) => (
          <div className="sepet-satir" key={u.id}>
            <img src={u.resim} alt={u.isim} />
            <h2>{u.isim}</h2>
            <span className="fiyat">{u.fiyat} TL</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;