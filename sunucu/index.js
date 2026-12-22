import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import Urun from "./Urun.js";
import Siparis from "./Siparis.js";
import bcrypt from "bcryptjs";
import Musteri from "./Musteri.js";

const { ADMIN_SIFRE, JWT_GIZLI, MONGODB_URI } = process.env;

if (!ADMIN_SIFRE || !JWT_GIZLI) {
  throw new Error(".env dosyasında ADMIN_SIFRE veya JWT_GIZLI eksik");
}

const app = express();
app.use(express.json());

function girisGerekli(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  try {
    const veri = jwt.verify(token, JWT_GIZLI);
    if (veri.rol !== "admin") throw new Error("Admin değil");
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

function uyeIdBul(req) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  try {
    const veri = jwt.verify(token, JWT_GIZLI);
    return veri.rol === "musteri" ? veri.id : null;
  } catch {
    return null;
  }
}

function uyeCevabi(musteri) {
  const token = jwt.sign({ rol: "musteri", id: musteri.id }, JWT_GIZLI, {
    expiresIn: "7d",
  });
  return { token, ad: musteri.ad };
}

app.post("/api/uye/kayit", async (req, res) => {
  try {
    const { ad, eposta, sifre } = req.body;
    if (typeof sifre !== "string" || sifre.length < 8) {
      return res.status(400).json({ mesaj: "Şifre en az 8 karakter olmalı" });
    }
    if (Buffer.byteLength(sifre) > 72) {
      return res.status(400).json({ mesaj: "Şifre çok uzun" });
    }
    const sifreHash = await bcrypt.hash(sifre, 10);
    const musteri = await Musteri.create({ ad, eposta, sifreHash });
    res.status(201).json(uyeCevabi(musteri));
  } catch (hata) {
    if (hata.code === 11000) {
      return res
        .status(400)
        .json({ mesaj: "Bu e-posta ile zaten üye olunmuş" });
    }
    const ilkHata = Object.values(hata.errors ?? {})[0];
    res.status(400).json({ mesaj: ilkHata?.message ?? "Kayıt olunamadı" });
  }
});

app.post("/api/uye/giris", async (req, res) => {
  const { eposta, sifre } = req.body ?? {};
  const musteri = await Musteri.findOne({
    eposta: String(eposta).toLowerCase().trim(),
  });
  const dogru =
    musteri && (await bcrypt.compare(String(sifre), musteri.sifreHash));
  if (!dogru) {
    return res.status(401).json({ mesaj: "E-posta veya şifre yanlış" });
  }
  res.json(uyeCevabi(musteri));
});

app.get("/api/uye/ben", async (req, res) => {
  const musteri = await Musteri.findById(uyeIdBul(req));
  if (!musteri) {
    return res.status(401).json({ mesaj: "Önce giriş yapmalısın" });
  }
  res.json({
    ad: musteri.ad,
    eposta: musteri.eposta,
    telefon: musteri.telefon,
  });
});

app.patch("/api/uye/ben", async (req, res) => {
  try {
    const musteri = await Musteri.findById(uyeIdBul(req));
    if (!musteri) {
      return res.status(401).json({ mesaj: "Önce giriş yapmalısın" });
    }

    const { ad, telefon, eposta, mevcutSifre, yeniSifre } = req.body;
    const yeniEposta = String(eposta).toLowerCase().trim();
    const hassas = yeniEposta !== musteri.eposta || Boolean(yeniSifre);

    if (hassas) {
      const dogru = await bcrypt.compare(
        String(mevcutSifre),
        musteri.sifreHash,
      );
      if (!dogru) {
        return res.status(400).json({ mesaj: "Mevcut şifren yanlış" });
      }
    }

    if (yeniSifre) {
      if (typeof yeniSifre !== "string" || yeniSifre.length < 8) {
        return res
          .status(400)
          .json({ mesaj: "Yeni şifre en az 8 karakter olmalı" });
      }
      if (Buffer.byteLength(yeniSifre) > 72) {
        return res.status(400).json({ mesaj: "Yeni şifre çok uzun" });
      }
      musteri.sifreHash = await bcrypt.hash(yeniSifre, 10);
    }

    musteri.ad = ad;
    musteri.telefon = telefon;
    musteri.eposta = yeniEposta;
    await musteri.save();
    res.json({
      ad: musteri.ad,
      eposta: musteri.eposta,
      telefon: musteri.telefon,
    });
  } catch (hata) {
    if (hata.code === 11000) {
      return res
        .status(400)
        .json({ mesaj: "Bu e-posta başka bir hesapta kayıtlı" });
    }
    const ilkHata = Object.values(hata.errors ?? {})[0];
    res
      .status(400)
      .json({ mesaj: ilkHata?.message ?? "Bilgiler güncellenemedi" });
  }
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

app.post("/api/siparisler", async (req, res) => {
  try {
    const { ad, telefon, adres, kalemler } = req.body;
    if (!Array.isArray(kalemler) || kalemler.length === 0) {
      return res.status(400).json({ mesaj: "Sepet boş" });
    }

    // Sepetteki ürünlerin gerçek hâlini veritabanından al
    const bulunanlar = await Urun.find({
      _id: { $in: kalemler.map((k) => k.id) },
    });
    const satirlar = [];
    let toplam = 0;

    for (const kalem of kalemler) {
      const urun = bulunanlar.find((u) => u.id === kalem.id);
      if (!urun)
        return res
          .status(400)
          .json({ mesaj: "Sepette satıştan kalkmış ürün var" });
      if (!Number.isInteger(kalem.adet) || kalem.adet < 1) {
        return res.status(400).json({ mesaj: "Adet geçersiz" });
      }
      if (kalem.adet > urun.stok) {
        return res
          .status(400)
          .json({ mesaj: `${urun.isim} için yeterli stok yok` });
      }
      urun.stok -= kalem.adet;
      toplam += urun.fiyat * kalem.adet;
      satirlar.push({
        urunId: urun.id,
        isim: urun.isim,
        fiyat: urun.fiyat,
        adet: kalem.adet,
      });
    }

    const siparis = await Siparis.create({
      ad,
      telefon,
      adres,
      urunler: satirlar,
      toplam,
      musteriId: uyeIdBul(req),
    });
    for (const urun of bulunanlar) await urun.save();
    res.status(201).json({ id: siparis.id, toplam });
  } catch (hata) {
    console.error(hata);
    const ilkHata = Object.values(hata.errors ?? {})[0];
    res
      .status(400)
      .json({ mesaj: ilkHata?.message ?? "Sipariş oluşturulamadı" });
  }
});

app.get("/api/siparisler", girisGerekli, async (req, res) => {
  res.json(await Siparis.find().sort({ createdAt: -1 }));
});

app.patch("/api/siparisler/:id", girisGerekli, async (req, res) => {
  try {
    const siparis = await Siparis.findByIdAndUpdate(
      req.params.id,
      { durum: req.body.durum },
      { returnDocument: "after", runValidators: true },
    );
    if (!siparis) return res.status(404).json({ mesaj: "Sipariş bulunamadı" });
    res.json(siparis);
  } catch {
    res.status(400).json({ mesaj: "Geçersiz durum" });
  }
});

app.get("/api/uye/siparisler", async (req, res) => {
  const musteriId = uyeIdBul(req);
  if (!musteriId) {
    return res.status(401).json({ mesaj: "Önce giriş yapmalısın" });
  }
  const siparisler = await Siparis.find({ musteriId: musteriId }).sort({
    createdAt: -1,
  });
  res.json(
    siparisler.map((s) => ({
      id: s.id,
      tarih: s.createdAt,
      durum: s.durum,
      toplam: s.toplam,
      urunler: s.urunler,
    })),
  );
});
app.post("/api/siparislerim", async (req, res) => {
  try {
    const { kayitlar } = req.body;
    const bulunanlar = await Siparis.find({
      _id: { $in: kayitlar.map((k) => k.id) },
    }).sort({ createdAt: -1 });
    const benim = bulunanlar.filter((s) =>
      kayitlar.some((k) => k.id === s.id && k.telefon === s.telefon),
    );
    res.json(
      benim.map((s) => ({
        id: s.id,
        tarih: s.createdAt,
        durum: s.durum,
        toplam: s.toplam,
        urunler: s.urunler,
      })),
    );
  } catch {
    res.status(400).json({ mesaj: "Siparişler alınamadı" });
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
