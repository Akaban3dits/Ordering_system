import { Router } from "express";
import { ingredientValidate } from "../validators/ingredientValidators";
import { validationResultMiddleware } from "../middlewares/validationMiddleware";
import { ingredientSanitizerMiddleware } from "../middlewares/sanitizersMiddlewares/ingredientSanitizerMiddleware";
import * as ingredientController from "../controllers/ingredient";
import uploadSingleImageMiddleware from "../middlewares/multerMiddleware";
import { Request, Response, NextFunction } from "express";

const router = Router();

router.get("/", ingredientController.getIngredients);
router.get("/search", ingredientController.searchIngredients);
router.get("/:id", ingredientController.findIngredientById);

router.post(
  "/",
  uploadSingleImageMiddleware,
  ingredientValidate,
  validationResultMiddleware,
  ingredientSanitizerMiddleware,
  ingredientController.createIngredient
);

router.put(
  "/:id",
  uploadSingleImageMiddleware,
  ingredientValidate,
  validationResultMiddleware,
  ingredientSanitizerMiddleware,
  ingredientController.updateIngredient
);


router.delete("/:id", ingredientController.deleteIngredient);

export default router;
