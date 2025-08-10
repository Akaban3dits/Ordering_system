import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:ordering_system_food/config/api_config.dart';
import 'package:ordering_system_food/models/ingredient.dart';

class IngredientCard extends StatelessWidget {
  final Ingredient ingredient;
  final int state; // 0: neutro, 1: añadir, 2: quitar
  final double extraPrice;
  final bool isFixed;
  final VoidCallback onTap;

  const IngredientCard({
    super.key,
    required this.ingredient,
    required this.state,
    required this.extraPrice,
    required this.isFixed,
    required this.onTap,
  });

  static const Color primaryGreen = Color(0xFF00C853);
  static const Color accentOrange = Color(0xFFFF7043);
  static const Color cardGray = Color(0xFFFFFFFF);
  static const Color textDark = Color(0xFF1A1A1A);
  static const Color textMedium = Color(0xFF5A5A5A);
  static const Color borderLight = Color(0xFFE0E0E0);

  Color getStateColor() {
    switch (state) {
      case 1:
        return primaryGreen;
      case 2:
        return Colors.red.shade400;
      default:
        return isFixed ? primaryGreen.withOpacity(0.8) : Colors.grey.shade400;
    }
  }

  String getStateText() {
    switch (state) {
      case 1:
        return 'Añadir';
      case 2:
        return 'Quitar';
      default:
        return isFixed ? 'Incluido' : 'Toca para elegir';
    }
  }

  IconData getStateIcon() {
    switch (state) {
      case 1:
        return Icons.add_circle_rounded;
      case 2:
        return Icons.remove_circle_rounded;
      default:
        return isFixed
            ? Icons.check_circle_rounded
            : Icons.radio_button_unchecked;
    }
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 300),
        width: 170,
        decoration: BoxDecoration(
          color: cardGray,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: state == 0 && !isFixed ? borderLight : getStateColor(),
            width: state == 0 && !isFixed ? 1 : 2,
          ),
          boxShadow: [
            BoxShadow(
              color: getStateColor().withOpacity(0.15),
              blurRadius: state == 0 && !isFixed ? 8 : 15,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _buildImageSection(),
            _buildContentSection(),
          ],
        ),
      ),
    );
  }

  Widget _buildImageSection() {
  return Container(
    height: 110,
    decoration: BoxDecoration(
      borderRadius: const BorderRadius.only(
        topLeft: Radius.circular(20),
        topRight: Radius.circular(20),
      ),
      gradient: LinearGradient(
        colors: [
          getStateColor().withOpacity(0.2),
          getStateColor().withOpacity(0.1),
        ],
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
      ),
    ),
    child: Stack(
      children: [
        Center(
          child: ingredient.imageUrl != null && ingredient.imageUrl!.isNotEmpty
              ? ClipRRect(
                  borderRadius: BorderRadius.circular(20),
                  child: CachedNetworkImage(
                    imageUrl: '${ApiConfig.baseUrl}${ingredient.imageUrl}',
                    fit: BoxFit.cover,
                    width: double.infinity,
                    height: double.infinity,
                    placeholder: (context, url) => Center(
                      child: CircularProgressIndicator(
                        valueColor: AlwaysStoppedAnimation(getStateColor()),
                      ),
                    ),
                    errorWidget: (context, url, error) => Icon(
                      ingredient.isSauce
                          ? Icons.local_dining_rounded
                          : Icons.eco_rounded,
                      size: 48,
                      color: getStateColor(),
                    ),
                  ),
                )
              : Icon(
                  ingredient.isSauce
                      ? Icons.local_dining_rounded
                      : Icons.eco_rounded,
                  size: 48,
                  color: getStateColor(),
                ),
        ),
        Positioned(
          top: 8,
          right: 8,
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.all(6),
            decoration: BoxDecoration(
              color: getStateColor(),
              borderRadius: BorderRadius.circular(20),
              boxShadow: [
                BoxShadow(
                  color: getStateColor().withOpacity(0.3),
                  blurRadius: 6,
                  offset: const Offset(0, 2),
                ),
              ],
            ),
            child: Icon(
              getStateIcon(),
              size: 16,
              color: Colors.white,
            ),
          ),
        ),
      ],
    ),
  );
}


  Widget _buildContentSection() {
    return Expanded(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              ingredient.name,
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w700,
                color: textDark,
                height: 1.2,
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 6),
            Text(
              getStateText(),
              style: TextStyle(
                fontSize: 12,
                color: getStateColor(),
                fontWeight: FontWeight.w600,
              ),
            ),
            const Spacer(),
            _buildPriceTag(),
          ],
        ),
      ),
    );
  }

  Widget _buildPriceTag() {
    final isFree = extraPrice == 0;

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: isFree
              ? [
                  primaryGreen.withOpacity(0.1),
                  primaryGreen.withOpacity(0.05),
                ]
              : [
                  accentOrange.withOpacity(0.1),
                  accentOrange.withOpacity(0.05),
                ],
        ),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isFree
              ? primaryGreen.withOpacity(0.3)
              : accentOrange.withOpacity(0.3),
          width: 1,
        ),
      ),
      child: Text(
        isFree ? 'Gratis' : '+\$${extraPrice.toStringAsFixed(2)}',
        style: TextStyle(
          fontSize: 13,
          fontWeight: FontWeight.w700,
          color: isFree ? primaryGreen : accentOrange,
        ),
        textAlign: TextAlign.center,
      ),
    );
  }
}
