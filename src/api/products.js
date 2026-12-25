// This file contains API calls related to products.

const PRODUCTS_URL = `${import.meta.env.BASE_URL}data/products.json`;

// Get all products
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Could not load the products. Please try again later.");
  }

  return await response.json();
}

// Get a single product by ID
export async function getProductById(id) {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Could not load the products. Please try again later.");
  }

  const products = await response.json();
  return products.find((product) => product.id === id);
}

// Get one group: tea, teaware, or set

export async function getProductsByCategory(category) {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Could not load the products. Please try again later.");
  }

  const products = await response.json();
  return products.filter((product) => product.category === category);
}
