import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/main_category.dart';

class MainCategoryCard extends StatelessWidget {
  final MainCategory category;
  final VoidCallback onTap;

  const MainCategoryCard({
    super.key,
    required this.category,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        title: Text(category.name),
        onTap: onTap,
      ),
    );
  }
}
