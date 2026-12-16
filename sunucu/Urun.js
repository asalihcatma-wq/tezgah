import mongoose from "mongoose";

const urunSema = new mongoose.Schema(
  {
    isim: { type: String, required: true, trim: true },
    fiyat: { type: Number, required: true, min: 0 },
    eskiFiyat: { type: Number, default: 0, min: 0 },
    stok: { type: Number, default: 20, min: 0 },
    resim: { type: String, required: true },
    resimler: { type: [String], default: [] },
    kategori: { type: String, default: "Diğer" },
    aciklama: { type: String, default: "" },
  },
  { collection: "urunler", toJSON: { virtuals: true } },
);

export default mongoose.model("Urun", urunSema);