import { body } from "express-validator";

export const productIngredientValidate = [
  body("product_id")
    .isInt({ gt: 0 })
    .withMessage("El ID del producto debe ser un número entero positivo"),

  body("ingredient_ids")
    .isArray({ min: 1 })
    .withMessage("Debe proporcionar al menos un ingrediente"),

  body("ingredient_ids.*")
    .isInt({ gt: 0 })
    .withMessage("Cada ID de ingrediente debe ser un número entero positivo")
];
