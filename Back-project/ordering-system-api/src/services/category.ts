import Category from "../models/category.model";
import MainCategory from "../models/main-category.model";
import { NotFoundError, ConflictError } from "../utils/error";

export const getAllCategories = async () => {
  return await Category.findAll({
    include: [{ model: MainCategory, as: "mainCategory" }],
  });
};

export const findCategoryById = async (id: number) => {
  const category = await Category.findByPk(id, {
    include: [{ model: MainCategory, as: "mainCategory" }],
  });
  if (!category) throw new NotFoundError("Categoría no encontrada");
  return category;
};

export const findByMainCategoryId = async (mainCategoryId: number) => {
  const mainCategory = await MainCategory.findByPk(mainCategoryId);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");

  const categories = await Category.findAll({
    where: { main_category_id: mainCategoryId },
    include: [{ model: MainCategory, as: "mainCategory" }],
  });

  return categories;
};


export const createCategory = async (
  name: string,
  main_category_id: number
) => {
  const mainCategory = await MainCategory.findByPk(main_category_id);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");

  const existingCategory = await Category.findOne({ where: { name } });
  if (existingCategory)
    throw new ConflictError("El nombre de la categoría ya existe");

  return await Category.create({ name, main_category_id });
};

export const updateCategory = async (
  id: number,
  name: string,
  main_category_id: number
) => {
  const category = await Category.findByPk(id);
  if (!category) throw new NotFoundError("Categoría no encontrada");

  const mainCategory = await MainCategory.findByPk(main_category_id);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");

  const existingCategory = await Category.findOne({ where: { name } });
  if (existingCategory && existingCategory.id !== id)
    throw new ConflictError("El nombre de la categoría ya existe");

  await category.update({ name, main_category_id });
  return category;
};

export const deleteCategory = async (id: number) => {
  const category = await Category.findByPk(id);
  if (!category) throw new NotFoundError("Categoría no encontrada");
  await category.destroy();
};

