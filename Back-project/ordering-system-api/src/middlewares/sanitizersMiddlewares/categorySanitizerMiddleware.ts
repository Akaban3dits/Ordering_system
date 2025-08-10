import { Request, Response, NextFunction } from "express";
import { sanitizeCategoryData } from "../../utils/sanitizers/categorySanitizer";

export const categorySanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeCategoryData(req.body);
  next();
};
