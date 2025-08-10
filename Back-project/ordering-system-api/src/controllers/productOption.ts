import { Request, Response, NextFunction } from "express";
import * as productOptionService from "../services/productOption";

// Obtener todas las opciones
export const getAllProductOptions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const options = await productOptionService.getAllProductOptions();
    res.status(200).json(options);
  } catch (error) {
    next(error);
  }
};

// Obtener una opción por ID
export const findProductOptionById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const optionId = parseInt(req.params.id, 10);
    const option = await productOptionService.findProductOptionById(optionId);
    res.status(200).json(option);
  } catch (error) {
    next(error);
  }
};
export const getOptionsByProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product_id = parseInt(req.params.product_id, 10);
    const options = await productOptionService.findOptionsByProduct(product_id);

    console.log('🔍 Opciones retornadas:', JSON.stringify(options, null, 2));

    res.status(200).json(options);
  } catch (error) {
    console.error('❌ Error en getOptionsByProduct:', error);
    next(error);
  }
};

export const createProductOptionsBulk = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const options = req.body as {
      product_id: number;
      ingredient_id: number;
      is_addable?: boolean;
      is_removable?: boolean;
      extra_price?: number;
    }[];

    if (!Array.isArray(options) || options.length === 0) {
      res.status(400).json({
        message: "Debe proporcionar al menos una opción.",
      });
      return;
    }

    const createdOptions = await productOptionService.createProductOptionsBulk(options);

    res.status(201).json({
      message: "Opciones creadas correctamente",
      count: createdOptions.length,
      data: createdOptions,
    });
  } catch (error) {
    next(error);
  }
};

// Crear una nueva opción
export const createProductOption = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      product_id,
      ingredient_id,
      is_addable = true,
      is_removable = true,
      extra_price = 0,
    } = req.body;

    const newOption = await productOptionService.createProductOption(
      parseInt(product_id, 10),
      parseInt(ingredient_id, 10),
      is_addable,
      is_removable,
      parseFloat(extra_price)
    );

    res.status(201).json(newOption);
  } catch (error) {
    next(error);
  }
};

// Actualizar opción existente
export const updateProductOption = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const optionId = parseInt(req.params.id, 10);
    const { is_addable, is_removable, extra_price } = req.body;

    const updated = await productOptionService.updateProductOption(optionId, {
      is_addable,
      is_removable,
      extra_price,
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// Eliminar opción
export const deleteProductOption = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const optionId = parseInt(req.params.id, 10);
    await productOptionService.deleteProductOption(optionId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
