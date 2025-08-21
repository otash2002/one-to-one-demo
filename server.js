const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes"); 
const path = require("path");

const app = express(); // <-- BUNI OLDIN YARATISH SHART!

app.use(express.json());

// Statik fayllar uchun public papkani ulash
app.use(express.static(path.join(__dirname, "public"))); // <-- endi bu to'g'ri ishlaydi
app.use(express.json());

// MongoDB ga ulanish
mongoose.connect("mongodb://127.0.0.1:27017/onetoonedb")
  .then(() => console.log("MongoDB ulandi "))
  .catch(err => console.error("MongoDB xato:", err));

// Routerni ulash
app.use("/api", userRoutes);
app.use("/api", postRoutes);

// Serverni ishga tushirish
app.listen(3001, () => console.log("Server 3001-portda ishlayapti "));
