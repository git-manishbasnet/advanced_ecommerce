
import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/product.routes.js";

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 4000;

// Middleware
app.use(express.json());

// Product routes
app.use("/api/products", productRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
