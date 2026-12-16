import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import Urun from "./Urun.js";

const { ADMIN_SIFRE, JWT_GIZLI, MONGODB_URI } = process.env;

if (!ADMIN_SIFRE || !JWT_GIZLI) {
  throw new Error(".env dosyasında ADMIN_SIFRE veya JWT_GIZLI eksik");
}

const app = express();
app.use(express.json());

function girisGerekli(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  try {
    jwt.verify(token, JWT_GIZLI);
  } catch {
    return res.status(401).json({ mesaj: "Önce giriş yapmalısın" });
  }
  next();
}

app.post("/api/giris", (req, res) => {
  if (req.body?.sifre !== ADMIN_SIFRE) {
    return res.status(401).json({ mesaj: "Şifre yanlış" });
  }
  const token = jwt.sign({ rol: "admin" }, JWT_GIZLI, { expiresIn: "8h" });
  res.json({ token });
});

app.get("/api/urunler", async (req, res) => {
  const urunler = await Urun.find();
  res.json(urunler);
});

app.post("/api/urunler", girisGerekli, async (req, res) => {
  const { isim, fiyat, resim, aciklama } = req.body;

  try {
    const urun = await Urun.create({ isim, fiyat, resim, aciklama });
    res.status(201).json(urun);
  } catch (hata) {
    res.status(400).json({ mesaj: hata.message });
  }
});

app.delete("/api/urunler/:id", girisGerekli, async (req, res) => {
  try {
    const silinen = await Urun.findByIdAndDelete(req.params.id);
    if (!silinen) return res.status(404).json({ mesaj: "Ürün bulunamadı" });
    res.json(silinen);
  } catch {
    res.status(400).json({ mesaj: "Ürün silinemedi" });
  }
});

try {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB'ye bağlanıldı");

  app.listen(3000, () => {
    console.log("Sunucu çalışıyor: http://localhost:3000");
  });
} catch (hata) {
  console.error("MongoDB'ye bağlanılamadı:", hata.message);
}