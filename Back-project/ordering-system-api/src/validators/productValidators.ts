import { body } from "express-validator";

export const productValidate = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre del producto no puede estar vacío")
    .isString()
    .withMessage("El nombre debe ser un texto")
    .isLength({ min: 2, max: 100 })
    .withMessage("El nombre debe tener entre 2 y 100 caracteres"),

  body("description")
    .optional()
    .trim()
    .isString()
    .withMessage("La descripción debe ser un texto"),

  body("price")
    .notEmpty()
    .withMessage("El precio no puede estar vacío")
    .isFloat({ min: 0 })
    .withMessage("El precio debe ser un número positivo"),

  body("category_id")
    .notEmpty()
    .withMessage("La categoría es obligatoria")
    .isInt({ min: 1 })
    .withMessage("La categoría debe ser un número entero positivo"),

  body("is_combo")
    .optional()
    .isBoolean()
    .withMessage("El campo 'is_combo' debe ser booleano"),

  body("is_available")
    .optional()
    .isBoolean()
    .withMessage("El campo 'is_available' debe ser booleano"),
];
