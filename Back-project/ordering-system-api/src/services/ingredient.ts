import Ingredient from "../models/ingredient.model";
import { Op } from "sequelize";
import { NotFoundError, ConflictError } from "../utils/error";

export const getIngredients = async () => {
  return await Ingredient.findAll();
};

export const findIngredient = async (ingredientId: number) => {
  const ingredient = await Ingredient.findByPk(ingredientId);
  if (!ingredient) throw new NotFoundError("Ingrediente no encontrado");
  return ingredient;
};

export const createIngredient = async (
  name: string,
  is_sauce: boolean = false,
  image_url?: string
) => {
  const existingIngredient = await Ingredient.findOne({
    where: { name },
  });
  if (existingIngredient)
    throw new ConflictError("El nombre del ingrediente ya existe");

  return await Ingredient.create({ name, is_sauce, image_url });
};

export const updateIngredient = async (
  ingredientId: number,
  name: string,
  is_sauce: boolean,
  image_url?: string
) => {
  const ingredient = await Ingredient.findByPk(ingredientId);
  if (!ingredient) throw new NotFoundError("Ingrediente no encontrado");

  const existingIngredient = await Ingredient.findOne({
    where: { name },
  });
  if (existingIngredient && existingIngredient.id !== ingredientId)
    throw new ConflictError("El nombre del ingrediente ya existe");

  await ingredient.update({ name, is_sauce, image_url });
  return ingredient;
};

export const deleteIngredient = async (ingredientId: number) => {
  const ingredient = await Ingredient.findByPk(ingredientId);
  if (!ingredient) throw new NotFoundError("Ingrediente no encontrado");

  await ingredient.destroy();
};

export const searchIngredients = async (
  search?: string,
  limit: number = 10
) => {
  const whereCondition = search
    ? {
        name: { [Op.iLike]: `%${search}%` },
      }
    : {};

  const ingredients = await Ingredient.findAll({
    where: whereCondition,
    limit,
  });
  return ingredients;
};
