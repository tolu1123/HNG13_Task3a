import useCartStore from "@/hooks/useCartStore";
import { formatNaira } from "@/lib/shop";

function SummaryCashCalculation() {
  const total = useCartStore((state) => state.total);
  return (
    <div className='font-manrope mt-8 flex flex-col gap-2'>
      <p className='flex justify-between gap-4'>
        <span className='text-[0.9375rem]/[166.667%] text-black/50'>DELIVERY</span>
        <span className='text-[0.9375rem]/[166.667%] font-bold text-right'>Agreed on WhatsApp</span>
      </p>
      <p className='flex justify-between gap-4'>
        <span className='text-[0.9375rem]/[166.667%] text-black/50'>TOTAL</span>
        <span className='text-[1.125rem]/[166.667%] text-orange font-bold'>{formatNaira(total)}</span>
      </p>
    </div>
  );
}

export default SummaryCashCalculation;
