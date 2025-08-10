import { body } from "express-validator";

export const productOptionValidate = [
  body("product_id")
    .notEmpty()
    .withMessage("El ID del producto es obligatorio")
    .isInt({ min: 1 })
    .withMessage("El ID del producto debe ser un número entero positivo"),

  body("ingredient_id")
    .notEmpty()
    .withMessage("El ID del ingrediente es obligatorio")
    .isInt({ min: 1 })
    .withMessage("El ID del ingrediente debe ser un número entero positivo"),

  body("is_addable")
    .optional()
    .isBoolean()
    .withMessage("El campo is_addable debe ser booleano (true o false)"),

  body("is_removable")
    .optional()
    .isBoolean()
    .withMessage("El campo is_removable debe ser booleano (true o false)"),

  body("extra_price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("El precio extra debe ser un número mayor o igual a 0"),
];
