import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:ordering_system_food/models/category.dart';

class CategoryService {
  static const String baseUrl = 'http://192.168.0.143:3000/api/category';

  static Future<List<Category>> fetchCategoriesByMainCategory(int mainCategoryId) async {
    final response = await http.get(Uri.parse('$baseUrl/main/$mainCategoryId'));

    if (response.statusCode == 200) {
      final List<dynamic> jsonList = json.decode(response.body);
      return jsonList.map((json) => Category.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar subcategorías');
    }
  }
}
