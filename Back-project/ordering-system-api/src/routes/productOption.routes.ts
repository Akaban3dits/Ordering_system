import { Router } from "express";
import * as productOptionController from "../controllers/productOption";
import { productOptionValidate } from "../validators/productOptionValidators";
import { validationResultMiddleware } from "../middlewares/validationMiddleware";
import { productOptionSanitizerMiddleware } from "../middlewares/sanitizersMiddlewares/productOptionSanitizerMiddleware";

const router = Router();

// Obtener todas las opciones
router.get("/", productOptionController.getAllProductOptions);

router.get(
  "/product/:product_id",
  productOptionController.getOptionsByProduct
);


// Obtener una opción por ID
router.get("/:id", productOptionController.findProductOptionById);

router.post(
  "/bulk",
  productOptionController.createProductOptionsBulk
);

// Crear una nueva opción
router.post(
  "/",
  productOptionValidate,
  validationResultMiddleware,
  productOptionSanitizerMiddleware,
  productOptionController.createProductOption
);

// Actualizar una opción existente
router.put(
  "/:id",
  productOptionValidate,
  validationResultMiddleware,
  productOptionSanitizerMiddleware,
  productOptionController.updateProductOption
);

// Eliminar una opción
router.delete("/:id", productOptionController.deleteProductOption);

export default router;
