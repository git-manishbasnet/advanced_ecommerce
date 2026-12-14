
import { Router } from "express";

import {
  getProducts,
  getProduct,
  addProduct,
} from "../controllers/product.controller.js";

const router = Router();

// GET: All products
router.get("/", getProducts);

// GET: Single product
router.get("/:id", getProduct);

// POST: Create product
router.post("/", addProduct);

export default router;
