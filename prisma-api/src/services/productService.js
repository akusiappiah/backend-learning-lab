import prisma from "../db/prisma.js";

export async function getAllProducts(filters = {}) {
  const { categoryId, minPrice, maxPrice } = filters;

  const where = {};

  // Filter by category ID
  if (categoryId !== undefined) {
    where.categoryId = categoryId;
  }

  // Filter by price range
  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};

    if (minPrice !== undefined) {
      where.price.gte = minPrice;
    }

    if (maxPrice !== undefined) {
      where.price.lte = maxPrice;
    }
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: {
      productId: "asc",
    },
  });

  // Preserve the original API response structure
  return products.map((product) => ({
    product_id: product.productId,
    product_name: product.productName,
    category_id: product.categoryId,
    price: product.price.toFixed(2),
    stock_quantity: product.stockQuantity,
    is_active: product.isActive,
    created_at: product.createdAt,
  }));
}

export async function getProductById(productId) {
  const product = await prisma.product.findUnique({
    where: {
      productId: productId,
    },
  });

  if (!product) {
    return null;
  }

  return {
    product_id: product.productId,
    product_name: product.productName,
    category_id: product.categoryId,
    price: product.price.toFixed(2),
    stock_quantity: product.stockQuantity,
    is_active: product.isActive,
    created_at: product.createdAt,
  };
}

export async function createProduct(productData) {
  const product = await prisma.product.create({
    data: {
      productName: productData.product_name.trim(),
      categoryId: productData.category_id,
      price: productData.price,
      stockQuantity: productData.stock_quantity,
      isActive:
        productData.is_active === undefined ? true : productData.is_active,
    },
  });

  return {
    product_id: product.productId,
    product_name: product.productName,
    category_id: product.categoryId,
    price: product.price.toFixed(2),
    stock_quantity: product.stockQuantity,
    is_active: product.isActive,
    created_at: product.createdAt,
  };
}

export async function updateProduct(productId, productData) {
  const product = await prisma.product.update({
    where: {
      productId: productId,
    },
    data: {
      productName: productData.product_name.trim(),
      categoryId: productData.category_id,
      price: productData.price,
      stockQuantity: productData.stock_quantity,
      isActive: productData.is_active,
    },
  });

  return {
    product_id: product.productId,
    product_name: product.productName,
    category_id: product.categoryId,
    price: product.price.toFixed(2),
    stock_quantity: product.stockQuantity,
    is_active: product.isActive,
    created_at: product.createdAt,
  };
}

export async function patchProduct(productId, productData) {
  const data = {};

  if (productData.product_name !== undefined) {
    data.productName = productData.product_name.trim();
  }

  if (productData.category_id !== undefined) {
    data.categoryId = productData.category_id;
  }

  if (productData.price !== undefined) {
    data.price = productData.price;
  }

  if (productData.stock_quantity !== undefined) {
    data.stockQuantity = productData.stock_quantity;
  }

  if (productData.is_active !== undefined) {
    data.isActive = productData.is_active;
  }

  const product = await prisma.product.update({
    where: {
      productId: productId,
    },
    data,
  });

  return {
    product_id: product.productId,
    product_name: product.productName,
    category_id: product.categoryId,
    price: product.price.toFixed(2),
    stock_quantity: product.stockQuantity,
    is_active: product.isActive,
    created_at: product.createdAt,
  };
}
