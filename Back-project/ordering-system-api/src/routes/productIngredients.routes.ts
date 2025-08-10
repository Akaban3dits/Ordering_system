import { Router } from "express";
import * as productIngredientController from "../controllers/productIngredient";
import { productIngredientValidate } from "./../validators/productIngredientValidator";
import { validationResultMiddleware } from "./../middlewares/validationMiddleware";
import { productIngredientSanitizerMiddleware } from "./../middlewares/sanitizersMiddlewares/productIngredientSanitizerMiddleware";

const router = Router();

router.get(
  "/product/:product_id",
  productIngredientController.getIngredientsByProduct
);
router.post(
  "/bulk",
  productIngredientValidate,
  validationResultMiddleware,
  productIngredientSanitizerMiddleware,
  productIngredientController.createProductIngredientsBulk
);
router.delete(
  "/product/:product_id",
  productIngredientController.deleteAllIngredientsFromProduct
);
router.delete(
  "/bulk/ids",
  productIngredientController.deleteProductIngredientsByIds
);

export default router;
