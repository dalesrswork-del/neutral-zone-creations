import Link from "next/link";
import { notFound } from "next/navigation";
import BoutiqueImage from "../../components/BoutiqueImage";
import { activeCollectionProducts } from "@/data/content/siteContent";
import CollectionProductGrid from "./CollectionProductGrid";

const collections = [
  {
    slug: "sports-mom-gifts",
    title: "Sports Mom Gifts",
    season: "Fall 2026",
    launchStatus: "active" as const,
    description:
      "Custom game day favorites for sports moms who show up, cheer loud, and love a thoughtful personalized gift.",
    imagePath: "/images/collections/sports-mom-gifts.jpg",
    imageAlt: "Sports mom custom gift collection",
    imageAvailable: false,
  },
  {
    slug: "teacher-gifts",
    title: "Teacher Gifts",
    season: "Spring 2026",
    launchStatus: "active" as const,
    description:
      "Polished, personal gifts for teachers, classroom celebrations, appreciation weeks, and end-of-year moments.",
    imagePath: "/images/collections/teacher-gifts.jpg",
    imageAlt: "Teacher personalized gift collection",
    imageAvailable: false,
  },
  {
    slug: "team-gifts",
    title: "Team Gifts",
    season: "Fall 2026",
    launchStatus: "active" as const,
    description:
      "Coordinated custom gifts for players, coaches, squads, and groups that deserve something memorable.",
    imagePath: "/images/collections/team-gifts.jpg",
    imageAlt: "Team gift collection for players and coaches",
    imageAvailable: false,
  },
  {
    slug: "girls-trip-gifts",
    title: "Girls Trip Gifts",
    season: "Summer 2026",
    launchStatus: "active" as const,
    description:
      "Matching and personalized keepsakes for weekend getaways, birthday trips, and best-friend celebrations.",
    imagePath: "/images/collections/girls-trip-gifts.jpg",
    imageAlt: "Girls trip personalized gift collection",
    imageAvailable: false,
  },
  {
    slug: "dog-mom-gifts",
    title: "Dog Mom Gifts",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    description:
      "Sweet custom pieces for proud dog moms, pet lovers, and the everyday joy of celebrating a favorite pup.",
    imagePath: "/images/collections/dog-mom-gifts.jpg",
    imageAlt: "Dog mom personalized gift collection",
    imageAvailable: false,
  },
  {
    slug: "holiday-gifts",
    title: "Holiday Gifts",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    description:
      "Seasonal personalized gifts for festive moments, cozy traditions, and thoughtful holiday giving.",
    imagePath: "/images/collections/holiday-gifts.jpg",
    imageAlt: "Holiday personalized gift collection",
    imageAvailable: false,
  },
  {
    slug: "gifts-under-50",
    title: "Gifts Under $50",
    season: "Core",
    launchStatus: "active" as const,
    description:
      "Boutique-style personalized gift ideas that feel thoughtful, polished, and easy to shop.",
    imagePath: "/images/collections/gifts-under-50.jpg",
    imageAlt: "Boutique gifts under fifty dollars",
    imageAvailable: false,
  },
];

const activeCollections = collections.filter(
  (collection) => collection.launchStatus === "active",
);

export function generateStaticParams() {
  return activeCollections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = activeCollections.find((item) => item.slug === slug);

  if (!collection) {
    notFound();
  }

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
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7b2635]">
                Collection
              </p>
              <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {collection.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
                {collection.description}
              </p>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-600">
                A curated edit of boutique-style personalized pieces, ready to
                inspire thoughtful gifting for this occasion.
              </p>
            </div>

            <div className="relative min-h-80 bg-[#f3e8e7] p-4 sm:min-h-96 sm:p-6">
              <BoutiqueImage
                imagePath={collection.imagePath}
                imageAlt={collection.imageAlt}
                imageAvailable={collection.imageAvailable}
                className="h-full min-h-72 rounded-[1.5rem]"
                sizes="(min-width: 1024px) 45vw, 100vw"
                placeholderLabel="Collection Image"
                placeholderTitle={collection.title}
                placeholderTitleClassName="text-[#0d2742]"
                dividerClassName="mb-6 w-20"
                watermarkClassName="absolute -bottom-12 -right-10 h-40 w-40 opacity-[0.055]"
                frameClassName="absolute inset-4 rounded-[1.25rem] border border-white/70"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
            Shop the Collection
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Personalized favorites
          </h2>
        </div>

        <CollectionProductGrid
          collectionTitle={collection.title}
          products={activeCollectionProducts}
        />
      </section>
    </main>
  );
}
