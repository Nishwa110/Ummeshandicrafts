import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Handcrafted with Love
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Create Beautiful{" "}
              <span className="text-primary">Resin Art</span> with Premium Molds
            </h1>
            <p className="max-w-xl text-pretty text-lg text-muted-foreground">
              Discover our collection of high-quality silicone molds for
              creating stunning resin crafts. From coasters to ashtrays, bring
              your creative visions to life.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button size="lg" asChild>
                <a href="#products">Shop Now</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href="https://wa.me/9203150204505?text=Hi! I'm interested in your resin molds and crafts."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact on WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl" />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fEQvhhkfVl014R4FuS5fxjdTc22psU.png"
                alt="Ummehandicrafts"
                width={400}
                height={400}
                className="relative mx-auto rounded-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
