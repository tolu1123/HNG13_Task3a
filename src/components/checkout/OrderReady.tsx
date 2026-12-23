"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import useCartStore, { useCartHydrated } from "@/hooks/useCartStore";
import { orderWhatsAppUrl } from "@/lib/order";
import { formatNaira } from "@/lib/shop";
import SummaryProductCard from "./SummaryProductCard";

/** The last step of checkout: the order, and the button that sends it on WhatsApp */
function OrderReady() {
  const isHydrated = useCartHydrated();
  const order = useCartStore((state) => state.order);
  const clearCart = useCartStore((state) => state.clearCart);

  // The order is only in this browser, so the server can't draw it
  if (!isHydrated) return <div className='min-h-96' />;

  if (!order)
    return (
      <div className='mx-auto max-w-135 rounded-lg bg-white p-6 sm:p-12 font-manrope text-center'>
        <h2 className='text-[1.75rem]/[110%] font-bold'>No order yet</h2>
        <p className='mt-4 mb-8 text-black/50'>Add something to your cart, then check out.</p>
        <Button asChild>
          <Link href='/'>GO TO SHOP</Link>
        </Button>
      </div>
    );

  return (
    <div className='mx-auto max-w-135 rounded-lg bg-white p-6 sm:p-12 font-manrope'>
      <h2 className='text-[1.75rem]/[110%] font-bold'>One last step, {order.name}</h2>
      <p className='mt-4 mb-8 text-black/50'>
        Send your order on WhatsApp to place it. We&apos;ll agree payment and delivery with you there.
      </p>

      {/* The order */}
      <p className='mb-6 text-sm font-bold'>Order {order.number}</p>
      <div className='flex flex-col gap-6'>
        {order.items.map((item) => (
          <SummaryProductCard key={item.slug} item={item} />
        ))}
      </div>
      <p className='mt-8 flex justify-between'>
        <span className='text-black/50'>TOTAL</span>
        <span className='text-[1.125rem] font-bold text-orange'>{formatNaira(order.total)}</span>
      </p>

      <Button asChild className='mt-8 w-full'>
        <a href={orderWhatsAppUrl(order)} target='_blank' rel='noopener noreferrer' onClick={clearCart}>
          SEND ORDER ON WHATSAPP
        </a>
      </Button>
    </div>
  );
}

export default OrderReady;
