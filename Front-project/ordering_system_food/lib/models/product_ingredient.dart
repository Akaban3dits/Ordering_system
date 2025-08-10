import 'ingredient.dart';

class ProductIngredient {
  final int id;
  final int productId;
  final Ingredient ingredient;

  ProductIngredient({
    required this.id,
    required this.productId,
    required this.ingredient,
  });

  factory ProductIngredient.fromJson(Map<String, dynamic> json) {
    return ProductIngredient(
      id: json['id'] ?? 0,
      productId: json['product_id'] ?? 0,
      ingredient: Ingredient.fromJson(json['ingredient'] ?? {}),
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'product_id': productId,
    'ingredient': ingredient.toJson(),
  };
}
