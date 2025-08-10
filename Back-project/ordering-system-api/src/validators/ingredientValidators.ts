import { body } from "express-validator";

export const ingredientValidate = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre del ingrediente no puede estar vacío")
    .isString()
    .withMessage("El nombre debe ser un texto")
    .isLength({ min: 2, max: 100 })
    .withMessage("El nombre debe tener entre 2 y 100 caracteres"),

  body("is_sauce")
    .optional()
    .isBoolean()
    .withMessage("El campo 'is_sauce' debe ser un valor booleano"),
];
