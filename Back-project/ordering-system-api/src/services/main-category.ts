import MainCategory from "../models/main-category.model";
import { NotFoundError, ConflictError } from "../utils/error";

export const getAllMainCategories = async () => {
  return await MainCategory.findAll();
};

export const findMainCategoryById = async (id: number) => {
  const mainCategory = await MainCategory.findByPk(id);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");
  return mainCategory;
};

export const createMainCategory = async (name: string) => {
  const existingCategory = await MainCategory.findOne({ where: { name } });
  if (existingCategory)
    throw new ConflictError("El nombre de la categoría ya existe");
  return await MainCategory.create({ name });
};

export const updateMainCategory = async (id: number, name: string) => {
  const mainCategory = await MainCategory.findByPk(id);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");

  const existingCategory = await MainCategory.findOne({ where: { name } });
  if (existingCategory && existingCategory.id !== id)
    throw new ConflictError("El nombre de la categoría ya existe");

  await mainCategory.update({ name });
  return mainCategory;
};

export const deleteMainCategory = async (id: number) => {
  const mainCategory = await MainCategory.findByPk(id);
  if (!mainCategory)
    throw new NotFoundError("Categoría principal no encontrada");
  await mainCategory.destroy();
};
