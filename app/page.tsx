import Image from "next/image";
import Link from "next/link";
import BoutiqueImage from "./components/BoutiqueImage";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import {
  activeProductCatalog,
  activeTrendingCollections,
  announcementBarContent,
  brandContent,
  contentPreviewSettings,
  customerMessaging,
  footerLinks,
  giftGuides,
  homepageCampaignSlots,
  homepageSectionVisibility,
  occasionCollections,
  productCatalog,
  promoBannerContent,
  seasonalHomepagePresets,
  seasonalHomepageSettings,
  valueCards,
} from "@/data/content/siteContent";

type FeaturedProduct = (typeof activeProductCatalog)[number];
type ProductCatalogItem = (typeof productCatalog)[number];
type HomepageCampaignSlot =
  (typeof homepageCampaignSlots)[keyof typeof homepageCampaignSlots];

const newProductCutoff = new Date("2026-05-07").getTime();

const bestSellerProducts = activeProductCatalog.filter(
  (product) => product.isFeatured,
);

const newAndTrendingProducts = activeProductCatalog.filter((product) => {
  const isNew = new Date(product.createdAt).getTime() >= newProductCutoff;
  const isSeasonal = product.featuredSeasonal || product.tags.includes("seasonal");

  return isNew || isSeasonal;
});

const seasonalPreviewProducts = productCatalog.filter(
  (product) =>
    contentPreviewSettings.showPreviewContent &&
    product.launchStatus !== "archived" &&
    (product.launchStatus === "preview" ||
      String(product.salesChannel) === "coming-soon"),
);

const activeSeasonalHomepagePreset =
  seasonalHomepagePresets[seasonalHomepageSettings.currentSeason];

const enabledHomepageCampaignSlots = Object.values(homepageCampaignSlots).filter(
  (slot) =>
    slot.enabled ||
    (contentPreviewSettings.showPreviewContent && slot.showInPreview),
);

function AnnouncementBar() {
  if (!announcementBarContent.enabled) {
    return null;
  }

  return (
    <div className="border-b border-[#7b2635]/20 bg-[#0d2742] px-4 py-2 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-2 text-center text-xs font-semibold uppercase tracking-[0.12em] sm:flex-row sm:justify-between sm:text-left">
        <p className="leading-5 text-white/90">{announcementBarContent.text}</p>
        <a
          href={announcementBarContent.linkHref}
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#f3e8e7]/35 bg-[#7b2635] px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3e8e7]"
        >
          {announcementBarContent.linkText}
        </a>
      </div>
    </div>
  );
}

