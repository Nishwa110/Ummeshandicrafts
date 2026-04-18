"use client";

import { useState } from "react";
import { CartProvider } from "@/context/cart-context";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProductsGrid } from "@/components/products-grid";
import { AboutSection } from "@/components/about-section";
import { Footer } from "@/components/footer";
import { CartSidebar } from "@/components/cart-sidebar";
import { CheckoutDialog } from "@/components/checkout-dialog";

function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      <Header onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <ProductsGrid />
        <AboutSection />
      </main>
      <Footer />
      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />
      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <HomePage />
    </CartProvider>
  );
}
