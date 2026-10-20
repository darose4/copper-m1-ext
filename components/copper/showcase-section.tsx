import Image from "next/image";
import { getProducts } from "@/lib/copper/catalog";

const PHOTOS: Record<
  string,
  { width: number; height: number; caption: string }
> = {
  "/assets/lifestyle/copper-home-desert-light.png": {
    width: 1672,
    height: 941,
    caption:
      "Copper Home keeps the house running in the soft light of the desert.",
  },
  "/assets/lifestyle/copper-notes-stone-desk.png": {
    width: 1672,
    height: 941,
    caption: "Copper Notes clipped on and ready at a stone desk.",
  },
  "/assets/lifestyle/copper-notes-golden-hour.png": {
    width: 1536,
    height: 1024,
    caption: "Copper Notes catches ideas, even at golden hour.",
  },
};

export function ShowcaseSection() {
  const photos = getProducts().flatMap((product) =>
    product.lifestyle.map((src) => ({ product, src })),
  );
  return (
    <section
      data-testid="showcase"
      id="showcase"
      className="bg-muted scroll-mt-16 py-16"
    >
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="font-heading text-3xl font-bold">
          Made for Arizona life
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {photos.map(({ product, src }, index) => {
            const photo = PHOTOS[src];
            if (!photo) return null;
            return (
              <figure
                key={src}
                className={index === 0 ? "md:col-span-2" : undefined}
              >
                <Image
                  src={src}
                  alt={`${product.name} in an Arizona setting: ${photo.caption}`}
                  width={photo.width}
                  height={photo.height}
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className="text-muted-foreground mt-2 text-sm">
                  {photo.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
