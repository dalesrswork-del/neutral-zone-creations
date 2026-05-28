import Image from "next/image";

type BoutiqueImageProps = {
  imagePath?: string;
  imageAlt?: string;
  imageAvailable?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  placeholderLabel?: string;
  placeholderLabelClassName?: string;
  placeholderTitle?: string;
  placeholderTitleClassName?: string;
  dividerClassName?: string;
  imageNumber?: number;
  watermarkClassName?: string;
  frameClassName?: string;
};

function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function BoutiqueImage({
  imagePath,
  imageAlt = "",
  imageAvailable = false,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
  placeholderLabel = "Image Placeholder",
  placeholderLabelClassName,
  placeholderTitle,
  placeholderTitleClassName,
  dividerClassName,
  imageNumber,
  watermarkClassName = "absolute -bottom-8 -right-8 h-24 w-24 opacity-[0.045]",
  frameClassName = "absolute inset-3 rounded-[1.1rem] border border-white/70",
}: BoutiqueImageProps) {
  if (imageAvailable && imagePath) {
    return (
      <div className={cx("relative overflow-hidden", className)}>
        <Image
          src={imagePath}
          alt={imageAlt}
          fill
          priority={priority}
          sizes={sizes}
          className={cx(
            "object-cover transition duration-500 group-hover:scale-105",
            imageClassName,
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cx(
        "relative flex flex-col items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#fbf7f1,#f3e4e2_55%,#eef1f3)] p-8 text-center shadow-inner ring-1 ring-white/80",
        className,
      )}
    >
      <div className={frameClassName} />
      <Image
        src="/circle-logo.png"
        alt=""
        width={1254}
        height={1254}
        aria-hidden="true"
        className={watermarkClassName}
      />
      <span
        className={cx(
          "relative mb-5 h-px w-16 bg-[#7b2635]/35",
          dividerClassName,
        )}
      />
      <p
        className={cx(
          "relative text-xs font-semibold uppercase tracking-[0.25em] text-[#7b2635]",
          placeholderLabelClassName,
        )}
      >
        {placeholderLabel}
      </p>
      {placeholderTitle ? (
        <p
          className={cx(
            "relative mt-6 text-2xl font-semibold leading-tight text-stone-950",
            placeholderTitleClassName,
          )}
        >
          {placeholderTitle}
        </p>
      ) : null}
      {imageNumber ? (
        <p className="relative mt-3 text-sm text-[#0d2742]">
          {String(imageNumber).padStart(2, "0")}
        </p>
      ) : null}
    </div>
  );
}
