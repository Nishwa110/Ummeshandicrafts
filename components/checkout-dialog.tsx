"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, MessageCircle, Loader2 } from "lucide-react";

const DELIVERY_CHARGES = 350;

interface CheckoutDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutDialog({ open, onClose }: CheckoutDialogProps) {
  const { items, totalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });
  const [bulkOrder, setBulkOrder] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBulkOrderClick = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in placing a bulk order from Ummehandicrafts.\n\nItems:\n${items
        .map((item) => `- ${item.name} (x${item.quantity})`)
        .join("\n")}\n\nTotal: Rs. ${totalPrice.toLocaleString()}`
    );
    window.open(`https://wa.me/9203150204505?text=${message}`, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      const orderData = {
        customer_name: formData.name,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        notes: formData.notes || null,
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: totalPrice,
        delivery_charges: DELIVERY_CHARGES,
        total: totalPrice + DELIVERY_CHARGES,
        status: "pending",
      };

      const { error } = await supabase.from("orders").insert(orderData);

      if (error) {
        console.error("[v0] Error saving order:", error);
        alert("Failed to place order. Please try again.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      clearCart();
    } catch (err) {
      console.error("[v0] Error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ name: "", phone: "", address: "", city: "", notes: "" });
    setBulkOrder(false);
    onClose();
  };

  if (submitted) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-2xl">Order Placed!</DialogTitle>
            <DialogDescription className="text-base">
              Thank you for your order! We will contact you soon to confirm
              your order details.
            </DialogDescription>
            <Button onClick={handleClose} className="mt-4">
              Continue Shopping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Complete Your Order</DialogTitle>
          <DialogDescription>
            Please fill in your details to place your order
          </DialogDescription>
        </DialogHeader>

        <div className="mb-4 rounded-lg bg-muted p-4">
          <h4 className="mb-2 font-medium">Order Summary</h4>
          <div className="space-y-1 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>Rs. {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>Rs. {totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Delivery Charges</span>
            <span>Rs. {DELIVERY_CHARGES.toLocaleString()}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-primary">
              Rs. {(totalPrice + DELIVERY_CHARGES).toLocaleString()}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="03XX-XXXXXXX"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Enter your city"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Complete Address *</Label>
            <Textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="House/Street/Area details"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Any special instructions..."
            />
          </div>

          <Separator />

          <div className="flex items-start space-x-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <Checkbox
              id="bulkOrder"
              checked={bulkOrder}
              onCheckedChange={(checked) => setBulkOrder(checked as boolean)}
            />
            <div className="flex-1 space-y-1">
              <Label
                htmlFor="bulkOrder"
                className="cursor-pointer font-medium leading-none"
              >
                Want to order in bulk? DM
              </Label>
              <p className="text-sm text-muted-foreground">
                Check this box if you want to place a bulk order and discuss
                pricing on WhatsApp
              </p>
            </div>
          </div>

          {bulkOrder && (
            <Button
              type="button"
              variant="outline"
              className="w-full gap-2 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
              onClick={handleBulkOrderClick}
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp for Bulk Order
            </Button>
          )}

          <Button type="submit" className="w-full" size="lg" disabled={bulkOrder || loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Placing Order...
              </>
            ) : bulkOrder ? (
              "Use WhatsApp for Bulk Orders"
            ) : (
              "Place Order"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
