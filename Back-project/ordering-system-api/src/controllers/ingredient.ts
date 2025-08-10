import { Request, Response, NextFunction } from "express";
import * as ingredientService from "../services/ingredient";
import { deleteFileIfExists } from "../utils/fileUtils";

const toBoolean = (val: any, fallback = false) =>
  val === undefined ? fallback : val === true || val === "true";

export const getIngredients = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ingredients = await ingredientService.getIngredients();
    res.json(ingredients);
  } catch (error) {
    next(error);
  }
};

export const findIngredientById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ingredientId = parseInt(req.params.id, 10);
    const ingredient = await ingredientService.findIngredient(ingredientId);
    res.status(200).json(ingredient);
  } catch (error) {
    next(error);
  }
};

export const createIngredient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.body;
    const is_sauce = toBoolean(req.body.is_sauce, false);
    const image_url = req.body.image_url; 

    const newIngredient = await ingredientService.createIngredient(
      name,
      is_sauce,
      image_url
    );
    res.status(201).json(newIngredient);
  } catch (error) {
    if (req.body.image_url) {
      deleteFileIfExists(req.body.image_url);
    }
    next(error);
  }
};

export const updateIngredient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ingredientId = parseInt(req.params.id, 10);
    const { name } = req.body;
    const is_sauce = toBoolean(req.body.is_sauce);
    const newImageUrl = req.body.image_url;

    const existingIngredient = await ingredientService.findIngredient(ingredientId);
    const oldImageUrl = existingIngredient?.image_url;

    const updatedIngredient = await ingredientService.updateIngredient(
      ingredientId,
      name,
      is_sauce,
      newImageUrl
    );
    if (newImageUrl && oldImageUrl && newImageUrl !== oldImageUrl) {
      deleteFileIfExists(oldImageUrl);
    }

    res.json(updatedIngredient);
  } catch (error) {
    if (req.body.image_url) {
      deleteFileIfExists(req.body.image_url);
    }
    next(error);
  }
};

export const deleteIngredient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const ingredientId = parseInt(req.params.id, 10);
    const ingredient = await ingredientService.findIngredient(ingredientId);

    if (ingredient.image_url) {
      deleteFileIfExists(ingredient.image_url);
    }

    await ingredientService.deleteIngredient(ingredientId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};


export const searchIngredients = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const search = req.query.search as string | undefined;
    const ingredients = await ingredientService.searchIngredients(search);
    res.status(200).json(ingredients);
  } catch (error) {
    next(error);
  }
};
