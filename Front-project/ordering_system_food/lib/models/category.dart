class Category {
  final int id;
  final String name;
  final int mainCategoryId;

  Category({
    required this.id,
    required this.name,
    required this.mainCategoryId,
  });

  factory Category.fromJson(Map<String, dynamic> json) {
    return Category(
      id: json['id'],
      name: json['name'],
      mainCategoryId: json['main_category_id'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'main_category_id': mainCategoryId,
    };
  }
}
