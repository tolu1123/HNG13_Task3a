import AppHeader from "@/components/AppHeader";
import OrderReady from "@/components/checkout/OrderReady";

function page() {
  return (
    <main className='w-full bg-offwhite'>
      <AppHeader />
      <div className='container py-16 sm:py-24'>
        <OrderReady />
      </div>
    </main>
  );
}

export default page;
