export const sanitizeMainCategoryName = (name: string): string => {
  return name.trim();
};

export const sanitizeMainCategoryData = (category: { name?: string }): void => {
  if (category.name) {
    category.name = sanitizeMainCategoryName(category.name);
  }
};
