const express = require("express")
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const app = express();
const orderRoutes = require("./routes/order.routes");
const userRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");

const connectDb = require("./config/db");

const allowedOrigins = [
  "https://ecommerce-frontend-ruddy-kappa.vercel.app",
  "http://localhost:5173",
];

// Development: allow all origins to simplify local testing. For production, replace with a strict allowlist.
app.use(cors());

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5000;

app.use("/api/order", orderRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/products", productRoutes);
app.get("/", (req, res) => {
  res.send("Hello world");
});

app.listen(PORT, () => {
  connectDb();
  console.log(`Server running on http://localhost:${PORT}`);
});
