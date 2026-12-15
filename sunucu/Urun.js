import mongoose from "mongoose";

const urunSema = new mongoose.Schema(
  {
    isim: { type: String, required: true, trim: true },
    fiyat: { type: Number, required: true, min: 0 },
    resim: { type: String, required: true },
    aciklama: { type: String, default: "" },
  },
  { collection: "urunler", toJSON: { virtuals: true } }
);

export default mongoose.model("Urun", urunSema);