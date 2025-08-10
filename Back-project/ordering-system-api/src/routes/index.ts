import { Router } from "express";
import ingredientRoutes from "./ingredient.routes";
import productRoutes from "./product.routes";
import mainCategoryRoutes from "./main-category.routes";
import categoryRoutes from "./category.routes";
import productIngredientsRoutes from "./productIngredients.routes"
import productOptionRoutes from "./productOption.routes"

const router = Router();


router.use("/product-ingredients", productIngredientsRoutes);
router.use("/ingredients", ingredientRoutes);
router.use("/products", productRoutes);
router.use("/main-category", mainCategoryRoutes);
router.use("/category", categoryRoutes)
router.use("/product-option", productOptionRoutes)
export default router;
