import mongoose from "mongoose";
export const DURUMLAR = ["Alındı", "Hazırlanıyor", "Kargoda", "Teslim edildi"];

const siparisSema = new mongoose.Schema(
  {
    ad: {
      type: String,
      required: true,
      trim: true,
      match: [/^[\p{L} .'-]{3,60}$/u, "Ad soyad sadece harflerden oluşmalı"],
    },
    telefon: {
      type: String,
      required: true,
      match: [/^05\d{9}$/, "Telefon 05 ile başlayan 11 rakam olmalı"],
    },
    adres: {
      type: String,
      required: true,
      trim: true,
      minlength: [10, "Adres çok kısa"],
      match: [/\p{L}{3}/u, "Adrese mahalle ve sokak adını da yaz"],
    },
    urunler: [{ urunId: String, isim: String, fiyat: Number, adet: Number }],
    toplam: { type: Number, required: true },
    durum: { type: String, enum: DURUMLAR, default: "Alındı" },
    musteriId: { type: String, default: null },
  },
  { collection: "siparisler", timestamps: true, toJSON: { virtuals: true } },
);

export default mongoose.model("Siparis", siparisSema);
