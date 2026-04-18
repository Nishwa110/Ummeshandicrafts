import { Palette, Award, Heart, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Palette,
    title: "Premium Quality",
    description:
      "Our silicone molds are made from food-grade, high-quality silicone for long-lasting use.",
  },
  {
    icon: Award,
    title: "Unique Designs",
    description:
      "Exclusive designs crafted to help you create one-of-a-kind resin art pieces.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "Each product is carefully crafted with attention to detail and passion for the craft.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description:
      "We deliver across Pakistan. Fast and reliable shipping to your doorstep.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-muted/50 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
            Why Choose Us?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            We are passionate about providing the best resin crafting supplies
            to help you bring your creative visions to life.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-none bg-card text-center shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-primary/10"
            >
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
