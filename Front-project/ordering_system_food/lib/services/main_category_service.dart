import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:ordering_system_food/models/main_category.dart';

class MainCategoryService {
  static const String baseUrl = 'http://192.168.0.143:3000/api/main-category';

  static Future<List<MainCategory>> fetchMainCategories() async {
    final response = await http.get(Uri.parse(baseUrl));

    if (response.statusCode == 200) {
      final List<dynamic> jsonList = json.decode(response.body);
      return jsonList.map((json) => MainCategory.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar categorías');
    }
  }
}
