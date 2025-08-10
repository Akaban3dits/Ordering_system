import { Router } from "express";
import { productValidate } from "../validators/productValidators";
import { validationResultMiddleware } from "../middlewares/validationMiddleware";
import { productSanitizerMiddleware } from "../middlewares/sanitizersMiddlewares/productSanitizerMiddleware";
import * as productController from "../controllers/product";
import uploadSingleImageMiddleware from "../middlewares/multerMiddleware";

const router = Router();

router.get("/", productController.getProducts);
router.get("/search", productController.searchProducts);
router.get("/:id", productController.findProductById);
router.get("/category/:categoryId", productController.getProductsByCategory);
router.get("/main-category/:mainCategoryId", productController.getProductsByMainCategory);


router.post(
  "/",
  uploadSingleImageMiddleware,
  productValidate,
  validationResultMiddleware,
  productSanitizerMiddleware,
  productController.createProduct
);

router.put(
  "/:id",

  uploadSingleImageMiddleware,
  productValidate,
  validationResultMiddleware,
  productSanitizerMiddleware,
  productController.updateProduct
);

router.delete("/:id", productController.deleteProduct);

export default router;
