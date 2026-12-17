import { useState } from "react";
import Giris from "./Giris.jsx";
import Siparisler from "./Siparisler.jsx";

const bosForm = { isim: "", fiyat: "", resim: "", aciklama: "" };

function Admin(props) {
  const [token, setToken] = useState(() => sessionStorage.getItem("token"));
  const [form, setForm] = useState(bosForm);
  const [mesaj, setMesaj] = useState("");

  function girisYapildi(yeniToken) {
    sessionStorage.setItem("token", yeniToken);
    setToken(yeniToken);
  }

  function cikis() {
    sessionStorage.removeItem("token");
    setToken(null);
    setMesaj("");
  }

  function alanDegisti(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function kaydet(e) {
    e.preventDefault();
    try {
      const cevap = await fetch("/api/urunler", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...form, fiyat: Number(form.fiyat) }),
      });
      if (cevap.status === 401) return cikis();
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

  async function sil(urun) {
    if (!window.confirm(`"${urun.isim}" silinsin mi?`)) return;
    try {
      const cevap = await fetch(`/api/urunler/${urun.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (cevap.status === 401) return cikis();
      if (!cevap.ok) {
        setMesaj("Ürün silinemedi");
        return;
      }
      props.urunSilindi(urun.id);
      setMesaj("Ürün silindi");
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    }
  }

  if (!token) return <Giris girisYapildi={girisYapildi} />;

  return (
    <div className="admin">
      <form className="admin-form" onSubmit={kaydet}>
        <h2>Yeni ürün</h2>
        <label>
          İsim{" "}
          <input
            name="isim"
            value={form.isim}
            onChange={alanDegisti}
            required
          />
        </label>
        <label>
          Fiyat (TL){" "}
          <input
            name="fiyat"
            type="number"
            min="1"
            step="0.01"
            value={form.fiyat}
            onChange={alanDegisti}
            required
          />
        </label>
        <label>
          Resim yolu{" "}
          <input
            name="resim"
            value={form.resim}
            onChange={alanDegisti}
            placeholder="/urunler/urun1.png"
            required
          />
        </label>
        <label>
          Açıklama{" "}
          <textarea
            name="aciklama"
            rows="3"
            value={form.aciklama}
            onChange={alanDegisti}
          />
        </label>
        <button>Ekle</button>
        {mesaj && <p>{mesaj}</p>}
      </form>

      <div className="admin-liste">
        <Siparisler token={token} />
        <h2>Ürünler ({props.urunler.length})</h2>
        <button className="sil" onClick={cikis}>
          Çıkış yap
        </button>
        {props.urunler.map((u) => (
          <div className="sepet-satir" key={u.id}>
            <img src={u.resim} alt={u.isim} />
            <h2>{u.isim}</h2>
            <span className="fiyat">{u.fiyat} TL</span>
            <button className="sil" onClick={() => sil(u)}>
              Sil
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
