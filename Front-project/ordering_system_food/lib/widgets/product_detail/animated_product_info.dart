import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/product.dart';
import 'package:ordering_system_food/widgets/product_detail/product_detail_info.dart';

class AnimatedProductInfo extends StatelessWidget {
  final Product product;

  const AnimatedProductInfo({super.key, required this.product});

  static const Color cardGray = Color(0xFFFFFFFF);
  static const Color shadowColor = Color(0xFF000000);
  static const Color borderLight = Color(0xFFE0E0E0);

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0.0, end: 1.0),
      duration: const Duration(milliseconds: 600),
      builder: (context, value, child) {
        return Transform.translate(
          offset: Offset(0, 20 * (1 - value)),
          child: Opacity(
            opacity: value,
            child: Container(
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                color: cardGray,
                borderRadius: BorderRadius.circular(20),
                boxShadow: [
                  BoxShadow(
                    color: shadowColor.withOpacity(0.08),
                    blurRadius: 15,
                    offset: const Offset(0, 5),
                  ),
                ],
                border: Border.all(
                  color: borderLight.withOpacity(0.5),
                  width: 1,
                ),
              ),
              child: ProductDetailInfo(product: product),
            ),
          ),
        );
      },
    );
  }
}
