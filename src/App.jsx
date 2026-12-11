import { useState } from "react";
import "./App.css";
import { Routes, Route, useNavigate, useParams } from "react-router";

const urunler = [
    {
      id: 1,
      isim: "çaydanlık",
      fiyat: 100,
      resim: "/urunler/urun1.png",
      aciklama: "Zebra desenli çaydanlık. 1 yıl garantilidir.",
    },
    {
      id: 2,
      isim: "çaydanlık 2",
      fiyat: 200,
      resim: "/urunler/urun2.png",
      aciklama: "Garantisi 1 yıldır. Paslanmaz çelikten üretilmiştir.",
    },
    {
      id: 3,
      isim: "çaydanlık 3",
      fiyat: 300,
      resim: "/urunler/urun3.png",
      aciklama: "Paslanmaz çelikten üretilmiştir. 2 yıl garantilidir.",
    },
  ];


  function UrunKarti(props) {
  const navigate = useNavigate();
  return ( <div  className="urun-karti"  onClick={() => navigate(`/urun/${props.urun.id}`)}> {/*template literal*/} 
           <img src={props.urun.resim} alt={props.urun.isim} />
            <h2>{props.urun.isim}</h2>
            <p>Fiyat: {props.urun.fiyat}  TL</p> 
          </div>);
}

function UrunDetay(props) {
  const params = useParams();
  const urun = urunler.find((u) => u.id === parseInt(params.id));

  if (!urun) {
    return <h2>Ürün bulunamadı</h2>;
  }

  return (
    <div className="urun-detay">
      <img src={urun.resim} alt={urun.isim} />
      <div className="urun-detay-bilgiler">
      <h2>{urun.isim}</h2>
      <p className="fiyat">Fiyat: {urun.fiyat} TL</p>
      <button onClick={() => props.sepeteEkle(urun)}> 
        Sepete Ekle
      </button>
      <p>{urun.aciklama}</p>
      </div>
    </div>
  );
}


function App() {
  const [sepet, setSepet] = useState([]);

  function sepeteEkle(urun) {
    setSepet([...sepet, urun]);
  }


  
  
  
  return (
    <div>
      <header className="ustbar">
        <h1>Tezgah</h1>
      <span>sepetim: {sepet.length}</span> 
      </header>
       <Routes>
  <Route path="/" element={
   <div className="urun-listesi">
        {urunler.map((urun) => ( 
          <UrunKarti urun={urun} key={urun.id} />
        ))
        }
      </div>
  } />
  <Route path="/urun/:id" element={<UrunDetay  sepeteEkle={sepeteEkle} />} /> 
</Routes>

    </div>
  );
}

export default App;
