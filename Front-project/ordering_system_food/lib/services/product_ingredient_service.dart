import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/ingredient.dart';

class ProductIngredientService {
  static const String baseUrl = 'http://192.168.0.143:3000/api/product-ingredients/product';

  static Future<List<Ingredient>> fetchIngredientsByProductId(int productId) async {
    final response = await http.get(Uri.parse('$baseUrl/$productId'));


    if (response.statusCode == 200) {
      final List jsonList = json.decode(response.body);
      return jsonList.map((json) => Ingredient.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar ingredientes base del producto');
    }
  }
}
