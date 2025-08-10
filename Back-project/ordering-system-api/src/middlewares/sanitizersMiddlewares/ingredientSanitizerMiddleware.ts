import { Request, Response, NextFunction } from "express";
import { sanitizeIngredientData } from "../../utils/sanitizers/ingredientSanitizer";

export const ingredientSanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeIngredientData(req.body);
  next();
};
