"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Settings } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-full bg-secondary">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fEQvhhkfVl014R4FuS5fxjdTc22psU.png"
              alt="Ummehandicrafts Logo"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary md:text-2xl">
              Ummehandicrafts
            </h1>
            <p className="text-xs text-muted-foreground md:text-sm">
              Beautiful Resin Molds & Crafts
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#products"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Products
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/admin">
            <Button variant="ghost" size="icon" title="Admin">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Admin Panel</span>
            </Button>
          </Link>
          <Button
            variant="outline"
            size="icon"
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {totalItems}
              </span>
            )}
            <span className="sr-only">Open cart</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
