import Link from "next/link";
import type { ReactNode } from "react";
import BoutiqueImage from "./BoutiqueImage";

export type SalesChannel = "website" | "etsy" | "both" | "coming-soon";

type ProductCardProps = {
  title: string;
  collection: string;
  price: string;
  subtitle?: string;
  imagePath?: string;
  imageAlt?: string;
  imageAvailable?: boolean;
  salesChannel: SalesChannel;
  websiteUrl?: string;
  etsyUrl?: string;
  tags?: string[];
  isFeatured?: boolean;
  createdAt?: string;
  imageNumber?: number;
};

const primaryButtonClassName =
  "mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#7b2635] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_rgba(123,38,53,0.14)] transition hover:bg-[#651f2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b2635]";

const secondaryButtonClassName =
  "mt-3 inline-flex w-full items-center justify-center rounded-full border border-[#0d2742]/20 bg-white/45 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#0d2742] shadow-sm transition hover:border-[#0d2742]/45 hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d2742]";

const disabledButtonClassName =
  "mt-6 inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-stone-200 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-stone-500";

function ChannelLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

function ComingSoonButton() {
  return (
    <button type="button" disabled className={disabledButtonClassName}>
      Coming Soon
    </button>
  );
}

function getProductBadges({
  salesChannel,
  tags = [],
  isFeatured = false,
  createdAt,
}: {
  salesChannel: SalesChannel;
  tags?: string[];
  isFeatured?: boolean;
  createdAt?: string;
}) {
  const normalizedTags = tags.map((tag) => tag.toLowerCase());
  const createdTime = createdAt ? new Date(createdAt).getTime() : 0;
  const newCutoff = new Date("2026-05-07").getTime();
  const badges: string[] = [];

  if (salesChannel === "coming-soon") {
    badges.push("Coming Soon");
  }

  if (isFeatured) {
    badges.push("Best Seller");
  }

  if (createdTime >= newCutoff) {
    badges.push("New");
  }

  if (normalizedTags.includes("personalized")) {
    badges.push("Personalized");
  }

  if (normalizedTags.includes("gift ready")) {
    badges.push("Gift Ready");
  }

  if (
    normalizedTags.includes("team orders") ||
    normalizedTags.includes("team") ||
    normalizedTags.includes("coach") ||
    normalizedTags.includes("group")
  ) {
    badges.push("Team Favorite");
  }

  return [...new Set(badges)].slice(0, 2);
}

export default function ProductCard({
  title,
  collection,
  price,
  subtitle,
  imagePath,
  imageAlt,
  imageAvailable = false,
  salesChannel,
  websiteUrl,
  etsyUrl,
  tags,
  isFeatured = false,
  createdAt,
  imageNumber = 1,
}: ProductCardProps) {
  const actionButtons: ReactNode[] = [];
  const productBadges = getProductBadges({
    salesChannel,
    tags,
    isFeatured,
    createdAt,
  });

  if (salesChannel === "website" && websiteUrl) {
    actionButtons.push(
      <ChannelLink
        key="website"
        href={websiteUrl}
        label="View Details"
        className={primaryButtonClassName}
      />,
    );
  }

  if (salesChannel === "etsy" && etsyUrl) {
    actionButtons.push(
      <ChannelLink
        key="etsy"
        href={etsyUrl}
        label="View on Etsy"
        className={primaryButtonClassName}
      />,
    );
  }

  if (salesChannel === "both") {
    if (websiteUrl) {
      actionButtons.push(
        <ChannelLink
          key="website"
          href={websiteUrl}
          label="View Details"
          className={primaryButtonClassName}
        />,
      );
    }

    if (etsyUrl) {
      actionButtons.push(
        <ChannelLink
          key="etsy"
          href={etsyUrl}
          label="View on Etsy"
          className={secondaryButtonClassName}
        />,
      );
    }
  }

  return (
    <article className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[0_16px_40px_rgba(13,39,66,0.06)] ring-1 ring-stone-200/80 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(13,39,66,0.1)]">
      <div className="relative bg-[#eee5de] p-3">
        <BoutiqueImage
          imagePath={imagePath}
          imageAlt={imageAlt ?? title}
          imageAvailable={imageAvailable}
          className="aspect-[4/3] rounded-[1.35rem]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          placeholderLabel="Product Image"
          imageNumber={imageNumber}
        />
      </div>
      <div className="p-6">
        {productBadges.length > 0 ? (
          <div className="mb-4 flex flex-wrap gap-2">
            {productBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[#7b2635]/15 bg-[#f3e8e7] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#7b2635]"
              >
                {badge}
              </span>
            ))}
          </div>
        ) : null}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7b2635]">
          {collection}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-7 text-stone-950">
          {title}
        </h3>
        {subtitle ? (
          <p className="mt-3 min-h-12 text-sm leading-6 text-stone-600">
            {subtitle}
          </p>
        ) : null}
        <p className="mt-3 text-base font-semibold text-[#0d2742]">{price}</p>

        {salesChannel === "coming-soon" || actionButtons.length === 0 ? (
          <ComingSoonButton />
        ) : (
          actionButtons
        )}
      </div>
    </article>
  );
}
