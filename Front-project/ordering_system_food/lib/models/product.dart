class Product {
  final int id;
  final String name;
  final String? description;
  final double price;
  final int categoryId;
  final bool isCombo;
  final bool isAvailable;
  final String? imageUrl;

  Product({
    required this.id,
    required this.name,
    this.description,
    required this.price,
    required this.categoryId,
    this.isCombo = false,
    this.isAvailable = true,
    this.imageUrl,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: int.parse(json['id'].toString()),
      name: json['name'],
      description: json['description'],
      price: double.parse(json['price'].toString()),
      categoryId: int.parse(json['category_id'].toString()),
      isCombo: json['is_combo'] ?? false,
      isAvailable: json['is_available'] ?? true,
      imageUrl: json['image_url'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'description': description,
      'price': price,
      'category_id': categoryId,
      'is_combo': isCombo,
      'is_available': isAvailable,
      'image_url': imageUrl,
    };
  }
}
