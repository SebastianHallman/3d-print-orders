import { Suspense } from "react";
import NavBar from "@/components/navBar";
import Footer from "@/components/footer";
import OrderTracker from "@/components/orderTracker";

export default function OrderPage({ params }: PageProps<"/orders/[id]">) {
  return (
    <>
      <NavBar />
      <main className="mx-auto w-full max-w-xl flex-1 px-5 py-12">
        <Suspense fallback={<p role="status">Loading order…</p>}>
          <OrderTracker params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
