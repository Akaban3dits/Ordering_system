export const sanitizeCategoryName = (name: string): string => {
  return name.trim();
};

export const sanitizeMainCategoryId = (id: any): number => {
  const parsed = parseInt(id, 10);
  return isNaN(parsed) ? 0 : parsed;
};

export const sanitizeCategoryData = (category: {
  name?: string;
  main_category_id?: any;
}): void => {
  if (category.name) {
    category.name = sanitizeCategoryName(category.name);
  }
  if (category.main_category_id !== undefined) {
    category.main_category_id = sanitizeMainCategoryId(
      category.main_category_id
    );
  }
};
