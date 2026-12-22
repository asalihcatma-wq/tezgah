import { useState } from "react";
import SiparisFormu from "./SiparisFormu.jsx";

function Sepet(props) {
  const [siparisNo, setSiparisNo] = useState("");

  function siparisVerildi(id) {
    setSiparisNo(id);
    props.sepetiBosalt();
  }

  if (siparisNo) {
    return (
      <h2 className="sepet-bos">
        Siparişin alındı. Sipariş no: {siparisNo.slice(-6).toUpperCase()}
      </h2>
    );
  }
  if (props.sepet.length === 0) {
    return <h2 className="sepet-bos">Sepetin boş</h2>;
  }

  return (
    <div className="sepet-sayfasi">
      <div className="sepet-liste">
        {props.sepet.map((s) => (
          <div className="sepet-satir" key={s.id}>
            <img src={s.resim} alt={s.isim} />
            <h2>{s.isim}</h2>
            <div className="adet-secici">
              <button
                disabled={s.adet <= 1}
                onClick={() => props.adetDegistir(s.id, s.adet - 1)}
              >
                -
              </button>
              <input
                inputMode="numeric"
                aria-label="Adet"
                value={s.adet === 0 ? "" : s.adet}
                onChange={(e) =>
                  props.adetDegistir(
                    s.id,
                    Number(e.target.value.replace(/\D/g, "")),
                  )
                }
                onBlur={() => {
                  if (s.adet === 0) props.sepettenSil(s.id);
                }}
              />
              <button
                disabled={s.adet >= 999}
                onClick={() => props.adetDegistir(s.id, s.adet + 1)}
              >
                +
              </button>
            </div>
            <span className="fiyat">{s.fiyat * s.adet} TL</span>
            <button className="sil" onClick={() => props.sepettenSil(s.id)}>
              Sil
            </button>
          </div>
        ))}
      </div>

      <div className="sepet-ozet">
        <h2>Sepet Özeti</h2>
        <p>Toplam: {props.toplamFiyat} TL</p>
        <SiparisFormu
          sepet={props.sepet}
          siparisVerildi={siparisVerildi}
          token={props.token}
        />{" "}
      </div>
    </div>
  );
}
export default Sepet;
