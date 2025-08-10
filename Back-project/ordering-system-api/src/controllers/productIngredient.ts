import { Request, Response, NextFunction } from "express";
import * as productIngredientService from "../services/productIngredient";

export const createProductIngredientsBulk = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const product_id = parseInt(req.body.product_id, 10);
    const ingredient_ids = req.body.ingredient_ids as number[];

    if (!Array.isArray(ingredient_ids) || ingredient_ids.length === 0) {
      res
        .status(400)
        .json({ message: "Debe proporcionar al menos un ingrediente." });
      return;
    }

    const relations =
      await productIngredientService.createProductIngredientsBulk(
        product_id,
        ingredient_ids
      );

    res.status(201).json({
      message: "Ingredientes asignados correctamente",
      count: relations.length,
      data: relations,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAllIngredientsFromProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product_id = parseInt(req.params.product_id, 10);
    const deletedCount =
      await productIngredientService.deleteAllIngredientsFromProduct(
        product_id
      );

    res
      .status(200)
      .json({ message: "Relaciones eliminadas", count: deletedCount });
  } catch (error) {
    next(error);
  }
};

export const deleteProductIngredientsByIds = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const ids = req.body.ids as number[];

    if (!Array.isArray(ids) || ids.length === 0) {
      res.status(400).json({ message: "Debe proporcionar un arreglo de IDs." });
      return;
    }

    const deleted =
      await productIngredientService.deleteProductIngredientsByIds(ids);

    res.status(200).json({ message: "Relaciones eliminadas", count: deleted });
  } catch (error) {
    next(error);
  }
};

export const getIngredientsByProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product_id = parseInt(req.params.product_id, 10);
    const ingredients = await productIngredientService.findIngredientsByProduct(product_id);

    console.log('🔍 Ingredientes retornados:', JSON.stringify(ingredients, null, 2));

    res.status(200).json(ingredients);
  } catch (error) {
    console.error('❌ Error en getIngredientsByProduct:', error);
    next(error);
  }
};
