import mongoose from "mongoose";
import Urun from "./Urun.js";
import urunler from "./urunler.js";

await mongoose.connect(process.env.MONGODB_URI);

const kayitlilar = await Urun.find();
const isimler = kayitlilar.map((u) => u.isim);
const yeniler = urunler.filter((u) => !isimler.includes(u.isim));

await Urun.insertMany(yeniler.map((u) => ({ ...u, resim: u.resimler[0] })));
console.log(`${yeniler.length} ürün eklendi.`);

await mongoose.disconnect();
