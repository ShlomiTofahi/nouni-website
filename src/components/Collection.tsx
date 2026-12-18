import Image from "next/image";
import type { Product } from "@/data/products";

type CollectionProps = {
  products: Product[];
  query: string;
};

export default function Collection({ products, query }: CollectionProps) {
  return (
    <section
      id="collection"
      className="px-3 py-8 pb-[55px] tablet:px-6 tablet:py-10 wide:px-[2%] wide:pt-[45px]"
    >
      <div className="text-center text-xs tracking-[0.22em]">
        COLLECTION 01
      </div>
      <h2 className="mt-3 mb-[35px] text-center text-[clamp(28px,4vw,48px)] font-normal tracking-[-0.035em]">
        The Everyday Edit.
      </h2>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-[22px] tablet:gap-x-[18px] tablet:gap-y-7 wide:grid-cols-4 wide:gap-[clamp(12px,1.4vw,24px)]">
          {products.map((product) => (
            <article key={product.id} className="min-w-0">
              <Image
                src={product.image}
                alt={product.alt}
                width={product.imageWidth}
                height={product.imageHeight}
                sizes="(max-width: 1100px) 50vw, 25vw"
                className="block aspect-[3/4] w-full bg-tile object-contain"
              />
              <h3 className="mt-[14px] mb-[5px] text-sm font-medium tablet:text-base">
                {product.name}
              </h3>
              <p className="m-0 text-xs text-muted tablet:text-sm">
                {product.color}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="m-0 text-center text-sm text-muted">
          No products match &ldquo;{query}&rdquo;.
        </p>
      )}
    </section>
  );
}
