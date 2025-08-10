import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/ingredient.dart';
import 'package:ordering_system_food/widgets/product_detail/ingredient_card.dart';

class IngredientSection extends StatelessWidget {
  final List<Ingredient> list;
  final bool isFixed;
  final Map<int, int> ingredientStates;
  final Map<int, double> extraPrices;
  final Function(int id) onTap;

  const IngredientSection({
    super.key,
    required this.list,
    required this.ingredientStates,
    required this.extraPrices,
    required this.onTap,
    this.isFixed = false,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 240,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        itemCount: list.length,
        padding: const EdgeInsets.symmetric(horizontal: 8),
        itemBuilder: (context, index) {
          final ingredient = list[index];
          final state = isFixed ? 0 : (ingredientStates[ingredient.id] ?? 0);
          final price = extraPrices[ingredient.id] ?? 0.0;

          return TweenAnimationBuilder<double>(
            tween: Tween(begin: 0.0, end: 1.0),
            duration: Duration(milliseconds: 300 + index * 100),
            builder: (context, value, child) {
              return Transform.translate(
                offset: Offset(0, 30 * (1 - value)),
                child: Opacity(
                  opacity: value,
                  child: Padding(
                    padding: const EdgeInsets.only(right: 16),
                    child: IngredientCard(
                      ingredient: ingredient,
                      state: state,
                      extraPrice: price,
                      isFixed: isFixed,
                      onTap: isFixed ? () {} : () => onTap(ingredient.id),
                    ),
                  ),
                ),
              );
            },
          );
        },
      ),
    );
  }
}
