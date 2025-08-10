import { body } from "express-validator";

export const categoryValidate = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .isLength({ max: 100 })
    .withMessage("El nombre no debe superar los 100 caracteres"),

  body("main_category_id")
    .notEmpty()
    .withMessage("El ID de la categoría principal es obligatorio")
    .isInt({ min: 1 })
    .withMessage("El ID de la categoría principal debe ser un número entero positivo"),
];
