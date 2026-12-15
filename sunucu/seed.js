import mongoose from "mongoose";
import Urun from "./Urun.js";
import urunler from "./urunler.js";

await mongoose.connect(process.env.MONGODB_URI);

const sayi = await Urun.countDocuments();

if (sayi > 0) {
  console.log(`Veritabanında zaten ${sayi} ürün var, ekleme yapılmadı.`);
} else {
  await Urun.insertMany(
    urunler.map((u) => ({ isim: u.isim, fiyat: u.fiyat, resim: u.resim, aciklama: u.aciklama }))
  );
  console.log(`${urunler.length} ürün eklendi.`);
}

await mongoose.disconnect();