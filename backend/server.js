const dotenv = require("dotenv");
const path = require("path");

const isLocal = process.argv.includes("--local");

const envResult = dotenv.config({
  path: path.join(
    __dirname,
    isLocal ? ".env.development.local" : ".env"
  ),
  override: isLocal
});

if (isLocal) {
  if (envResult.error) {
    throw new Error("Development environment file is missing");
  }

  if (process.env.MONGO_URI !==
      "mongodb://127.0.0.1:27017/sahayak_dev") {
    throw new Error("Unsafe development database configuration");
  }
}

const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

connectDB();

const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());
// app.use(helmet());

// Middlewares
app.use(express.json());

app.use(
  cors({
    origin: [
      "https://sahayak-app-2026.web.app",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);


//app.use(helmet());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Sahayak API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
