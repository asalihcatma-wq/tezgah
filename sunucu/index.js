import express from "express";
import urunler from "./urunler.js";

const app = express();

app.get("/api/urunler", (req, res) => {
  res.json(urunler);
});


app.listen(3000, () => {
  console.log("Sunucu çalışıyor: http://localhost:3000");
});