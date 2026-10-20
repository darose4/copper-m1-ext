import Image from "next/image";
import { Card } from "@/components/ui/card";
import { formatUsd, getProducts } from "@/lib/copper/catalog";

export function ProductsSection() {
  return (
    <section
      data-testid="products"
      id="products"
      className="scroll-mt-16 py-16"
    >
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-heading text-3xl font-bold">Meet the products</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {getProducts().map((product) => (
            <Card
              key={product.id}
              data-testid="product-card"
              data-product={product.id}
              className="gap-4 p-6"
            >
              <Image
                src={product.cutout}
                alt={`${product.name}, ${product.type}`}
                width={1254}
                height={1254}
                className="mx-auto h-auto w-full max-w-xs"
              />
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-heading text-2xl font-semibold">
                  {product.name}
                </h3>
                <p className="text-primary text-2xl font-bold">
                  {formatUsd(product.priceUsd)}
                </p>
              </div>
              <p className="text-muted-foreground text-sm">{product.type}</p>
              <ul className="flex flex-col gap-3">
                {product.features.map((feature) => (
                  <li key={feature.name}>
                    <p className="font-medium">{feature.name}</p>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground text-sm">
                Colors: {product.colors.join(", ")}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
