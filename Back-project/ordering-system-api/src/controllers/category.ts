import { Request, Response, NextFunction } from "express";
import * as categoryService from "../services/category";

export const getAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const findCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryId = parseInt(req.params.id, 10);
    const category = await categoryService.findCategoryById(categoryId);
    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

export const findByMainCategoryId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const mainCategoryId = parseInt(req.params.mainCategoryId, 10);
    const categories = await categoryService.findByMainCategoryId(mainCategoryId);
    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};


export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, main_category_id } = req.body;

    const newCategory = await categoryService.createCategory(
      name,
      parseInt(main_category_id, 10)
    );

    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryId = parseInt(req.params.id, 10);
    const { name, main_category_id } = req.body;

    const updatedCategory = await categoryService.updateCategory(
      categoryId,
      name,
      parseInt(main_category_id, 10)
    );

    res.json(updatedCategory);
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryId = parseInt(req.params.id, 10);
    await categoryService.deleteCategory(categoryId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
