import { Router } from "express";
import * as categoryController from "../controllers/category";
import { categoryValidate } from "../validators/categoryValidators";
import { validationResultMiddleware } from "../middlewares/validationMiddleware";
import { categorySanitizerMiddleware } from "../middlewares/sanitizersMiddlewares/categorySanitizerMiddleware";

const router = Router();

router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.findCategoryById);
router.get("/main/:mainCategoryId", categoryController.findByMainCategoryId);


router.post(
  "/",
  categoryValidate,
  validationResultMiddleware,
  categorySanitizerMiddleware,
  categoryController.createCategory
);

router.put(
  "/:id",
  categoryValidate,
  validationResultMiddleware,
  categorySanitizerMiddleware,
  categoryController.updateCategory
);

router.delete("/:id", categoryController.deleteCategory);

export default router;