function PromoBanner() {
  if (!promoBannerContent.enabled) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
      <div className="overflow-hidden rounded-[2rem] border border-[#7b2635]/15 bg-[#fff8f4] shadow-[0_20px_55px_rgba(13,39,66,0.08)]">
        <div className="grid gap-8 bg-[linear-gradient(135deg,#f3e8e7_0%,#fff8f4_52%,#f8efe7_100%)] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              {promoBannerContent.eyebrow}
            </p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-[#0d2742] sm:text-3xl">
              {activeSeasonalHomepagePreset.promoTitle}
            </h2>
            <p className="mt-4 text-sm leading-6 text-stone-700 sm:text-base sm:leading-7">
              {activeSeasonalHomepagePreset.promoDescription}
            </p>
          </div>

          <a
            href={promoBannerContent.buttonHref}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#7b2635] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635] sm:w-auto"
          >
            {promoBannerContent.buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}

function getCampaignBackgroundClasses(backgroundStyle: string) {
  if (backgroundStyle === "navy") {
    return {
      wrapper:
        "bg-[#0d2742] text-white ring-[#0d2742]/20 shadow-[0_20px_55px_rgba(13,39,66,0.14)]",
      eyebrow: "text-[#f3e8e7]",
      title: "text-white",
      description: "text-white/78",
      button:
        "bg-[#7b2635] text-white hover:bg-[#651f2c] focus-visible:outline-[#f3e8e7]",
      imageFrame: "bg-white/10 ring-white/15",
    };
  }

  if (backgroundStyle === "cream") {
    return {
      wrapper:
        "bg-white text-stone-950 ring-stone-200/80 shadow-[0_20px_55px_rgba(13,39,66,0.08)]",
      eyebrow: "text-[#7b2635]",
      title: "text-[#0d2742]",
      description: "text-stone-700",
      button:
        "bg-[#7b2635] text-white hover:bg-[#651f2c] focus-visible:outline-[#7b2635]",
      imageFrame: "bg-[#eee5de] ring-stone-200/80",
    };
  }

  return {
    wrapper:
      "bg-[#f3e8e7] text-stone-950 ring-[#7b2635]/15 shadow-[0_20px_55px_rgba(13,39,66,0.08)]",
    eyebrow: "text-[#7b2635]",
    title: "text-[#0d2742]",
    description: "text-stone-700",
    button:
      "bg-[#7b2635] text-white hover:bg-[#651f2c] focus-visible:outline-[#7b2635]",
    imageFrame: "bg-white/70 ring-white/80",
  };
}

function CampaignSlotCard({
  slot,
  index,
}: {
  slot: HomepageCampaignSlot;
  index: number;
}) {
  const backgroundClasses = getCampaignBackgroundClasses(slot.backgroundStyle);

  return (
    <article
      className={`grid gap-8 overflow-hidden rounded-[2rem] p-6 ring-1 sm:p-8 lg:grid-cols-[1fr_18rem] lg:items-center ${backgroundClasses.wrapper}`}
    >
      <div>
        <p
          className={`text-sm font-semibold uppercase tracking-[0.2em] ${backgroundClasses.eyebrow}`}
        >
          {slot.eyebrow}
        </p>
        <h2
          className={`mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl ${backgroundClasses.title}`}
        >
          {slot.title}
        </h2>
        <p
          className={`mt-4 text-sm leading-6 sm:text-base sm:leading-7 ${backgroundClasses.description}`}
        >
          {slot.description}
        </p>
        <a
          href={slot.buttonHref}
          className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto ${backgroundClasses.button}`}
        >
          {slot.buttonText}
        </a>
      </div>

      <div
        className={`rounded-[1.75rem] p-3 shadow-[0_18px_45px_rgba(13,39,66,0.08)] ring-1 ${backgroundClasses.imageFrame}`}
      >
        <BoutiqueImage
          imagePath={slot.imagePath}
          imageAlt={slot.imageAlt}
          imageAvailable={false}
          className="min-h-72 rounded-[1.35rem]"
          sizes="(min-width: 1024px) 18rem, 100vw"
          placeholderLabel="Campaign Image"
          placeholderTitle={slot.eyebrow}
          imageNumber={index + 1}
        />
      </div>
    </article>
  );
}

function HomepageCampaignSlots() {
  if (enabledHomepageCampaignSlots.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
      <div className="grid gap-6">
        {enabledHomepageCampaignSlots.map((slot, index) => (
          <CampaignSlotCard
            key={slot.title}
            slot={slot}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function FeaturedProductRow({
  title,
  description,
  products,
}: {
  title: string;
  description: string;
  products: FeaturedProduct[];
}) {
  return (
    <div>
      <div className="mb-6 max-w-2xl">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight text-stone-950 sm:text-3xl">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">
          {description}
        </p>
      </div>

      <div className="-mx-6 flex snap-x gap-6 overflow-x-auto px-6 pb-3 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="w-[18rem] shrink-0 snap-start sm:w-[21rem] lg:w-auto"
          >
            <ProductCard
              title={product.title}
              collection={product.collection}
              price={product.price}
              subtitle={product.subtitle}
              imagePath={product.imagePath}
              imageAlt={product.imageAlt}
              imageAvailable={product.imageAvailable}
              salesChannel={product.salesChannel}
              websiteUrl={product.websiteUrl}
              etsyUrl={product.etsyUrl}
              tags={product.tags}
              isFeatured={product.isFeatured}
              createdAt={product.createdAt}
              imageNumber={index + 1}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function SeasonalPreviewSection({ products }: { products: ProductCatalogItem[] }) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
      <div className="overflow-hidden rounded-[2rem] bg-[#f3e8e7] p-6 shadow-[0_20px_55px_rgba(13,39,66,0.08)] ring-1 ring-[#7b2635]/15 sm:p-8 lg:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
            Seasonal Preview
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Coming Soon for the Season
          </h2>
          <p className="mt-5 text-base leading-7 text-stone-700">
            A first look at upcoming gifts, seasonal drops, and limited-time
            favorites.
          </p>
        </div>

        <div className="-mx-6 flex snap-x gap-6 overflow-x-auto px-6 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="w-[18rem] shrink-0 snap-start sm:w-[21rem] lg:w-auto"
            >
              <ProductCard
                title={product.title}
                collection={product.collection}
                price={product.price}
                subtitle={product.subtitle}
                imagePath={product.imagePath}
                imageAlt={product.imageAlt}
                imageAvailable={product.imageAvailable}
                salesChannel="coming-soon"
                tags={product.tags}
                isFeatured={product.isFeatured}
                createdAt={product.createdAt}
                imageNumber={index + 1}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const showProductShowcase =
    homepageSectionVisibility.bestSellers ||
    homepageSectionVisibility.newAndTrending;
  const showContactSection =
    homepageSectionVisibility.customOrders || homepageSectionVisibility.contact;

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#faf7f2] text-stone-950">
        {homepageSectionVisibility.hero ? (
          <section className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
            <div className="max-w-3xl">
              <Image
                src="/primary-logo.png"
                alt="Neutral Zone Creations"
                width={1774}
                height={887}
                priority
                className="mb-7 h-auto w-40 sm:w-52"
              />
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                {activeSeasonalHomepagePreset.heroEyebrow}
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {activeSeasonalHomepagePreset.heroHeadline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl sm:leading-9">
                {activeSeasonalHomepagePreset.heroDescription}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#shop-by-occasion"
                  className="inline-flex items-center justify-center rounded-full bg-[#7b2635] px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_rgba(123,38,53,0.18)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                >
                  Shop Collections
                </a>
                <a
                  href="#seasonal-shop"
                  className="inline-flex items-center justify-center rounded-full border border-[#0d2742]/20 bg-white/45 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0d2742] shadow-sm transition hover:border-[#0d2742]/45 hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2742]"
                >
                  Seasonal Favorites
                </a>
              </div>
            </div>

            <div className="relative min-h-[28rem] overflow-hidden rounded-[2rem] bg-[#eee5de] p-3 shadow-[0_24px_70px_rgba(13,39,66,0.13)] ring-1 ring-[#7b2635]/10 sm:p-5">
              <Image
                src="/circle-logo.png"
                alt=""
                width={1254}
                height={1254}
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-36 w-36 opacity-10 sm:h-48 sm:w-48"
              />
              {/* Add future hero images in public/images/hero and set heroImageAvailable to true. */}
              <BoutiqueImage
                imagePath={brandContent.heroImagePath}
                imageAlt={brandContent.heroImageAlt}
                imageAvailable={brandContent.heroImageAvailable}
                className="min-h-[25rem] rounded-[1.5rem]"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
                placeholderLabel="Hero Image"
                placeholderLabelClassName="tracking-[0.28em]"
                placeholderTitle="Featured custom gift collection"
                dividerClassName="mb-6 w-20"
                watermarkClassName="absolute -bottom-12 -right-10 h-40 w-40 opacity-[0.055]"
                frameClassName="absolute inset-4 rounded-[1.25rem] border border-white/70"
              />
            </div>
          </section>
        ) : null}

        <PromoBanner />
        <HomepageCampaignSlots />

        {homepageSectionVisibility.seasonalPreview ? (
          <SeasonalPreviewSection products={seasonalPreviewProducts} />
        ) : null}

        {homepageSectionVisibility.giftGuide ? (
          <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              Gift Guide
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Find the Perfect Gift
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {giftGuides.map((guide, index) => (
              <article
                key={guide.title}
                className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_16px_40px_rgba(13,39,66,0.06)] ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(13,39,66,0.1)]"
              >
                <div className="relative bg-[#eee5de] p-3">
                  <BoutiqueImage
                    imagePath={guide.imagePath}
                    imageAlt={guide.imageAlt}
                    imageAvailable={guide.imageAvailable}
                    className="aspect-[5/4] rounded-[1.35rem]"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    placeholderLabel="Gift Guide Image"
                    imageNumber={index + 1}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold leading-7 text-stone-950">
                    {guide.title}
                  </h3>
                  <p className="mt-3 min-h-18 text-sm leading-6 text-stone-600">
                    {guide.description}
                  </p>
                  <Link
                    href={guide.href}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7b2635] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                  >
                    Explore Gifts
                  </Link>
                </div>
              </article>
            ))}
          </div>
          </section>
        ) : null}

        {homepageSectionVisibility.shopByOccasion ? (
          <section
            id="shop-by-occasion"
            className="mx-auto w-full max-w-6xl scroll-mt-36 px-6 pb-20 sm:px-10 lg:scroll-mt-28 lg:pb-28"
          >
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              Browse the boutique
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Shop by Occasion
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {occasionCollections.map((occasion, index) => (
              <article
                key={occasion.title}
                className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_16px_40px_rgba(13,39,66,0.06)] ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(13,39,66,0.1)]"
              >
                <div className="relative bg-[#eee5de] p-3">
                  {/* Add future collection images in public/images/collections and set imageAvailable to true. */}
                  <BoutiqueImage
                    imagePath={occasion.imagePath}
                    imageAlt={occasion.imageAlt}
                    imageAvailable={occasion.imageAvailable}
                    className="aspect-[4/3] rounded-[1.35rem]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    placeholderLabel="Collection Image"
                    imageNumber={index + 1}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xl font-semibold leading-7 text-stone-950">
                    {occasion.title}
                  </p>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-stone-600">
                    {occasion.description}
                  </p>
                  <Link
                    href={occasion.href}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7b2635] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                  >
                    Shop Now
                  </Link>
                </div>
              </article>
            ))}
          </div>
          </section>
        ) : null}

        {homepageSectionVisibility.trending ? (
          <section
            id="seasonal-shop"
            className="mx-auto w-full max-w-6xl scroll-mt-36 px-6 pb-20 sm:px-10 lg:scroll-mt-28 lg:pb-28"
          >
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_20px_55px_rgba(13,39,66,0.08)] ring-1 ring-stone-200/80 sm:p-12">
            <Image
              src="/circle-logo.png"
              alt=""
              width={1254}
              height={1254}
              aria-hidden="true"
              className="absolute -bottom-16 -left-16 h-44 w-44 opacity-[0.06] sm:h-56 sm:w-56"
            />
            <p className="relative text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              Currently Trending
            </p>
            <div className="relative mt-4 max-w-2xl">
              <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Seasonal favorites in the spotlight
              </h2>
              <p className="mt-5 text-base leading-7 text-stone-700">
                {customerMessaging.seasonalShoppingMessage}
              </p>
            </div>

            <div className="relative mt-10 grid gap-6 md:grid-cols-3">
              {activeTrendingCollections.map((collection, index) => (
                <article
                  key={collection.title}
                  className="group overflow-hidden rounded-[1.75rem] bg-[#faf7f2] shadow-[0_16px_40px_rgba(13,39,66,0.06)] ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(13,39,66,0.1)]"
                >
                  <div className="bg-[#eee5de] p-3">
                    <BoutiqueImage
                      imagePath={collection.imagePath}
                      imageAlt={collection.imageAlt}
                      imageAvailable={collection.imageAvailable}
                      className="aspect-[4/3] rounded-[1.35rem]"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      placeholderLabel="Seasonal Image"
                      imageNumber={index + 1}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold leading-7 text-stone-950">
                      {collection.title}
                    </h3>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-stone-600">
                      {collection.description}
                    </p>
                    <Link
                      href={collection.href}
                      className="mt-6 inline-flex items-center justify-center rounded-full bg-[#7b2635] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                    >
                      Explore Collection
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
          </section>
        ) : null}

        {homepageSectionVisibility.whyShopWithUs ? (
          <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              Why Shop With Us
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Custom gifting made easy
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[1.75rem] bg-white p-7 shadow-[0_16px_40px_rgba(13,39,66,0.06)] ring-1 ring-stone-200/80"
              >
                <span className="mb-6 block h-px w-12 bg-[#7b2635]/35" />
                <h3 className="text-lg font-semibold leading-7 text-[#0d2742]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
          </section>
        ) : null}

        {showProductShowcase ? (
          <section
            id="best-sellers"
            className="mx-auto w-full max-w-6xl scroll-mt-36 px-6 pb-20 sm:px-10 lg:scroll-mt-28 lg:pb-28"
          >
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
              Best Sellers
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Customer favorites
            </h2>
            <p className="mt-5 text-base leading-7 text-stone-700">
              A first look at sample products across website and Etsy channels
              for future collection updates.
            </p>
          </div>

          <div className="space-y-14">
            {homepageSectionVisibility.bestSellers ? (
              <FeaturedProductRow
                title="Best Sellers"
                description="A curated row of customer favorites, featured picks, and gift-ready pieces that show off the boutique mix."
                products={bestSellerProducts}
              />
            ) : null}
            {homepageSectionVisibility.newAndTrending ? (
              <FeaturedProductRow
                title="New & Trending"
                description="Freshly added and seasonal product ideas for timely custom gifting moments."
                products={newAndTrendingProducts}
              />
            ) : null}
          </div>
          </section>
        ) : null}

        {homepageSectionVisibility.about ? (
          <section
            id="about"
            className="mx-auto w-full max-w-6xl scroll-mt-36 px-6 pb-20 sm:px-10 lg:scroll-mt-28 lg:pb-28"
          >
          <div className="grid gap-10 overflow-hidden rounded-[2rem] bg-[#f3e8e7] p-8 shadow-[0_20px_55px_rgba(13,39,66,0.08)] ring-1 ring-[#7b2635]/15 sm:p-12 lg:grid-cols-[1fr_22rem] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                About
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Thoughtful gifts, made personal.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                Neutral Zone Creations makes personalized gifts for sports
                moms, teachers, teams, and everyday celebrations that deserve a
                little extra care.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700">
                Each collection is designed with a boutique-style gifting feel,
                seasonal inspiration, and custom details that make every piece
                feel warm, polished, and personal.
              </p>
              <a
                href="mailto:hello@neutralzonecreations.com"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-[#7b2635] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
              >
                Start a Custom Order
              </a>
            </div>
            <div className="rounded-[1.75rem] bg-white/70 p-3 shadow-[0_18px_45px_rgba(13,39,66,0.08)] ring-1 ring-white/80">
              <BoutiqueImage
                imageAvailable={false}
                className="min-h-80 rounded-[1.35rem] ring-[#7b2635]/10"
                placeholderLabel="Image Placeholder"
                placeholderLabelClassName="text-[#0d2742]"
                placeholderTitle="Boutique brand story"
                placeholderTitleClassName="text-xl leading-7"
                dividerClassName="mb-6 w-20"
                watermarkClassName="absolute -bottom-10 -right-10 h-32 w-32 opacity-[0.05]"
                frameClassName="absolute inset-4 rounded-[1.1rem] border border-white/70"
              />
            </div>
          </div>
          </section>
        ) : null}

        {showContactSection ? (
          <section
            id="contact"
            className="mx-auto w-full max-w-6xl scroll-mt-36 px-6 pb-20 sm:px-10 lg:scroll-mt-28 lg:pb-28"
          >
            {homepageSectionVisibility.customOrders ? (
              <div className="mb-20 overflow-hidden rounded-[2rem] bg-[#f3e8e7] p-8 shadow-[0_20px_55px_rgba(13,39,66,0.08)] ring-1 ring-[#7b2635]/15 sm:p-12 lg:mb-24">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                  Custom Orders
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Custom Orders Made Easy
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                  {customerMessaging.bulkOrderMessage}
                </p>
                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-[#7b2635] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                >
                  Start a Custom Order
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  "Choose your occasion",
                  "Personalize the details",
                  "Receive a ready-to-gift design",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="rounded-[1.5rem] bg-white/75 p-6 shadow-[0_12px_30px_rgba(13,39,66,0.05)] ring-1 ring-white/80"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                      Step {index + 1}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold leading-7 text-[#0d2742]">
                      {step}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
              </div>
            ) : null}

            {homepageSectionVisibility.contact ? (
              <div className="overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_20px_55px_rgba(13,39,66,0.08)] ring-1 ring-stone-200 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                  Contact
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Let&apos;s Create Something Thoughtful
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                  Ask about custom gifts, team orders, teacher gifts, seasonal
                  favorites, or a personalized request you have in mind. Share a
                  few details and we&apos;ll help shape something gift-ready.
                </p>
              </div>

              <form className="rounded-[1.75rem] bg-[#faf7f2] p-5 shadow-[0_14px_35px_rgba(13,39,66,0.05)] ring-1 ring-stone-200/80 sm:p-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0d2742]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#7b2635]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0d2742]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#7b2635]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-occasion"
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0d2742]"
                  >
                    Occasion / Gift Type
                  </label>
                  <input
                    id="contact-occasion"
                    type="text"
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#7b2635]"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0d2742]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    className="mt-2 w-full resize-none rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#7b2635]"
                  />
                </div>

                <button
                  type="button"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#7b2635] px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_30px_rgba(123,38,53,0.16)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635] sm:w-auto"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
              </div>
            ) : null}
          </section>
        ) : null}

        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.2fr_1.6fr_1fr] lg:py-20">
            <div>
              <Image
                src="/primary-logo.png"
                alt="Neutral Zone Creations"
                width={1774}
                height={887}
                className="h-auto w-60"
              />
              <p className="mt-6 max-w-sm text-sm leading-6 text-stone-600">
                {brandContent.footerDescription}
              </p>
            </div>

            <div className="grid gap-9 sm:grid-cols-3">
              {footerLinks.map((group) => (
                <div key={group.title}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
                    {group.title}
                  </h3>
                  <div className="mt-5 flex flex-col gap-3.5 text-sm text-stone-600">
                    {group.links.map((link) =>
                      link.href.startsWith("/") ? (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="transition hover:text-[#0d2742]"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          key={link.label}
                          href={link.href}
                          className="transition hover:text-[#0d2742]"
                        >
                          {link.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0d2742]">
                Join the Gift List
              </h3>
              <form className="mt-5 flex flex-col gap-3">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email address"
                  className="rounded-full border border-stone-300 bg-[#faf7f2] px-5 py-3.5 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#7b2635]"
                />
                <button
                  type="button"
                  className="rounded-full bg-[#7b2635] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.12)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]"
                >
                  Sign Up
                </button>
              </form>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
