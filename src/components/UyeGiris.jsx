import { useState } from "react";
import { useNavigate } from "react-router";

function UyeGiris(props) {
  const navigate = useNavigate();
  const [mod, setMod] = useState("giris");
  const [form, setForm] = useState({ ad: "", eposta: "", sifre: "" });
  const [mesaj, setMesaj] = useState("");
  const [gonderiliyor, setGonderiliyor] = useState(false);

  const kayit = mod === "kayit";

  function degisti(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function gonder(e) {
    e.preventDefault();
    setMesaj("");
    setGonderiliyor(true);
    try {
      const cevap = await fetch(`/api/uye/${kayit ? "kayit" : "giris"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const veri = await cevap.json();
      if (!cevap.ok) {
        setMesaj(veri.mesaj);
        return;
      }
      props.uyeGirdi(veri);
      navigate("/");
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    } finally {
      setGonderiliyor(false);
    }
  }

  return (
    <div className="giris">
      <form className="admin-form" onSubmit={gonder}>
        <h2>{kayit ? "Üye ol" : "Giriş yap"}</h2>
        {kayit && (
          <label>
            Ad soyad
            <input name="ad" value={form.ad} onChange={degisti} required />
          </label>
        )}
        <label>
          E-posta
          <input name="eposta" type="email" autoComplete="email"
            value={form.eposta} onChange={degisti} required />
        </label>
        <label>
          Şifre
          <input name="sifre" type="password" minLength={8}
            autoComplete={kayit ? "new-password" : "current-password"}
            value={form.sifre} onChange={degisti} required />
        </label>
        <button disabled={gonderiliyor}>{kayit ? "Üye ol" : "Giriş yap"}</button>
        {mesaj && <p>{mesaj}</p>}
        <button
          type="button"
          className="mod-degistir"
          onClick={() => {
            setMod(kayit ? "giris" : "kayit");
            setMesaj("");
          }}
        >
          {kayit ? "Zaten üye misin? Giriş yap" : "Hesabın yok mu? Üye ol"}
        </button>
      </form>
    </div>
  );
}

export default UyeGiris;