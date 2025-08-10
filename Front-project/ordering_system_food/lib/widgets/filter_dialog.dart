import 'package:flutter/material.dart';
import 'package:ordering_system_food/models/category.dart';

void showCategoryFilterDialog({
  required BuildContext context,
  required List<Category> categories,
  required int? selectedCategoryId,
  required void Function(int?) onApply,
}) {
  int? tempSelectedId = selectedCategoryId;

  showDialog(
    context: context,
    builder: (context) {
      return StatefulBuilder(
        builder: (context, setDialogState) {
          Widget buildRadioOption(String label, int? value) {
            final isSelected = value == tempSelectedId;
            return Container(
              margin: const EdgeInsets.only(bottom: 8),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: isSelected
                      ? Theme.of(context).colorScheme.primary
                      // ignore: deprecated_member_use
                      : Theme.of(context).colorScheme.outline.withOpacity(0.3),
                ),
                color: isSelected
                    // ignore: deprecated_member_use
                    ? Theme.of(context).colorScheme.primary.withOpacity(0.1)
                    : null,
              ),
              child: RadioListTile<int?>(
                title: Text(
                  label,
                  style: TextStyle(
                    fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    color: isSelected
                        ? Theme.of(context).colorScheme.primary
                        : null,
                  ),
                ),
                value: value,
                groupValue: tempSelectedId,
                onChanged: (newValue) {
                  setDialogState(() {
                    tempSelectedId = newValue;
                  });
                },
              ),
            );
          }

          return AlertDialog(
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
            title: Row(
              children: [
                Icon(Icons.filter_list, color: Theme.of(context).colorScheme.primary),
                const SizedBox(width: 8),
                const Text('Filtros'),
              ],
            ),
            content: SizedBox(
              width: double.maxFinite,
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    buildRadioOption('Limpiar filtros', null),
                    const SizedBox(height: 8),
                    ...categories.map((category) =>
                      buildRadioOption(category.name, category.id)),
                  ],
                ),
              ),
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(),
                child: const Text('Cancelar'),
              ),
              ElevatedButton(
                onPressed: () {
                  Navigator.of(context).pop();
                  onApply(tempSelectedId);
                },
                child: const Text('Aplicar'),
              ),
            ],
          );
        },
      );
    },
  );
}
