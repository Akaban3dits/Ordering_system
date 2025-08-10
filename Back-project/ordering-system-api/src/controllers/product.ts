import { Request, Response, NextFunction } from "express";
import * as productService from "../services/product";
import { deleteFileIfExists } from "../utils/fileUtils";

const toBoolean = (val: any, fallback = false) =>
  val === undefined ? fallback : val === true || val === "true";

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const products = await productService.getProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const findProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const product = await productService.findProduct(productId);
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

export const getProductsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryId = parseInt(req.params.categoryId, 10);
    const products = await productService.getProductsByCategory(categoryId);
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductsByMainCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const mainCategoryId = parseInt(req.params.mainCategoryId, 10);
    const products = await productService.getProductsByMainCategory(mainCategoryId);
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};



export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, description, price, category_id } = req.body;
    const is_combo = toBoolean(req.body.is_combo, false);
    const is_available = toBoolean(req.body.is_available, true);
    const image_url = req.body.image_url;

    const newProduct = await productService.createProduct(
      name,
      parseFloat(price),
      parseInt(category_id, 10),
      is_combo,
      is_available,
      description,
      image_url
    );
    res.status(201).json(newProduct);
  } catch (error) {
    if (req.body.image_url) {
      deleteFileIfExists(req.body.image_url);
    }
    next(error);
  }
};
export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const { name, description, price, category_id } = req.body;
    const is_combo = req.body.is_combo;
    const is_available = req.body.is_available;
    const image_url = req.body.image_url;

    // Buscar producto actual
    const existingProduct = await productService.findProduct(productId);
    const previousImage = existingProduct?.image_url;

    const updatedProduct = await productService.updateProduct(
      productId,
      name,
      parseFloat(price),
      category_id,
      is_combo,
      is_available,
      description,
      image_url
    );

    if (
      image_url &&
      image_url !== previousImage &&
      typeof previousImage === "string"
    ) {
      deleteFileIfExists(previousImage);
    }

    res.json(updatedProduct);
  } catch (error) {
    if (req.body.image_url) {
      deleteFileIfExists(req.body.image_url); 
    }
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = parseInt(req.params.id, 10);

    const existingProduct = await productService.findProduct(productId);
    const imageUrl = existingProduct?.image_url;

    if (imageUrl) {
      deleteFileIfExists(imageUrl);
    }

    await productService.deleteProduct(productId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};


export const searchProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const search = req.query.search as string | undefined;
    const products = await productService.searchProducts(search);
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};
