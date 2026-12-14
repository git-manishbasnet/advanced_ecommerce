
import type { CreateProductInput } from "../schemas/product.schema.js";

type Product = CreateProductInput & {
  id: number;
};

// Temporary in-memory product data
const products: Product[] = [
  {
    id: 1,
    name: "Classic Sneakers",
    price: 3500,
    category: "Footwear",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 2500,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 4000,
    category: "Accessories",
  },
  {
    id: 4,
    name: "Travel Backpack",
    price: 1800,
    category: "Bags",
  },
  {
    id: 5,
    name: "Gaming Mouse",
    price: 1200,
    category: "Electronics",
  },
];

// Get all products
export function getAllProducts() {
  return products;
}

// Get one product by ID
export function getProductById(id: number) {
  return products.find((product) => product.id === id);
}

// Create a product
export function createProduct(data: CreateProductInput) {
  const newProduct: Product = {
    id: products.length + 1,
    ...data,
  };

  products.push(newProduct);

  return newProduct;
}
