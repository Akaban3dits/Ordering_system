import ProductIngredient from "../models/product-ingredient.model";
import Product from "../models/product.model";
import Ingredient from "../models/ingredient.model";
import { NotFoundError, ConflictError } from "../utils/error";

// Crear relaciones en lote
export const createProductIngredientsBulk = async (
  product_id: number,
  ingredient_ids: number[]
) => {
  const existingRelations = await ProductIngredient.findAll({
    where: {
      product_id,
      ingredient_id: ingredient_ids,
    },
  });

  const existingIngredientIds = new Set(
    existingRelations.map((rel) => rel.ingredient_id)
  );

  const newRelations = ingredient_ids
    .filter((id) => !existingIngredientIds.has(id))
    .map((ingredient_id) => ({ product_id, ingredient_id }));

  return await ProductIngredient.bulkCreate(newRelations);
};

// Eliminar todas las relaciones de un producto
export const deleteAllIngredientsFromProduct = async (product_id: number) => {
  return await ProductIngredient.destroy({ where: { product_id } });
};

// O eliminar múltiples relaciones por IDs
export const deleteProductIngredientsByIds = async (ids: number[]) => {
  return await ProductIngredient.destroy({ where: { id: ids } });
};

export const findIngredientsByProduct = async (product_id: number) => {
  const productIngredients = await ProductIngredient.findAll({
    where: { product_id },
    include: [
      {
        model: Ingredient,
        as: "ingredient",
        attributes: ["id", "name", "image_url", "is_sauce"],
      },
    ],
  });

  return productIngredients.map((pi: any) => pi.ingredient); 
};
