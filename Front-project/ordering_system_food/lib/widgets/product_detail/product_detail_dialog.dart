import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/product.dart';
import 'package:ordering_system_food/models/ingredient.dart';
import 'package:ordering_system_food/services/product_ingredient_service.dart';
import 'package:ordering_system_food/services/product_option_service.dart';
import 'package:ordering_system_food/widgets/product_detail/product_detail_actions.dart';
import 'package:ordering_system_food/widgets/product_detail/product_detail_header.dart';
import 'package:ordering_system_food/widgets/product_detail/product_detail_info.dart';
import 'package:ordering_system_food/widgets/product_detail/product_detail_error.dart';
import 'package:ordering_system_food/widgets/product_detail/ingredient_section.dart';
import 'package:ordering_system_food/widgets/product_detail/modern_section_header.dart';
import 'package:ordering_system_food/widgets/product_detail/floating_action_buttons.dart';
import 'package:ordering_system_food/widgets/product_detail/animated_product_info.dart';
import 'package:ordering_system_food/widgets/product_detail/loading_state.dart';

class ProductDetailDialog extends StatefulWidget {
  final Product product;

  const ProductDetailDialog({super.key, required this.product});

  @override
  State<ProductDetailDialog> createState() => _ProductDetailDialogState();
}

class _ProductDetailDialogState extends State<ProductDetailDialog>
    with TickerProviderStateMixin {
  final Map<int, int> ingredientStates = {}; // 0: neutro, 1: añadir, 2: quitar
  final Map<int, Set<int>> availableStates = {};
  final Map<int, double> extraPrices = {};

  late AnimationController _fadeController;
  late AnimationController _scaleController;
  late AnimationController _slideController;
  late AnimationController _shimmerController;
  late Animation<double> _fadeAnimation;
  late Animation<double> _scaleAnimation;
  late Animation<Offset> _slideAnimation;

  List<Ingredient> fixedIngredients = [];
  List<Ingredient> sauces = [];
  List<Ingredient> ingredients = [];

  bool isLoading = true;
  String? errorMessage;

  // Colores tema (reutilizables)
  static const Color primaryGreen = Color(0xFF00C853);
  static const Color darkGreen = Color(0xFF00A843);
  static const Color accentOrange = Color(0xFFFF7043);
  static const Color accentBlue = Color(0xFF42A5F5);
  static const Color backgroundGray = Color(0xFFF8F9FA);
  static const Color cardGray = Color(0xFFFFFFFF);
  static const Color textDark = Color(0xFF1A1A1A);
  static const Color textMedium = Color(0xFF5A5A5A);
  static const Color borderLight = Color(0xFFE0E0E0);
  static const Color shadowColor = Color(0xFF000000);

  @override
  void initState() {
    super.initState();
    _initializeAnimations();
    loadIngredients();
    _startAnimations();
  }

  void _initializeAnimations() {
    _fadeController = AnimationController(
      duration: const Duration(milliseconds: 500),
      vsync: this,
    );
    _scaleController = AnimationController(
      duration: const Duration(milliseconds: 400),
      vsync: this,
    );
    _slideController = AnimationController(
      duration: const Duration(milliseconds: 450),
      vsync: this,
    );
    _shimmerController = AnimationController(
      duration: const Duration(milliseconds: 1500),
      vsync: this,
    )..repeat();

    _fadeAnimation = Tween<double>(begin: 0.0, end: 1.0).animate(
      CurvedAnimation(parent: _fadeController, curve: Curves.easeOutQuart),
    );
    _scaleAnimation = Tween<double>(begin: 0.8, end: 1.0).animate(
      CurvedAnimation(parent: _scaleController, curve: Curves.elasticOut),
    );
    _slideAnimation =
        Tween<Offset>(begin: const Offset(0, 0.3), end: Offset.zero).animate(
          CurvedAnimation(parent: _slideController, curve: Curves.easeOutCubic),
        );
  }

  void _startAnimations() {
    _fadeController.forward();
    _scaleController.forward();
    _slideController.forward();
  }

  @override
  void dispose() {
    _fadeController.dispose();
    _scaleController.dispose();
    _slideController.dispose();
    _shimmerController.dispose();
    super.dispose();
  }

  Future<void> loadIngredients() async {
    try {
      setState(() {
        isLoading = true;
        errorMessage = null;
      });

      final baseIngredients =
          await ProductIngredientService.fetchIngredientsByProductId(
              widget.product.id);
      fixedIngredients = baseIngredients;

      final options =
          await ProductOptionService.fetchOptionsByProductId(widget.product.id);
      final allOptions = <int, Ingredient>{};

      for (final po in options) {
        final ingr = po.ingredient;
        allOptions[ingr.id] = ingr;
        ingredientStates.putIfAbsent(ingr.id, () => 0);

        double extraPrice = po.extraPrice is String
            ? double.tryParse(po.extraPrice as String) ?? 0.0
            : po.extraPrice;

        extraPrices[ingr.id] = extraPrice;

        final Set<int> states = {};
        if (po.isAddable == true) states.add(1);
        if (po.isRemovable == true) states.add(2);
        availableStates[ingr.id] = states;
      }

      sauces = allOptions.values.where((i) => i.isSauce).toList();
      ingredients = allOptions.values.where((i) => !i.isSauce).toList();
    } catch (e) {
      setState(() {
        errorMessage = 'Error al cargar ingredientes: $e';
      });
    } finally {
      if (mounted) {
        setState(() {
          isLoading = false;
        });
      }
    }
  }

  void cycleState(int ingredientId) {
    final available = availableStates[ingredientId] ?? {};
    int current = ingredientStates[ingredientId] ?? 0;
    int next = current;

    do {
      next = (next + 1) % 3;
      if (next == 0 || available.contains(next)) break;
    } while (next != current);

    setState(() {
      ingredientStates[ingredientId] = next;
    });
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _fadeAnimation,
      builder: (context, child) {
        return Container(
          color: Colors.black.withOpacity(0.6 * _fadeAnimation.value),
          child: Dialog(
            backgroundColor: Colors.transparent,
            insetPadding: const EdgeInsets.all(16),
            child: AnimatedBuilder(
              animation: _scaleAnimation,
              builder: (context, child) {
                return Transform.scale(
                  scale: _scaleAnimation.value,
                  child: SlideTransition(
                    position: _slideAnimation,
                    child: _buildDialogContent(),
                  ),
                );
              },
            ),
          ),
        );
      },
    );
  }

  Widget _buildDialogContent() {
    return Container(
      constraints: BoxConstraints(
        maxHeight: MediaQuery.of(context).size.height * 0.9,
        maxWidth: MediaQuery.of(context).size.width * 0.95,
      ),
      decoration: BoxDecoration(
        color: cardGray,
        borderRadius: BorderRadius.circular(32),
      ),
      child: isLoading
          ? const LoadingState(message: 'Cargando ingredientes...')
          : errorMessage != null
              ? ProductDetailError(
                  message: errorMessage!,
                  onRetry: loadIngredients,
                  onClose: () => Navigator.of(context).pop(),
                )
              : _buildMainContent(),
    );
  }

  Widget _buildMainContent() {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        ProductDetailHeader(product: widget.product),
        Expanded(
          child: Container(
            decoration: const BoxDecoration(
              color: backgroundGray,
            ),
            child: Stack(
              children: [
                SingleChildScrollView(
                  padding: const EdgeInsets.fromLTRB(20, 20, 20, 120),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      AnimatedProductInfo(product: widget.product),
                      const SizedBox(height: 28),

                      if (fixedIngredients.isNotEmpty) ...[
                        ModernSectionHeader(
                          title: "Ingredientes incluidos",
                          icon: Icons.check_circle_rounded,
                          color: primaryGreen,
                        ),
                        const SizedBox(height: 16),
                        IngredientSection(
                          list: fixedIngredients,
                          isFixed: true,
                          ingredientStates: ingredientStates,
                          extraPrices: extraPrices,
                          onTap: (_) {},
                        ),
                        const SizedBox(height: 28),
                      ],

                      if (sauces.isNotEmpty) ...[
                        ModernSectionHeader(
                          title: "Salsas disponibles",
                          icon: Icons.local_dining_rounded,
                          color: accentOrange,
                        ),
                        const SizedBox(height: 16),
                        IngredientSection(
                          list: sauces,
                          ingredientStates: ingredientStates,
                          extraPrices: extraPrices,
                          onTap: cycleState,
                        ),
                        const SizedBox(height: 28),
                      ],

                      if (ingredients.isNotEmpty) ...[
                        ModernSectionHeader(
                          title: "Personaliza tu producto",
                          icon: Icons.tune_rounded,
                          color: accentBlue,
                        ),
                        const SizedBox(height: 16),
                        IngredientSection(
                          list: ingredients,
                          ingredientStates: ingredientStates,
                          extraPrices: extraPrices,
                          onTap: cycleState,
                        ),
                      ],
                    ],
                  ),
                ),
                ProductDetailActions(
                  onCancel: () => Navigator.of(context).pop(),
                  onAddToCart: () {  },
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
