import { useState } from "react";

function Giris(props) {
  const [sifre, setSifre] = useState("");
  const [mesaj, setMesaj] = useState("");

  async function girisYap(e) {
    e.preventDefault();
    try {
      const cevap = await fetch("/api/giris", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sifre }),
      });
      const veri = await cevap.json();
      if (!cevap.ok) {
        setMesaj(veri.mesaj);
        return;
      }
      props.girisYapildi(veri.token);
    } catch {
      setMesaj("Sunucuya ulaşılamadı");
    }
  }

  return (
    <div className="giris">
      <form className="admin-form" onSubmit={girisYap}>
        <h2>Admin girişi</h2>
        <label>
          Şifre
          <input
            type="password"
            autoComplete="current-password"
            value={sifre}
            onChange={(e) => setSifre(e.target.value)}
            required
          />
        </label>
        <button>Giriş yap</button>
        {mesaj && <p>{mesaj}</p>}
      </form>
    </div>
  );
}

export default Giris;