import { Request, Response, NextFunction } from "express";
import { sanitizeProductData } from "../../utils/sanitizers/productSanitizer";

export const productSanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeProductData(req.body);
  next();
};
