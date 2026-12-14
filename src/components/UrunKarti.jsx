import { useNavigate } from "react-router";

function UrunKarti(props) {
  const navigate = useNavigate();
  return ( <div  className="urun-karti"  onClick={() => navigate(`/urun/${props.urun.id}`)}> {/*template literal*/} 
           <img src={props.urun.resim} alt={props.urun.isim} />
            <h2>{props.urun.isim}</h2>
            <p>Fiyat: {props.urun.fiyat}  TL</p> 
          </div>);
}

export default UrunKarti;
