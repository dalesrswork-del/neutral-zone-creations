import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import BoutiqueImage from "../../components/BoutiqueImage";
import ProductCard from "../../components/ProductCard";
import { activeProductCatalog, websiteProducts } from "@/data/content/siteContent";

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_40px_rgba(13,39,66,0.05)] ring-1 ring-stone-200/80 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7b2635]">
        {title}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function generateStaticParams() {
  return websiteProducts.map((product) => ({
    slug: product.id,
  }));
}

function getRelatedProducts(product: (typeof websiteProducts)[number]) {
  const otherProducts = activeProductCatalog.filter(
    (item) => item.id !== product.id,
  );
  const sameCollectionProducts = otherProducts.filter(
    (item) => item.collection === product.collection,
  );
  const fallbackProducts = otherProducts.filter(
    (item) => item.collection !== product.collection,
  );

  return [...sameCollectionProducts, ...fallbackProducts].slice(0, 3);
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = websiteProducts.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <main className="min-h-screen bg-[#faf7f2] text-stone-950">
      <section className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10 lg:py-16">
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-[#7b2635]/15 bg-white/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7b2635] shadow-sm transition hover:border-[#7b2635]/35 hover:bg-white/75 hover:text-[#0d2742] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
        >
          Back to Home
        </Link>

        <div className="mt-10 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(13,39,66,0.1)] ring-1 ring-stone-200/80">
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative bg-[#eee5de] p-4 sm:p-6">
              <BoutiqueImage
                imagePath={product.imagePath}
                imageAlt={product.imageAlt}
                imageAvailable={product.imageAvailable}
                className="min-h-[24rem] rounded-[1.5rem] sm:min-h-[32rem]"
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholderLabel="Product Image"
                placeholderTitle={product.title}
                placeholderTitleClassName="text-[#0d2742]"
                dividerClassName="mb-6 w-20"
                watermarkClassName="absolute -bottom-12 -right-10 h-40 w-40 opacity-[0.055]"
                frameClassName="absolute inset-4 rounded-[1.25rem] border border-white/70"
              />
            </div>

            <div className="p-8 sm:p-12 lg:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b2635]">
                Product
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#0d2742]">
                {product.collection}
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {product.title}
              </h1>
              <p className="mt-5 text-2xl font-semibold text-[#0d2742]">
                {product.price}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#0d2742]/15 bg-[#faf7f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0d2742]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 rounded-[1.5rem] bg-[#faf7f2] p-5 ring-1 ring-stone-200/80 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7b2635]">
                  Ready to personalize?
                </p>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Send a few details and we&apos;ll help shape a gift-ready
                  custom piece.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="mailto:hello@neutralzonecreations.com"
                    className="inline-flex items-center justify-center rounded-full bg-[#7b2635] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                  >
                    Start a Custom Order
                  </a>
                  {product.salesChannel === "both" && product.etsyUrl ? (
                    <a
                      href={product.etsyUrl}
                      className="inline-flex items-center justify-center rounded-full border border-[#0d2742]/20 bg-white/45 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0d2742] shadow-sm transition hover:border-[#0d2742]/45 hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2742]"
                    >
                      View on Etsy
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 pb-20 sm:px-10 lg:grid-cols-2 lg:pb-28">
        <DetailSection title="Description">
          <p className="text-base leading-7 text-stone-700">
            {product.description}
          </p>
        </DetailSection>

        <DetailSection title="Personalization Details">
          <ul className="space-y-3 text-base leading-7 text-stone-700">
            {product.personalizationDetails.map((detail) => (
              <li key={detail} className="flex gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7b2635]" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </DetailSection>

        <DetailSection title="Perfect For">
          <div className="flex flex-wrap gap-2">
            {product.perfectFor.map((occasion) => (
              <span
                key={occasion}
                className="rounded-full border border-[#0d2742]/15 bg-[#faf7f2] px-4 py-2 text-sm font-semibold text-[#0d2742]"
              >
                {occasion}
              </span>
            ))}
          </div>
        </DetailSection>

        <DetailSection title="Shipping / Fulfillment">
          <p className="text-base leading-7 text-stone-700">
            {product.fulfillmentNote}
          </p>
        </DetailSection>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
            You may also love
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            More personalized favorites
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((relatedProduct, index) => (
            <ProductCard
              key={relatedProduct.id}
              title={relatedProduct.title}
              collection={relatedProduct.collection}
              price={relatedProduct.price}
              subtitle={relatedProduct.subtitle}
              imagePath={relatedProduct.imagePath}
              imageAlt={relatedProduct.imageAlt}
              imageAvailable={relatedProduct.imageAvailable}
              salesChannel={relatedProduct.salesChannel}
              websiteUrl={relatedProduct.websiteUrl}
              etsyUrl={relatedProduct.etsyUrl}
              tags={relatedProduct.tags}
              isFeatured={relatedProduct.isFeatured}
              createdAt={relatedProduct.createdAt}
              imageNumber={index + 1}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
