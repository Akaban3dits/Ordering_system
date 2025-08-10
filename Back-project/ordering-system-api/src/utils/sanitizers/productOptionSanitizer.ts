export const sanitizeProductOptionData = (data: {
  product_id?: any;
  ingredient_id?: any;
  is_addable?: any;
  is_removable?: any;
  extra_price?: any;
}) => {
  // ID del producto
  if (data.product_id !== undefined) {
    const parsed = parseInt(data.product_id, 10);
    data.product_id = !isNaN(parsed) && parsed > 0 ? parsed : undefined;
  }

  // ID del ingrediente
  if (data.ingredient_id !== undefined) {
    const parsed = parseInt(data.ingredient_id, 10);
    data.ingredient_id = !isNaN(parsed) && parsed > 0 ? parsed : undefined;
  }

  // Booleanos
  if (data.is_addable !== undefined) {
    data.is_addable = data.is_addable === true || data.is_addable === "true";
  }

  if (data.is_removable !== undefined) {
    data.is_removable =
      data.is_removable === true || data.is_removable === "true";
  }

  // Precio extra
  if (data.extra_price !== undefined) {
    const parsed = parseFloat(data.extra_price);
    data.extra_price = !isNaN(parsed) && parsed >= 0 ? parsed : 0;
  }
};
