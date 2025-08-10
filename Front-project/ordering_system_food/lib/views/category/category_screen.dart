import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/category.dart';
import 'package:ordering_system_food/models/product.dart';
import 'package:ordering_system_food/services/category_service.dart';
import 'package:ordering_system_food/services/product_service.dart';
import 'package:ordering_system_food/views/menu/main_category_screen.dart';
import 'package:ordering_system_food/widgets/filter_dialog.dart';
import 'package:ordering_system_food/widgets/header_section.dart';
import 'package:ordering_system_food/widgets/product_list.dart';

class CategoryScreen extends StatefulWidget {
  final int mainCategoryId;

  const CategoryScreen({super.key, required this.mainCategoryId});

  @override
  State<CategoryScreen> createState() => _CategoryScreenState();
}

class _CategoryScreenState extends State<CategoryScreen>
    with TickerProviderStateMixin {
  late Future<List<Category>> _futureCategories;
  List<Category> _categories = [];
  int? _selectedCategoryId;
  List<Product> _products = [];
  bool _isLoadingProducts = false;
  String? _productsError;
  late AnimationController _animationController;
  late Animation<double> _fadeAnimation;

  @override
  void initState() {
    super.initState();
    _animationController = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _fadeAnimation = Tween<double>(begin: 0.0, end: 1.0).animate(
      CurvedAnimation(parent: _animationController, curve: Curves.easeInOut),
    );
    _loadCategoriesAndProducts();
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  Future<void> _loadCategoriesAndProducts() async {
    _futureCategories = CategoryService.fetchCategoriesByMainCategory(
      widget.mainCategoryId,
    );
    try {
      _categories = await _futureCategories;
    } catch (_) {
      _categories = [];
    }
    _loadProductsByMainCategory();
  }

  Future<void> _loadProductsByMainCategory() async {
    setState(() {
      _isLoadingProducts = true;
      _productsError = null;
    });

    try {
      final products = await ProductService.fetchProductsByMainCategory(
        widget.mainCategoryId,
      );
      if (mounted) {
        setState(() {
          _products = products;
          _isLoadingProducts = false;
          _selectedCategoryId = null;
        });
        _animationController.forward();
      }
    } catch (error) {
      if (mounted) {
        setState(() {
          _isLoadingProducts = false;
          _productsError = error.toString();
        });
      }
    }
  }

  Future<void> _selectCategory(int? categoryId) async {
    if (categoryId == null) {
      _clearFilter();
      return;
    }

    setState(() {
      _isLoadingProducts = true;
      _productsError = null;
    });
    _animationController.reset();

    try {
      final products = await ProductService.fetchProductsByCategory(categoryId);
      if (mounted) {
        setState(() {
          _selectedCategoryId = categoryId;
          _products = products;
          _isLoadingProducts = false;
        });
        _animationController.forward();
      }
    } catch (error) {
      if (mounted) {
        setState(() {
          _isLoadingProducts = false;
          _productsError = error.toString();
        });
      }
    }
  }

  void _clearFilter() {
    _loadProductsByMainCategory();
  }

  void _showFilterDialog() {
    showCategoryFilterDialog(
      context: context,
      categories: _categories,
      selectedCategoryId: _selectedCategoryId,
      onApply: _selectCategory,
    );
  }

  void _goBackToMainCategory() {
    // Navega reemplazando esta página para no saturar el stack
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (context) => const MainCategoryScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Theme.of(context).colorScheme.surface,
      body: CustomScrollView(
        slivers: [
          // Sin SliverAppBar para barra superior
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.only(
                      top: 40,
                    ), // margen arriba del botón
                    child: ElevatedButton.icon(
                      icon: const Icon(Icons.arrow_back),
                      label: const Text('Regresar a Menú Principal'),
                      onPressed: _goBackToMainCategory,
                      style: ElevatedButton.styleFrom(
                        minimumSize: const Size.fromHeight(48),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16),
                        ),
                      ),
                    ),
                  ),

                  const SizedBox(height: 20), // espacio después del botón

                  HeaderSection(
                    selectedCategoryId: _selectedCategoryId,
                    onFilterTap: _showFilterDialog,
                  ),

                  const SizedBox(height: 12),

                  const SizedBox(height: 20),
                ],
              ),
            ),
          ),

          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            sliver: ProductList(
              products: _products,
              isLoading: _isLoadingProducts,
              error: _productsError,
              fadeAnimation: _fadeAnimation,
              animationController: _animationController,
              onRetry: () => _selectCategory(_selectedCategoryId),
            ),
          ),
        ],
      ),
    );
  }
}
