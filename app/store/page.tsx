import type { Metadata } from "next";
import Image from "next/image";
import { placeholderImage } from "@/app/_lib/placeholder-image";

export const metadata: Metadata = {
  title: "Store | CreatedByRaja",
  description: "Buy prints, photo packs, and video.",
};

const products = [
  {
    name: "Single Photo",
    description: "One high-resolution digital image, ready to download.",
    price: "$15",
    seed: "gridiron-2",
  },
  {
    name: "5-Photo Pack",
    description: "Five of your best shots from the shoot or event.",
    price: "$60",
    seed: "hardwood-1",
  },
  {
    name: "10-Photo Pack",
    description: "Ten images, our most popular package for teams.",
    price: "$100",
    seed: "track-1",
  },
  {
    name: "Highlight Video",
    description: "A short edited video reel set to music.",
    price: "$120",
    seed: "pitch-1",
  },
  {
    name: "Full Game Coverage",
    description: "Full digital gallery from an entire game or event.",
    price: "$250",
    seed: "gridiron-1",
  },
  {
    name: "Print (8x10)",
    description: "Physical print, shipped to your door.",
    price: "$25",
    seed: "track-2",
  },
];

export default function StorePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
      <p className="text-sm font-semibold tracking-[0.3em] text-accent uppercase">
        Store
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Photos &amp; Video
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        Checkout isn&apos;t live yet — pricing below is a placeholder while
        the store is built out.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.name}
            className="flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface"
          >
            <div className="relative aspect-[3/2] bg-background">
              <Image
                src={placeholderImage(product.seed, 480, 320)}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div>
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {product.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-2xl font-bold text-accent">
                  {product.price}
                </p>
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-full border border-border px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase"
                >
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
