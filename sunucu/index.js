import express from "express";
import mongoose from "mongoose";
import Urun from "./Urun.js";

const app = express();

app.get("/api/urunler", async (req, res) => {
  const urunler = await Urun.find();
  res.json(urunler);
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