import { useState, useEffect } from "react";
import { Link } from "react-router";

function HesapBilgileri({ uye, uyeGirdi }) {
  const token = uye?.token;
  const [form, setForm] = useState({
    ad: "",
    eposta: "",
    telefon: "",
    mevcutSifre: "",
    yeniSifre: "",
  });
  const [mesaj, setMesaj] = useState("");
  const [ilkEposta, setIlkEposta] = useState("");

  useEffect(() => {
    if (!token) return;
    fetch("/api/uye/ben", { headers: { Authorization: `Bearer ${token}` } })
      .then((cevap) => {
        if (!cevap.ok) throw new Error("Bilgiler alınamadı");
        return cevap.json();
      })
      .then((veri) => {
        setForm((eski) => ({
          ...eski,
          ad: veri.ad,
          eposta: veri.eposta,
          telefon: veri.telefon,
        }));
        setIlkEposta(veri.eposta);
      })
      .catch(() => setMesaj("Bilgiler alınamadı, tekrar giriş yap"));
  }, [token]);

  if (!token) {
    return (
      <p className="bilgi">
        Bu sayfa için <Link to="/uye">giriş yapmalısın</Link>.
      </p>
    );
  }

  function degisti(e) {
    let deger = e.target.value;
    if (e.target.name === "telefon")
      deger = deger.replace(/\D/g, "").slice(0, 11);
    setForm({ ...form, [e.target.name]: deger });
  }

  const hassas = form.eposta !== ilkEposta || form.yeniSifre !== "";

  async function kaydet(e) {
    e.preventDefault();
    setMesaj("");
    try {
      const cevap = await fetch("/api/uye/ben", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const veri = await cevap.json();
      if (!cevap.ok) {
        setMesaj(veri.mesaj);
        return;
      }
      uyeGirdi({ ...uye, ad: veri.ad });
      setIlkEposta(veri.eposta);
      setForm({ ...form, mevcutSifre: "", yeniSifre: "" });
      setMesaj("Bilgilerin güncellendi");
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    }
  }

  return (
    <div className="giris">
      <form className="admin-form" onSubmit={kaydet}>
        <h2>Kullanıcı Bilgilerim</h2>
        <label>
          Ad soyad
          <input name="ad" value={form.ad} onChange={degisti} required />
        </label>
        <label>
          E-posta
          <input
            name="eposta"
            type="email"
            value={form.eposta}
            onChange={degisti}
            required
          />
        </label>
        <label>
          Cep telefonu
          <input
            name="telefon"
            type="tel"
            inputMode="numeric"
            placeholder="05XXXXXXXXX"
            value={form.telefon}
            onChange={degisti}
          />
        </label>
        <label>
          Yeni şifre (değiştirmeyeceksen boş bırak)
          <input
            name="yeniSifre"
            type="password"
            minLength={8}
            autoComplete="new-password"
            value={form.yeniSifre}
            onChange={degisti}
          />
        </label>
        {hassas && (
          <label>
            Mevcut şifren (e-posta ya da şifre değiştiği için)
            <input
              name="mevcutSifre"
              type="password"
              autoComplete="current-password"
              value={form.mevcutSifre}
              onChange={degisti}
              required
            />
          </label>
        )}
        <button>Kaydet</button>
        {mesaj && <p>{mesaj}</p>}
      </form>
    </div>
  );
}

export default HesapBilgileri;
