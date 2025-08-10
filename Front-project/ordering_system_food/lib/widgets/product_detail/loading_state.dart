import 'package:flutter/material.dart';

class LoadingState extends StatelessWidget {
  const LoadingState({super.key, required String message});

  static const Color primaryGreen = Color(0xFF00C853);
  static const Color cardGray = Color(0xFFFFFFFF);
  static const Color textDark = Color(0xFF1A1A1A);
  static const Color textMedium = Color(0xFF5A5A5A);

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: cardGray,
        borderRadius: BorderRadius.circular(32),
      ),
      child: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Stack(
              alignment: Alignment.center,
              children: [
                Container(
                  width: 80,
                  height: 80,
                  decoration: BoxDecoration(
                    color: primaryGreen.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(40),
                  ),
                ),
                const SizedBox(
                  width: 60,
                  height: 60,
                  child: CircularProgressIndicator(
                    color: primaryGreen,
                    strokeWidth: 4,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 24),
            const Text(
              'Cargando ingredientes...',
              style: TextStyle(
                color: textDark,
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'Preparando tu experiencia personalizada',
              style: TextStyle(
                color: textMedium,
                fontSize: 14,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
