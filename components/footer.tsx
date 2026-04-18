import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="https://v0.blob.core.windows.net/v0-v0-chat-prod/rnBZ0Fk66qC.png"
                alt="Ummehandicrafts Logo"
                width={50}
                height={50}
                className="rounded-full"
              />
              <span className="text-xl font-bold text-primary">
                Ummehandicrafts
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Creating beautiful resin molds and handicrafts with love and
              precision. Transform your creative ideas into stunning resin art.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              <a
                href="#products"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Products
              </a>
              <a
                href="#about"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div id="contact" className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>0315-0204505</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>ummehandicrafts@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Pakistan</span>
              </div>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Order on WhatsApp
            </h3>
            <p className="text-sm text-muted-foreground">
              Have questions or want to place a custom order? Reach out to us
              directly!
            </p>
            <Button asChild className="gap-2">
              <a
                href="https://wa.me/9203150204505?text=Hi! I'm interested in your resin molds and crafts."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ummehandicrafts. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
