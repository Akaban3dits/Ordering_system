import { Request, Response, NextFunction } from "express";
import { sanitizeProductIngredientData } from "../../utils/sanitizers/productIngredientSanitizer";

export const productIngredientSanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeProductIngredientData(req.body);
  next();
};
