export const sanitizeIngredientName = (name: string): string => {
  return name.trim();
};

export const sanitizeIsSauce = (isSauce: any): boolean => {
  return Boolean(isSauce);
};

export const sanitizeIngredientData = (ingredient: {
  name?: string;
  is_sauce?: any;
}): void => {
  if (ingredient.name) {
    ingredient.name = sanitizeIngredientName(ingredient.name);
  }
  if (ingredient.is_sauce !== undefined) {
    ingredient.is_sauce = sanitizeIsSauce(ingredient.is_sauce);
  }
};
