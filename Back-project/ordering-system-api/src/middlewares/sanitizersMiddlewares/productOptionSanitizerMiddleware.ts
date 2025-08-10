import { Request, Response, NextFunction } from "express";
import { sanitizeProductOptionData } from "../../utils/sanitizers/productOptionSanitizer";

export const productOptionSanitizerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  sanitizeProductOptionData(req.body);
  next();
};
