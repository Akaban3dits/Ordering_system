export const sanitizeProductName = (name: string): string => {
  return name.trim();
};

export const sanitizeDescription = (desc: string): string => {
  return desc.trim();
};

export const sanitizePrice = (price: any): number => {
  return parseFloat(price);
};

export const sanitizeCategoryId = (id: any): number => {
  return parseInt(id, 10);
};

export const sanitizeBoolean = (value: any): boolean => {
  return value === true || value === "true";
};

export const sanitizeProductData = (product: {
  name?: string;
  description?: string;
  price?: any;
  category_id?: any;
  is_combo?: any;
  is_available?: any;
}): void => {
  if (product.name) {
    product.name = sanitizeProductName(product.name);
  }
  if (product.description) {
    product.description = sanitizeDescription(product.description);
  }
  if (product.price !== undefined) {
    product.price = sanitizePrice(product.price);
  }
  if (product.category_id !== undefined) {
    product.category_id = sanitizeCategoryId(product.category_id);
  }
  if (product.is_combo !== undefined) {
    product.is_combo = sanitizeBoolean(product.is_combo);
  }
  if (product.is_available !== undefined) {
    product.is_available = sanitizeBoolean(product.is_available);
  }
};
