import express from "express";
import mongoose from "mongoose";
import Urun from "./Urun.js";

const app = express();
app.use(express.json());

app.get("/api/urunler", async (req, res) => {
  const urunler = await Urun.find();
  res.json(urunler);
});

app.post("/api/urunler", async (req, res) => {
  const { isim, fiyat, resim, aciklama } = req.body;

  try {
    const urun = await Urun.create({ isim, fiyat, resim, aciklama });
    res.status(201).json(urun);
  } catch (hata) {
    res.status(400).json({ mesaj: hata.message });
  }
});

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB'ye bağlanıldı");

  app.listen(3000, () => {
    console.log("Sunucu çalışıyor: http://localhost:3000");
  });
} catch (hata) {
  console.error("MongoDB'ye bağlanılamadı:", hata.message);
}