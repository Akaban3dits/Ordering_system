import { Request, Response, NextFunction } from "express";
import * as mainCategoryService from "../services/main-category";

export const getAllMainCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categories = await mainCategoryService.getAllMainCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const findMainCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);
    const category = await mainCategoryService.findMainCategoryById(id);
    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const createMainCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.body;
    const newCategory = await mainCategoryService.createMainCategory(name);
    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
};

export const updateMainCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name } = req.body;
    const updatedCategory = await mainCategoryService.updateMainCategory(
      id,
      name
    );
    res.json(updatedCategory);
  } catch (error) {
    next(error);
  }
};

export const deleteMainCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = parseInt(req.params.id, 10);
    await mainCategoryService.deleteMainCategory(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
