import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/lib/copper/catalog";

export const TAGLINE = "From raw ideas to refined answers.";

export function HeroSection() {
  const products = getProducts();
  return (
    <section
      data-testid="hero"
      id="top"
      className="bg-secondary text-secondary-foreground"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div className="flex flex-col items-start gap-5">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Smart help for every room and meeting
          </h1>
          <p className="text-lg">{TAGLINE}</p>
          <Button asChild size="lg" className="h-11 px-6 text-base">
            <a href="#products">See products</a>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <Image
              key={product.id}
              src={product.cutout}
              alt={`${product.name}, ${product.type}`}
              width={1254}
              height={1254}
              priority
              className="h-auto w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
