// === BOUTIQUE BACKEND ===
// Express + MongoDB (CommonJS format)

// Gerekli modüller
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Uygulama ayarları
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı (yerel)
mongoose
  .connect("mongodb+srv://goatkuyt_db_user:<ZkzuE3fUPJJuGylG>@cluster0.i6iywdm.mongodb.net/", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB bağlantısı kuruldu"))
  .catch((err) => console.error("❌ MongoDB bağlantı hatası:", err));

// === MODELLER === //
const Product = mongoose.model("Product", {
  name: String,
  price: Number,
  category: String,
  image: String,
  stock: Number,
  desc: String,
});

const Order = mongoose.model("Order", {
  items: Array,
  total: Number,
  discountCode: String,
  createdAt: { type: Date, default: Date.now },
});

// === ROUTES === //

// Test endpoint
app.get("/", (req, res) => {
  res.send("🟢 API Çalışıyor - BOUTIQUE Backend");
});

// Ürünleri listele
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Yeni ürün ekle
app.post("/api/products", async (req, res) => {
  try {
    const p = new Product(req.body);
    await p.save();
    res.json({ ok: true, product: p });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Sipariş kaydet
app.post("/api/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ ok: true, order });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Ürün sil (isteğe bağlı)
app.delete("/api/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) { 
    res.status(500).json({ ok: false, error: err.message });  
  } 
});

// === SUNUCU === //
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`🚀 Backend çalışıyor: http://localhost:${PORT}`)
);
