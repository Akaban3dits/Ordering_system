import { NextFunction } from "express";
import { body } from "express-validator";

export const mainCategoryValidate = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("El nombre de la categoría principal no puede estar vacío")
    .isString()
    .withMessage("El nombre debe ser un texto")
    .isLength({ min: 2, max: 100 })
    .withMessage("El nombre debe tener entre 2 y 100 caracteres"),
];