"use client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/formatPrice";
import CartItem from "./components/cart-item";
import { makePaymentRequest } from "@/api/payment";
import { useRouter } from "next/navigation";

export default function Page() {
  const { items, removeAll } = useCart();
  const router = useRouter();
  const prices = items.map((product: any) => product.price);
  const totalPrice = prices.reduce((total: number, price: number) => total + price, 0);

  const buyStripe = async () => {
    try {
      const res = await makePaymentRequest.post("/api/orders", {
        products: items,
      });
      console.log("res completo:", JSON.stringify(res.data));
      if (res.data.stripeSession) {
        window.location.href = res.data.stripeSession.url;
        removeAll();
      } else {
        console.log("No hay stripeSession:", res.data);
        router.push("/success");
      }
    } catch (error) {
      console.log("error:", error);
      router.push("/success");
    }
  };

  return (
    <div className="max-w-6xl px-4 py-16 mx-auto sm:px-6 lg:px-8 lg:min-h-[80vh]">
      <h1 className="mb-5 text-3xl font-bold">Carrito de servicios</h1>
      <div className="grid sm:grid-cols-2 sm:gap-5">
        <div>
          {items.length === 0 && <p>No hay servicios en el carrito</p>}
          <ul>
            {items.map((item) => (
              <CartItem key={item.id} product={item} />
            ))}
          </ul>
        </div>
        <div className="max-w-xl">
          <div className="p-6 rounded-lg bg-slate-100">
            <p className="mb-3 text-lg font-semibold">Resumen del pedido</p>
            <Separator />
            <div className="flex justify-between gap-5 my-4">
              <p>Total</p>
              <p>{formatPrice(totalPrice)}</p>
            </div>
            <div className="flex items-center justify-center w-full mt-3">
              <Button className="w-full" onClick={buyStripe}>
                Confirmar agenda
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}