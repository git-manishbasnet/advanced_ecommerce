
import type { Request, Response } from "express";

import {
  getAllProducts,
  getProductById,
  createProduct,
} from "../services/product.service.js";

import { createProductSchema } from "../schemas/product.schema.js";

// GET: Retrieve all products
export function getProducts(req: Request, res: Response) {
  const products = getAllProducts();

  res.json(products);
}

// GET: Retrieve one product
export function getProduct(req: Request, res: Response) {
  const productId = Number(req.params.id);

  const product = getProductById(productId);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json(product);
}

// POST: Create a new product
export function addProduct(req: Request, res: Response) {
  const result = createProductSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: result.error.flatten().fieldErrors,
    });
  }

  const newProduct = createProduct(result.data);

  res.status(201).json(newProduct);
}
