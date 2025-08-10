// Definición del enum PaymentStatus para representar el estado de un pago.
// Los posibles valores son: pendiente, pagado, cancelado y reembolsado.
export enum PaymentStatus {
    PENDING = "pending",      // Pago pendiente
    PAID = "paid",            // Pago realizado
    CANCELLED = "cancelled",  // Pago cancelado
    REFUNDED = "refunded",    // Pago reembolsado
}