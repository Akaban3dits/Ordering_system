import 'ingredient.dart';

class ProductOption {
  final int id;
  final int? productId;
  final bool isAddable;
  final bool isRemovable;
  final double extraPrice;
  final Ingredient ingredient;

  ProductOption({
    required this.id,
    required this.productId,
    required this.isAddable,
    required this.isRemovable,
    required this.extraPrice,
    required this.ingredient,
  });

  factory ProductOption.fromJson(Map<String, dynamic> json) {
    return ProductOption(
      id: json['id'] ?? 0,
      productId: json['product_id'],
      isAddable: json['is_addable'] ?? true,
      isRemovable: json['is_removable'] ?? true,
      extraPrice: double.tryParse(json['extra_price'].toString()) ?? 0.0,
      ingredient: json['ingredient'] is Map<String, dynamic>
          ? Ingredient.fromJson(json['ingredient'])
          : Ingredient(id: 0, name: 'Desconocido', imageUrl: '', isSauce: false),
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'product_id': productId,
        'is_addable': isAddable,
        'is_removable': isRemovable,
        'extra_price': extraPrice,
        'ingredient': ingredient.toJson(),
      };
}
