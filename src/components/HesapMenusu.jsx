import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { User, Package, LogOut, UserPen } from "lucide-react";

function HesapMenusu({ uye, cikisYap }) {
  const [acik, setAcik] = useState(false);
  const kutu = useRef(null);

  useEffect(() => {
    if (!acik) return;
    function disariTiklandi(e) {
      if (!kutu.current.contains(e.target)) setAcik(false);
    }
    document.addEventListener("click", disariTiklandi);
    return () => document.removeEventListener("click", disariTiklandi);
  }, [acik]);

  return (
    <div className="hesap" ref={kutu}>
      <button
        className="cikis-link"
        onClick={() => setAcik(!acik)}
        aria-expanded={acik}
      >
        <User size={20} />
        Hesabım
      </button>

      {acik && (
        <div className="hesap-menu">
          <p className="hesap-ad">{uye.ad}</p>
          <Link to="/siparislerim" onClick={() => setAcik(false)}>
            <Package size={18} />
            Siparişlerim
          </Link>
          <Link to="/hesabim" onClick={() => setAcik(false)}>
            <UserPen size={18} />
            Kullanıcı Bilgilerim
          </Link>
          <button
            onClick={() => {
              setAcik(false);
              cikisYap();
            }}
          >
            <LogOut size={18} />
            Çıkış yap
          </button>
        </div>
      )}
    </div>
  );
}

export default HesapMenusu;
