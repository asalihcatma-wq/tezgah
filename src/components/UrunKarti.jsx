import { Link } from "react-router";

function UrunKarti(props) {
  return (
    <Link to={`/urun/${props.urun.id}`} className="urun-karti" target="_blank">
      <img src={props.urun.resim} alt={props.urun.isim} />
      <h2>{props.urun.isim}</h2>
      <p>Fiyat: {props.urun.fiyat} TL</p>
    </Link>
  );
  
}

export default UrunKarti;