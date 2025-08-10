export const sanitizeProductIngredientData = (data: {
  product_id?: any;
  ingredient_ids?: any;
}) => {
  if (data.product_id !== undefined) {
    data.product_id = parseInt(data.product_id, 10);
  }

  if (Array.isArray(data.ingredient_ids)) {
    data.ingredient_ids = data.ingredient_ids.map((id: any) => parseInt(id, 10));
  }
};
