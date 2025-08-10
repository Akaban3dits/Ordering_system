import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:ordering_system_food/models/productoption.dart';

class ProductOptionService {
  static const String baseUrl = 'http://192.168.0.143:3000/api/product-option/product';

  static Future<List<ProductOption>> fetchOptionsByProductId(int productId) async {
    final response = await http.get(Uri.parse('$baseUrl/$productId'));

    // 👈 Log para depuración

    if (response.statusCode == 200) {
      final List jsonList = json.decode(response.body);
      return jsonList.map((json) => ProductOption.fromJson(json)).toList();
    } else {
      throw Exception('Error al cargar opciones del producto');
    }
  }
}
