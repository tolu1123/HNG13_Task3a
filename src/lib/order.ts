import type { CartItem } from "@/hooks/useCartStore";
import { formatNaira, WHATSAPP_NUMBER } from "@/lib/shop";

export interface Order {
  number: string;
  name: string;
  city: string;
  items: CartItem[];
  total: number;
}

/** A short number to tell orders apart in the chat: "AUD-MJ2K4X8Q" */
export const createOrderNumber = () => `AUD-${Date.now().toString(36).toUpperCase()}`;

/** Opens WhatsApp with the order written out. The buyer still has to press Send */
export function orderWhatsAppUrl(order: Order) {
  const message = [
    `Hello, I'd like to place order ${order.number}:`,
    "",
    ...order.items.map(
      (item) => `- ${item.quantity} x ${item.name}: ${formatNaira(item.price * item.quantity)}`
    ),
    "",
    `Total: ${formatNaira(order.total)} (delivery to be agreed)`,
    `Name: ${order.name}`,
    `City: ${order.city}`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
