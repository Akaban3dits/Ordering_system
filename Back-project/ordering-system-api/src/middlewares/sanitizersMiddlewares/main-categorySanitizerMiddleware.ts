import { Request, Response, NextFunction } from "express";
import { sanitizeMainCategoryData } from "../../utils/sanitizers/main-categorySanitizer";

export const mainCategorySanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeMainCategoryData(req.body);
  next();
};
