import Category from "../models/category.model";
import MainCategory from "../models/main-category.model";
import Product from "../models/product.model";
import { ConflictError, NotFoundError } from "../utils/error";

export const getProducts = async () => {
  return await Product.findAll();
};

export const findProduct = async (id: number) => {
  const product = await Product.findByPk(id);
  if (!product) throw new Error("Producto no encontrado");
  return product;
};

export const getProductsByCategory = async (categoryId: number) => {
  const categoryExists = await Category.findByPk(categoryId);
  if (!categoryExists) throw new NotFoundError("Categoría no encontrada");

  const products = await Product.findAll({
    where: { category_id: categoryId },
  });

  return products;
};

export const getProductsByMainCategory = async (mainCategoryId: number) => {
  const mainCategoryExists = await MainCategory.findByPk(mainCategoryId);
  if (!mainCategoryExists) throw new NotFoundError("Main category no encontrada");

  const products = await Product.findAll({
    include: [
      {
        model: Category,
        where: { main_category_id: mainCategoryId },
        attributes: [], 
      },
    ],
  });

  return products;
};

export const createProduct = async (
  name: string,
  price: number,
  category_id: number,
  is_combo = false,
  is_available = true,
  description?: string,
  image_url?: string
) => {
  // Buscar si ya existe un producto con ese nombre
  const existingProduct = await Product.findOne({ where: { name } });

  if (existingProduct) {
    throw new ConflictError("El producto con ese nombre ya existe");
  }

  // Si no existe, creamos el producto
  return await Product.create({
    name,
    price,
    category_id,
    is_combo,
    is_available,
    description,
    image_url,
  });
};
export const updateProduct = async (
  id: number,
  name: string,
  price: number,
  category_id: number,
  is_combo: boolean,
  is_available: boolean,
  description?: string,
  image_url?: string
) => {
  const product = await findProduct(id);
  if (!product) throw new NotFoundError("Producto no encontrado");

  // Validar que no haya otro producto con el mismo nombre
  const existingProduct = await Product.findOne({ where: { name } });
  if (existingProduct && existingProduct.id !== id) {
    throw new ConflictError("El nombre del producto ya existe");
  }

  product.name = name;
  product.price = price;
  product.category_id = category_id;
  product.is_combo = is_combo;
  product.is_available = is_available;
  product.description = description;
  if (image_url !== undefined) product.image_url = image_url;

  return await product.save();
};

export const deleteProduct = async (id: number) => {
  const product = await findProduct(id);
  return await product.destroy();
};

export const searchProducts = async (search?: string) => {
  if (!search) return getProducts();
  return await Product.findAll({
    where: {
      name: {
        $like: `%${search}%`, 
      },
    },
  });
};
