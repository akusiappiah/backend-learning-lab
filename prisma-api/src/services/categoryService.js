import prisma from "../db/prisma.js";

export async function getAllCategories() {
  const categories = await prisma.category.findMany({
    select: {
      categoryId: true,
      categoryName: true,
      description: true,
    },
    orderBy: {
      categoryId: "asc",
    },
  });

  return categories.map((category) => ({
    category_id: category.categoryId,
    category_name: category.categoryName,
    description: category.description,
  }));
}

export async function getCategoryById(categoryId) {
  const category = await prisma.category.findUnique({
    where: {
      categoryId: categoryId,
    },
    select: {
      categoryId: true,
      categoryName: true,
      description: true,
    },
  });

  if (!category) {
    return null;
  }

  return {
    category_id: category.categoryId,
    category_name: category.categoryName,
    description: category.description,
  };
}

export async function getCategoryWithProducts(categoryId) {
  const category = await prisma.category.findUnique({
    where: {
      categoryId: categoryId,
    },
    select: {
      categoryId: true,
      categoryName: true,
      products: {
        select: {
          productId: true,
          productName: true,
          price: true,
          stockQuantity: true,
          isActive: true,
        },
        orderBy: {
          productId: "asc",
        },
      },
    },
  });

  if (!category) {
    return null;
  }

  return {
    category_id: category.categoryId,
    category_name: category.categoryName,
    products: category.products.map((product) => ({
      product_id: product.productId,
      product_name: product.productName,
      price: product.price.toString(),
      stock_quantity: product.stockQuantity,
      is_active: product.isActive,
    })),
  };
}
