// Deneme verisi: kayıtlı ürünlere örnek stok ve eski fiyat yazar.

import mongoose from "mongoose";
import Urun from "./Urun.js";

await mongoose.connect(process.env.MONGODB_URI);

const urunler = await Urun.find();

for (let i = 0; i < urunler.length; i++) {
  const u = urunler[i];
  u.stok = i % 9 === 0 ? 2 : 25;
  u.eskiFiyat = i % 4 === 0 ? Math.round(u.fiyat * 1.25) : 0;
  await u.save();
}

console.log(`${urunler.length} ürün güncellendi.`);
await mongoose.disconnect();