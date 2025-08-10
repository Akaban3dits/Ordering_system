import { Router } from "express";
import { mainCategoryValidate } from "../validators/main-categoryValidators";
import { validationResultMiddleware } from "../middlewares/validationMiddleware";
import { mainCategorySanitizerMiddleware } from "../middlewares/sanitizersMiddlewares/main-categorySanitizerMiddleware";
import * as mainCategoryController from "../controllers/main-category";

const router = Router();

router.get("/", mainCategoryController.getAllMainCategories);
router.get("/:id", mainCategoryController.findMainCategoryById);

router.post(
  "/",
  mainCategoryValidate,
  validationResultMiddleware,
  mainCategorySanitizerMiddleware,
  mainCategoryController.createMainCategory
);

router.put(
  "/:id",
  mainCategoryValidate,
  validationResultMiddleware,
  mainCategorySanitizerMiddleware,
  mainCategoryController.updateMainCategory
);

router.delete("/:id", mainCategoryController.deleteMainCategory);

export default router;
