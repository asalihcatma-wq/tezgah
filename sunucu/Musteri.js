import mongoose from "mongoose";

const musteriSema = new mongoose.Schema(
  {
    ad: { type: String, required: true, trim: true },
    eposta: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "E-posta geçersiz"],
    },
    sifreHash: { type: String, required: true },
  },
  { collection: "musteriler", timestamps: true },
);

export default mongoose.model("Musteri", musteriSema);