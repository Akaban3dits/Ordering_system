import ProductOption from "../models/product-option.model";
import Product from "../models/product.model";
import Ingredient from "../models/ingredient.model";
import { NotFoundError, ConflictError } from "../utils/error";

// Obtener todas las opciones
export const getAllProductOptions = async () => {
  return await ProductOption.findAll({
    include: [
      { model: Product, as: "product" },
      { model: Ingredient, as: "ingredient" },
    ],
  });
};

// Buscar por ID
export const findProductOptionById = async (id: number) => {
  const option = await ProductOption.findByPk(id, {
    include: [
      { model: Product, as: "product" },
      { model: Ingredient, as: "ingredient" },
    ],
  });
  if (!option) throw new NotFoundError("Opción de producto no encontrada");
  return option;
};

export const createProductOptionsBulk = async (
  options: {
    product_id: number;
    ingredient_id: number;
    is_addable?: boolean;
    is_removable?: boolean;
    extra_price?: number;
  }[]
) => {
  const createdOptions = [];

  for (const opt of options) {
    const {
      product_id,
      ingredient_id,
      is_addable = true,
      is_removable = true,
      extra_price = 0,
    } = opt;

    const product = await Product.findByPk(product_id);
    if (!product) throw new NotFoundError(`Producto ${product_id} no encontrado`);

    const ingredient = await Ingredient.findByPk(ingredient_id);
    if (!ingredient) throw new NotFoundError(`Ingrediente ${ingredient_id} no encontrado`);

    const existing = await ProductOption.findOne({
      where: { product_id, ingredient_id },
    });

    if (existing) {
      // Omitimos la opción si ya existe (puedes lanzar error si prefieres)
      continue;
    }

    const newOption = await ProductOption.create({
      product_id,
      ingredient_id,
      is_addable,
      is_removable,
      extra_price,
    });

    createdOptions.push(newOption);
  }

  return createdOptions;
};


// Crear nueva opción
export const createProductOption = async (
  product_id: number,
  ingredient_id: number,
  is_addable: boolean = true,
  is_removable: boolean = true,
  extra_price: number = 0.0
) => {
  const product = await Product.findByPk(product_id);
  if (!product) throw new NotFoundError("Producto no encontrado");

  const ingredient = await Ingredient.findByPk(ingredient_id);
  if (!ingredient) throw new NotFoundError("Ingrediente no encontrado");

  const existing = await ProductOption.findOne({
    where: { product_id, ingredient_id },
  });

  if (existing) {
    throw new ConflictError("Esta opción ya existe para este producto");
  }

  return await ProductOption.create({
    product_id,
    ingredient_id,
    is_addable,
    is_removable,
    extra_price,
  });
};

// Actualizar opción existente
export const updateProductOption = async (
  id: number,
  data: {
    is_addable?: boolean;
    is_removable?: boolean;
    extra_price?: number;
  }
) => {
  const option = await ProductOption.findByPk(id);
  if (!option) throw new NotFoundError("Opción de producto no encontrada");

  await option.update(data);
  return option;
};

// Eliminar opción por ID
export const deleteProductOption = async (id: number) => {
  const option = await ProductOption.findByPk(id);
  if (!option) throw new NotFoundError("Opción de producto no encontrada");
  await option.destroy();
};

export const findOptionsByProduct = async (product_id: number) => {
  const productOptions = await ProductOption.findAll({
    where: { product_id },
    include: [
      {
        model: Ingredient,
        as: "ingredient",
        attributes: ["id", "name", "image_url", "is_sauce"],
      },
    ],
  });

  return productOptions.map((po: any) => ({
    id: po.id,
    is_addable: po.is_addable,
    is_removable: po.is_removable,
    extra_price: po.extra_price,
    ingredient: po.ingredient,
  }));
};