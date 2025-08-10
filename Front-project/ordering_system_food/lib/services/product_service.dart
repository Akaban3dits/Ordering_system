import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:ordering_system_food/models/product.dart';

class ProductService {
  static const String baseUrl = 'http://192.168.0.143:3000/api/products';

  // Obtener todos los productos
  static Future<List<Product>> fetchProducts() async {
    final response = await http.get(Uri.parse(baseUrl));
    if (response.statusCode == 200) {
      final List jsonList = json.decode(response.body);
      return jsonList.map((json) => Product.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar productos');
    }
  }

  // Obtener productos filtrados por categoría
  static Future<List<Product>> fetchProductsByCategory(int categoryId) async {
    final response = await http.get(Uri.parse('$baseUrl/category/$categoryId'));
    if (response.statusCode == 200) {
      final List jsonList = json.decode(response.body);
      return jsonList.map((json) => Product.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar productos por categoría');
    }
  }

  static Future<List<Product>> fetchProductsByMainCategory(
    int mainCategoryId,
  ) async {
    final response = await http.get(
      Uri.parse('$baseUrl/main-category/$mainCategoryId'),
    );
    if (response.statusCode == 200) {
      final List jsonList = json.decode(response.body);
      return jsonList.map((json) => Product.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar productos por main categoría');
    }
  }

  static Future<Product> fetchProductById(int id) async {
    final response = await http.get(Uri.parse('$baseUrl/$id'));
    if (response.statusCode == 200) {
      final jsonData = json.decode(response.body);
      return Product.fromJson(jsonData);
    } else {
      throw Exception('Error al cargar el producto con ID $id');
    }
  }
}
