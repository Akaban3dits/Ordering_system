class Ingredient {
  final int id;
  final String name;
  final bool isSauce;
  final String? imageUrl;

  Ingredient({
    required this.id,
    required this.name,
    required this.isSauce,
    this.imageUrl,
  });

  factory Ingredient.fromJson(Map<String, dynamic> json) {
    return Ingredient(
      id: json['id'] ?? 0,
      name: json['name'] ?? '',
      isSauce: json['is_sauce'] ?? false,
      imageUrl: json['image_url'],
    );
  }

  Map<String, dynamic> toJson() => {
    'id': id,
    'name': name,
    'is_sauce': isSauce,
    'image_url': imageUrl,
  };
}
