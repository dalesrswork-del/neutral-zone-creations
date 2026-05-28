// AI editing note: keep owner-editable copy, merchandising data, and launch controls in this file.
// Route components should import from here instead of duplicating product or collection content.
// Brand content: update core homepage copy, hero image, and footer text here.
// Place real hero images in public/images/hero, then set heroImageAvailable to true.
export const brandContent = {
  heroHeadline:
    "Custom gifts for sports moms, teachers, teams, and every thoughtful occasion.",
  heroDescription:
    "Boutique-style keepsakes and personalized pieces made for the people you love to celebrate.",
  heroImagePath: "/images/hero/hero-main.jpg",
  heroImageAlt: "Featured personalized gifts from Neutral Zone Creations",
  heroImageAvailable: false,
  footerDescription:
    "Boutique-style personalized gifts for sports moms, teachers, teams, and thoughtful everyday occasions.",
};

// Announcement bar: update this slim top-of-site message for seasonal promos or custom order pushes.
export const announcementBarContent = {
  enabled: true,
  text: "Custom gifts for teams, teachers, sports moms, and every thoughtful occasion.",
  linkText: "Start a Custom Order",
  linkHref: "#contact",
};

// Promo banner: update for seasonal deadlines, featured offers, and timely shopping reminders.
export const promoBannerContent = {
  enabled: true,
  eyebrow: "Limited-Time Seasonal Gifts",
  title: "Plan ahead for team gifts, teacher gifts, and holiday favorites.",
  description:
    "Custom gifting takes time — browse early for personalized pieces, team orders, and ready-to-gift seasonal favorites.",
  buttonText: "Shop Seasonal Gifts",
  buttonHref: "#seasonal-shop",
};

// Customer messaging: update these brand promises for homepage copy and merchandising sections.
export const customerMessaging = {
  convenienceMessage:
    "Shop thoughtful custom gifts in one polished place, with clear paths for occasions, seasons, and group gifting.",
  personalizationMessage:
    "Every piece is personalized with care, from names and team details to colors, themes, and gift-ready finishing touches.",
  bulkOrderMessage:
    "Bulk and team orders can be coordinated with matching details, simple personalization, and a boutique-ready feel for every recipient.",
  readyToGiftMessage:
    "Gift-ready details help each order feel finished, personal, and easy to give with confidence.",
  seasonalShoppingMessage:
    "Seasonal favorites make it easier to plan ahead for game days, teacher moments, holidays, and limited-time gifting occasions.",
};

// Preview controls: set showPreviewContent to false to hide draft/preview seasonal content sitewide.
export const contentPreviewSettings = {
  showPreviewContent: true,
};

// Homepage campaign slots: swap these seasonally without editing homepage components.
export const homepageCampaignSlots = {
  featuredCampaign: {
    enabled: true,
    showInPreview: false,
    eyebrow: "Featured Campaign",
    title: "Custom team gifts made simple, polished, and personal.",
    description: customerMessaging.bulkOrderMessage,
    imagePath: "/images/campaigns/featured-campaign.jpg",
    imageAlt: "Custom team gift campaign",
    buttonText: "Start a Custom Order",
    buttonHref: "#contact",
    backgroundStyle: "blush",
  },
  secondaryCampaign: {
    enabled: true,
    showInPreview: false,
    eyebrow: "Gift-Ready Favorites",
    title: "Thoughtful personalized pieces for every easy yes on your list.",
    description: customerMessaging.readyToGiftMessage,
    imagePath: "/images/campaigns/secondary-campaign.jpg",
    imageAlt: "Gift-ready personalized favorites",
    buttonText: "Shop by Occasion",
    buttonHref: "#shop-by-occasion",
    backgroundStyle: "cream",
  },
  seasonalCampaign: {
    enabled: true,
    showInPreview: true,
    eyebrow: "Seasonal Spotlight",
    title: "Plan ahead for game days, holidays, and limited-time favorites.",
    description: customerMessaging.seasonalShoppingMessage,
    imagePath: "/images/campaigns/seasonal-campaign.jpg",
    imageAlt: "Seasonal personalized gift campaign",
    buttonText: "Shop Seasonal Gifts",
    buttonHref: "#seasonal-shop",
    backgroundStyle: "navy",
  },
};

// Seasonal launch checklist: internal AI/owner reference for preparing seasonal updates.
// This is intentionally not rendered publicly on the homepage yet.
export const seasonalLaunchChecklist = [
  "Update currentSeason",
  "Add or update hero copy",
  "Add seasonal campaign slot",
  "Add preview products",
  "Add real Etsy or website links",
  "Confirm archived products are hidden",
  "Test mobile navigation",
  "Test collection/product links",
];

// Launch readiness: internal owner/AI reference for tracking product and section readiness.
// These flags are intentionally not rendered publicly on the website.
export const launchReadiness = {
  contentReady: false,
  imagesReady: false,
  linksReady: false,
  mobileTested: false,
  seoReady: false,
  seasonalSetupReady: false,
};

export type CurrentSeason =
  | "everyday"
  | "football"
  | "holiday"
  | "teacher-appreciation"
  | "summer";

// Seasonal homepage presets: change currentSeason to quickly swap homepage hero and promo copy.
export const seasonalHomepageSettings: { currentSeason: CurrentSeason } = {
  currentSeason: "everyday",
};

export const seasonalHomepagePresets = {
  everyday: {
    heroEyebrow: "Thoughtful Custom Gifts",
    heroHeadline:
      "Custom gifts for sports moms, teachers, teams, and every thoughtful occasion.",
    heroDescription:
      "Boutique-style keepsakes and personalized pieces made for the people you love to celebrate.",
    promoTitle: "Plan ahead for team gifts, teacher gifts, and holiday favorites.",
    promoDescription:
      "Custom gifting takes time — browse early for personalized pieces, team orders, and ready-to-gift seasonal favorites.",
    featuredCollectionSlugs: [
      "sports-mom-gifts",
      "teacher-gifts",
      "team-gifts",
    ],
  },
  football: {
    heroEyebrow: "Game Day Gift Season",
    heroHeadline:
      "Custom gifts for sports moms, teams, coaches, and Friday night favorites.",
    heroDescription:
      "Shop personalized game day pieces, team gifts, and keepsakes made for the people cheering the loudest.",
    promoTitle: "Get ahead of football season gifting.",
    promoDescription:
      "Browse early for team orders, sports mom favorites, coach gifts, and personalized pieces for busy game day weeks.",
    featuredCollectionSlugs: [
      "sports-mom-gifts",
      "team-gifts",
      "coach-gifts",
    ],
  },
  holiday: {
    heroEyebrow: "Holiday Gift Boutique",
    heroHeadline:
      "Personalized holiday gifts made for cozy moments and thoughtful surprises.",
    heroDescription:
      "Find custom ornaments, mugs, keepsakes, and ready-to-gift favorites for everyone on your seasonal list.",
    promoTitle: "Order early for personalized holiday favorites.",
    promoDescription:
      "Custom gifts need extra time during the holidays, so start with seasonal pieces, family keepsakes, and gift-ready favorites.",
    featuredCollectionSlugs: [
      "holiday-gifts",
      "teacher-gifts",
      "dog-mom-gifts",
    ],
  },
  "teacher-appreciation": {
    heroEyebrow: "Teacher Appreciation Gifts",
    heroHeadline:
      "Thoughtful teacher gifts personalized for classrooms, milestones, and thank-you moments.",
    heroDescription:
      "Celebrate favorite teachers with boutique-style custom gifts that feel polished, personal, and easy to give.",
    promoTitle: "Plan ahead for teacher appreciation gifting.",
    promoDescription:
      "Browse early for custom classroom pieces, personalized notepads, group gifts, and thoughtful end-of-year favorites.",
    featuredCollectionSlugs: [
      "teacher-gifts",
      "team-gifts",
      "holiday-gifts",
    ],
  },
  summer: {
    heroEyebrow: "Summer Gift Edit",
    heroHeadline:
      "Custom gifts for girls trips, summer teams, celebrations, and sunny little moments.",
    heroDescription:
      "Shop personalized pieces for warm-weather gatherings, travel weekends, team events, and easy seasonal gifting.",
    promoTitle: "Fresh custom gifts for summer plans.",
    promoDescription:
      "Plan ahead for trip gifts, team orders, seasonal favorites, and personalized pieces made for summer celebrations.",
    featuredCollectionSlugs: [
      "girls-trip-gifts",
      "team-gifts",
      "dog-mom-gifts",
    ],
  },
} satisfies Record<
  CurrentSeason,
  {
    heroEyebrow: string;
    heroHeadline: string;
    heroDescription: string;
    promoTitle: string;
    promoDescription: string;
    featuredCollectionSlugs: string[];
  }
>;

export type CollectionGroup =
  | "occasion"
  | "seasonal"
  | "sports"
  | "teacher"
  | "holiday"
  | "gifts-under-50"
  | "custom-orders";

export const collectionGroupLabels = {
  occasion: "Occasion",
  seasonal: "Seasonal",
  sports: "Sports",
  teacher: "Teacher",
  holiday: "Holiday",
  "gifts-under-50": "Gifts Under $50",
  "custom-orders": "Custom Orders",
} satisfies Record<CollectionGroup, string>;

// Homepage section visibility: set any section to false to hide it without deleting the section code.
export const homepageSectionVisibility = {
  hero: true,
  giftGuide: true,
  shopByOccasion: true,
  trending: true,
  bestSellers: true,
  newAndTrending: true,
  seasonalPreview: true,
  whyShopWithUs: true,
  customOrders: true,
  about: true,
  contact: true,
};

// Occasion collections: change titles, descriptions, links, image paths, and alt text for the main collection cards.
// Place real collection images in public/images/collections, then set imageAvailable to true.
export const occasionCollections = [
  {
    title: "Sports Mom Gifts",
    season: "Fall 2026",
    launchStatus: "active" as const,
    description: "Custom game day pieces for the loudest fans in the stands.",
    collectionGroups: ["occasion", "seasonal", "sports", "custom-orders"] as CollectionGroup[],
    href: "/collections/sports-mom-gifts",
    imagePath: "/images/collections/sports-mom-gifts.jpg",
    imageAlt: "Sports mom custom gift collection",
    imageAvailable: false,
  },
  {
    title: "Teacher Gifts",
    season: "Spring 2026",
    launchStatus: "active" as const,
    description: "Thoughtful classroom-ready keepsakes for favorite teachers.",
    collectionGroups: ["occasion", "teacher", "gifts-under-50", "custom-orders"] as CollectionGroup[],
    href: "/collections/teacher-gifts",
    imagePath: "/images/collections/teacher-gifts.jpg",
    imageAlt: "Teacher personalized gift collection",
    imageAvailable: false,
  },
  {
    title: "Team Gifts",
    season: "Fall 2026",
    launchStatus: "active" as const,
    description: "Personalized gifts made for squads, coaches, and players.",
    collectionGroups: ["occasion", "seasonal", "sports", "custom-orders"] as CollectionGroup[],
    href: "/collections/team-gifts",
    imagePath: "/images/collections/team-gifts.jpg",
    imageAlt: "Team gift collection for players and coaches",
    imageAvailable: false,
  },
  {
    title: "Girls Trip Gifts",
    season: "Summer 2026",
    launchStatus: "active" as const,
    description: "Matching trip favorites for weekends worth remembering.",
    collectionGroups: ["occasion", "seasonal", "gifts-under-50", "custom-orders"] as CollectionGroup[],
    href: "/collections/girls-trip-gifts",
    imagePath: "/images/collections/girls-trip-gifts.jpg",
    imageAlt: "Girls trip personalized gift collection",
    imageAvailable: false,
  },
  {
    title: "Dog Mom Gifts",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    description: "Sweet custom finds for proud pet moms and their pups.",
    collectionGroups: ["occasion", "holiday", "gifts-under-50", "custom-orders"] as CollectionGroup[],
    href: "/collections/dog-mom-gifts",
    imagePath: "/images/collections/dog-mom-gifts.jpg",
    imageAlt: "Dog mom personalized gift collection",
    imageAvailable: false,
  },
  {
    title: "Holiday Gifts",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    description: "Seasonal favorites for cozy, festive, personal gifting.",
    collectionGroups: ["occasion", "seasonal", "holiday", "custom-orders"] as CollectionGroup[],
    href: "/collections/holiday-gifts",
    imagePath: "/images/collections/holiday-gifts.jpg",
    imageAlt: "Holiday personalized gift collection",
    imageAvailable: false,
  },
];

// Header navigation: update labels and section links when homepage sections or routes change.
export const navLinks = [
  { label: "Shop by Occasion", href: "#shop-by-occasion" },
  { label: "Seasonal Shop", href: "#seasonal-shop" },
  { label: "Best Sellers", href: "#best-sellers" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const utilityLinks = ["Search", "Account", "Bag"];

// Gift guide cards: update these quick shopping paths, image paths, and alt text for seasonal gifting campaigns.
// Place real gift guide images in public/images/collections, then set imageAvailable to true.
export const giftGuides = [
  {
    title: "Gifts for Sports Moms",
    description: "Game day-ready favorites for the moms cheering from every row.",
    href: "/collections/sports-mom-gifts",
    imagePath: "/images/collections/gifts-for-sports-moms.jpg",
    imageAlt: "Gift ideas for sports moms",
    imageAvailable: false,
  },
  {
    title: "Gifts for Teachers",
    description: "Thoughtful classroom gifts that feel personal and polished.",
    href: "/collections/teacher-gifts",
    imagePath: "/images/collections/gifts-for-teachers.jpg",
    imageAlt: "Gift ideas for teachers",
    imageAvailable: false,
  },
  {
    title: "Gifts for Teams",
    description: "Coordinated custom pieces for players, coaches, and groups.",
    href: "/collections/team-gifts",
    imagePath: "/images/collections/gifts-for-teams.jpg",
    imageAlt: "Gift ideas for teams and groups",
    imageAvailable: false,
  },
  {
    title: "Gifts Under $50",
    description: "Boutique-style picks made for easy, thoughtful gifting.",
    href: "/collections/gifts-under-50",
    imagePath: "/images/collections/gifts-under-50.jpg",
    imageAlt: "Boutique gifts under fifty dollars",
    imageAvailable: false,
  },
];

// Trending collections: update these seasonally for holidays, school events, sports seasons, and gift drops.
// Place real seasonal images in public/images/collections, then set imageAvailable to true.
export const trendingCollections = [
  {
    title: "Football Season Favorites",
    season: "Fall 2026",
    launchStatus: "active" as const,
    description: "Game day gifts, spirit pieces, and sideline-ready customs.",
    collectionGroups: ["seasonal", "sports", "custom-orders"] as CollectionGroup[],
    href: "/collections/sports-mom-gifts",
    imagePath: "/images/collections/football-season-favorites.jpg",
    imageAlt: "Football season personalized gifts",
    imageAvailable: false,
  },
  {
    title: "Teacher Appreciation Gifts",
    season: "Spring 2026",
    launchStatus: "active" as const,
    description: "Polished thank-you pieces for the educators who do it all.",
    collectionGroups: ["seasonal", "teacher", "gifts-under-50", "custom-orders"] as CollectionGroup[],
    href: "/collections/teacher-gifts",
    imagePath: "/images/collections/teacher-appreciation-gifts.jpg",
    imageAlt: "Teacher appreciation personalized gifts",
    imageAvailable: false,
  },
  {
    title: "Holiday Gift Shop",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    description: "Festive personalized finds for thoughtful seasonal gifting.",
    collectionGroups: ["seasonal", "holiday", "custom-orders"] as CollectionGroup[],
    href: "/collections/holiday-gifts",
    imagePath: "/images/collections/holiday-gift-shop.jpg",
    imageAlt: "Holiday gift shop personalized gifts",
    imageAvailable: false,
  },
];

// Best seller products: update product titles, prices, image paths, alt text, sales channels, URLs, tags, and featured status here.
// Place real product images in public/images/products, then set imageAvailable to true.
// Internal admin fields below are for owner/AI workflow only and should not be rendered publicly.
export type ProductUpdatePriority = "low" | "medium" | "high";

export const sampleProducts = [
  {
    id: "sports-mom-tumbler",
    title: "Custom Sports Mom Tumbler",
    collection: "Sports Mom Gifts",
    price: "$28",
    numericPrice: 28,
    createdAt: "2026-05-01",
    season: "Fall 2026",
    launchStatus: "active" as const,
    featuredSeasonal: false,
    subtitle: "Sideline-ready custom drinkware for proud team moms.",
    description:
      "A personalized game day tumbler designed for proud sports moms, sideline cheers, and everyday gifting.",
    personalizationDetails: [
      "Add a name, team name, player number, or short custom phrase.",
      "Share preferred team colors and any sport-specific details.",
      "Proof details can be confirmed before final production.",
    ],
    perfectFor: ["Sports moms", "Game day gifts", "Team banquets"],
    fulfillmentNote:
      "Made to order. Production timing and pickup or shipping details are confirmed after personalization is reviewed.",
    imagePath: "/images/products/sample-product-1.jpg",
    imageAlt: "Custom sports mom tumbler",
    imageAvailable: false,
    salesChannel: "both" as const,
    websiteUrl: "/products/sports-mom-tumbler",
    etsyUrl: "https://www.etsy.com",
    tags: ["sports", "mom", "game day"],
    isFeatured: true,
    adminNotes:
      "Replace placeholder imagery and confirm final Etsy/product details before launch.",
    updatePriority: "high" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: true,
    needsWebsiteDetails: false,
  },
  {
    id: "teacher-name-notepad",
    title: "Personalized Teacher Notepad",
    collection: "Teacher Gifts",
    price: "$18",
    numericPrice: 18,
    createdAt: "2026-05-06",
    season: "Spring 2026",
    launchStatus: "active" as const,
    featuredSeasonal: false,
    subtitle: "Personalized classroom stationery with a thoughtful finish.",
    description:
      "A thoughtful personalized notepad for teachers, classroom notes, appreciation weeks, and end-of-year gifts.",
    personalizationDetails: [
      "Add the teacher's name, classroom title, or school year.",
      "Choose a simple phrase for the header or footer area.",
      "Best with short, easy-to-read personalization.",
    ],
    perfectFor: [
      "Teacher appreciation",
      "Back-to-school gifts",
      "End-of-year thank-yous",
    ],
    fulfillmentNote:
      "Made to order. Final timing depends on personalization approval and current order volume.",
    imagePath: "/images/products/sample-product-2.jpg",
    imageAlt: "Personalized teacher notepad",
    imageAvailable: false,
    salesChannel: "website" as const,
    websiteUrl: "/products/teacher-name-notepad",
    etsyUrl: "",
    tags: ["teacher", "school", "personalized"],
    isFeatured: true,
    adminNotes:
      "Add real product photography and review personalization details for teacher season.",
    updatePriority: "medium" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: false,
    needsWebsiteDetails: false,
  },
  {
    id: "team-gift-bundle",
    title: "Team Gift Bundle",
    collection: "Team Gifts",
    price: "$34",
    numericPrice: 34,
    createdAt: "2026-05-10",
    season: "Fall 2026",
    launchStatus: "preview" as const,
    featuredSeasonal: false,
    subtitle: "Coordinated gifting for players, coaches, and squads.",
    description:
      "A coordinated custom bundle concept for teams, coaches, squads, and group celebrations.",
    personalizationDetails: [
      "Group names, player numbers, and coach names can be planned together.",
      "Team colors and occasion details help shape the bundle direction.",
      "Bulk personalization details are reviewed before production.",
    ],
    perfectFor: ["Teams", "Coaches", "Senior night"],
    fulfillmentNote:
      "Coming soon. Fulfillment options will be shared once this product is ready to order.",
    imagePath: "/images/products/sample-product-3.jpg",
    imageAlt: "Team gift bundle",
    imageAvailable: false,
    salesChannel: "coming-soon" as const,
    websiteUrl: "",
    etsyUrl: "",
    tags: ["team", "group", "coach"],
    isFeatured: true,
    adminNotes:
      "Preview product needs final pricing, imagery, ordering path, and launch details.",
    updatePriority: "high" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: false,
    needsWebsiteDetails: true,
  },
  {
    id: "girls-trip-pouch",
    title: "Girls Trip Gift Pouch",
    collection: "Girls Trip Gifts",
    price: "$22",
    numericPrice: 22,
    createdAt: "2026-05-08",
    season: "Summer 2026",
    launchStatus: "archived" as const,
    featuredSeasonal: false,
    subtitle: "A matching travel pouch for weekends worth remembering.",
    description:
      "A personalized travel pouch made for matching weekend gifts, birthday trips, and friend getaways.",
    personalizationDetails: [
      "Add names, initials, destination text, or trip dates.",
      "Share a preferred color direction or trip theme.",
      "Short personalization keeps the design polished and readable.",
    ],
    perfectFor: ["Girls trips", "Birthday weekends", "Bridesmaid gifts"],
    fulfillmentNote:
      "This sample currently links to Etsy for ordering and fulfillment details.",
    imagePath: "/images/products/sample-product-4.jpg",
    imageAlt: "Girls trip gift pouch",
    imageAvailable: false,
    salesChannel: "etsy" as const,
    websiteUrl: "",
    etsyUrl: "https://www.etsy.com",
    tags: ["travel", "friends", "weekend"],
    isFeatured: false,
    adminNotes:
      "Archived sample kept for reference; confirm it stays hidden before seasonal launches.",
    updatePriority: "low" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: true,
    needsWebsiteDetails: false,
  },
  {
    id: "dog-mom-ornament",
    title: "Dog Mom Keepsake Ornament",
    collection: "Dog Mom Gifts",
    price: "$16",
    numericPrice: 16,
    createdAt: "2026-05-03",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    featuredSeasonal: true,
    subtitle: "A sweet seasonal keepsake for proud pet moms.",
    description:
      "A sweet keepsake ornament for proud dog moms and pet lovers who want a personal seasonal gift.",
    personalizationDetails: [
      "Add a pet name, year, or short keepsake message.",
      "Share preferred colors or simple style notes.",
      "Best with one to two lines of custom text.",
    ],
    perfectFor: ["Dog moms", "Pet memorial gifts", "Holiday keepsakes"],
    fulfillmentNote:
      "This sample currently links to Etsy for ordering and fulfillment details.",
    imagePath: "/images/products/sample-product-5.jpg",
    imageAlt: "Dog mom keepsake ornament",
    imageAvailable: false,
    salesChannel: "etsy" as const,
    websiteUrl: "",
    etsyUrl: "https://www.etsy.com",
    tags: ["dog mom", "pet", "keepsake"],
    isFeatured: true,
    adminNotes:
      "Add real ornament photo and replace placeholder Etsy link when listing is live.",
    updatePriority: "medium" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: true,
    needsWebsiteDetails: false,
  },
  {
    id: "holiday-custom-mug",
    title: "Holiday Custom Mug",
    collection: "Holiday Gifts",
    price: "$24",
    numericPrice: 24,
    createdAt: "2026-05-12",
    season: "Holiday 2026",
    launchStatus: "active" as const,
    featuredSeasonal: true,
    subtitle: "Cozy personalized drinkware for holiday gifting.",
    description:
      "A festive custom mug for cozy holiday mornings, seasonal gifting, and personalized winter traditions.",
    personalizationDetails: [
      "Add a name, family phrase, year, or holiday message.",
      "Share preferred seasonal colors or a simple theme.",
      "Personalization is reviewed for layout before production.",
    ],
    perfectFor: ["Holiday gifts", "Coworker gifts", "Family traditions"],
    fulfillmentNote:
      "Made to order. Holiday turnaround can vary during busy seasons, so timing is confirmed before production.",
    imagePath: "/images/products/sample-product-6.jpg",
    imageAlt: "Holiday custom mug",
    imageAvailable: false,
    salesChannel: "both" as const,
    websiteUrl: "/products/holiday-custom-mug",
    etsyUrl: "https://www.etsy.com",
    tags: ["holiday", "mug", "gift"],
    isFeatured: true,
    adminNotes:
      "Confirm holiday product details, photography, and final Etsy URL before peak season.",
    updatePriority: "high" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: true,
    needsWebsiteDetails: false,
  },
];

export const collectionProducts = [
  {
    id: "collection-placeholder-1",
    title: "Personalized Gift Favorite",
    collection: "Custom Gifts",
    price: "$24",
    numericPrice: 24,
    createdAt: "2026-05-02",
    season: "Spring 2026",
    launchStatus: "preview" as const,
    featuredSeasonal: false,
    subtitle: "A polished personalized favorite preparing for launch.",
    description:
      "A coming-soon personalized gift favorite for future boutique collection drops.",
    personalizationDetails: [
      "Personalization options will be announced with the product launch.",
      "Final design details are still being shaped.",
      "Join future collection updates for availability timing.",
    ],
    perfectFor: ["Personalized gifting", "Everyday occasions"],
    fulfillmentNote:
      "Coming soon. This product is not yet available for ordering.",
    imagePath: "/images/products/collection-placeholder-1.jpg",
    imageAlt: "Personalized gift favorite",
    imageAvailable: false,
    salesChannel: "coming-soon" as const,
    websiteUrl: "",
    etsyUrl: "",
    tags: ["personalized", "gift ready", "seasonal"],
    isFeatured: true,
    adminNotes:
      "Coming-soon placeholder needs full product detail copy, image, and sales channel decision.",
    updatePriority: "high" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: false,
    needsWebsiteDetails: true,
  },
  {
    id: "collection-placeholder-2",
    title: "Custom Boutique Keepsake",
    collection: "Custom Gifts",
    price: "$28",
    numericPrice: 28,
    createdAt: "2026-05-09",
    season: "Core",
    launchStatus: "active" as const,
    featuredSeasonal: false,
    subtitle: "A keepsake-style gift with custom boutique details.",
    description:
      "A custom keepsake concept with boutique-style personalization for thoughtful everyday gifting.",
    personalizationDetails: [
      "Add names, dates, initials, or a short keepsake phrase.",
      "Share the occasion and any preferred color direction.",
      "Design details are confirmed before production begins.",
    ],
    perfectFor: ["Birthday gifts", "Thank-you gifts", "Everyday keepsakes"],
    fulfillmentNote:
      "Made to order. Production and delivery timing are confirmed after custom details are reviewed.",
    imagePath: "/images/products/collection-placeholder-2.jpg",
    imageAlt: "Custom boutique keepsake",
    imageAvailable: false,
    salesChannel: "website" as const,
    websiteUrl: "/products/collection-placeholder-2",
    etsyUrl: "",
    tags: ["personalized", "keepsake", "gift ready", "under 50"],
    isFeatured: true,
    adminNotes:
      "Website-only product needs real imagery and final detail review before promotion.",
    updatePriority: "medium" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: false,
    needsWebsiteDetails: false,
  },
  {
    id: "collection-placeholder-3",
    title: "Made-to-Order Gift Set",
    collection: "Custom Gifts",
    price: "$34",
    numericPrice: 34,
    createdAt: "2026-05-14",
    season: "Fall 2026",
    launchStatus: "active" as const,
    featuredSeasonal: false,
    subtitle: "A coordinated gift set for thoughtful group orders.",
    description:
      "A made-to-order gift set concept for coordinated custom pieces and celebration-ready packaging.",
    personalizationDetails: [
      "Choose a shared theme, occasion, or group name for the set.",
      "Names or short custom phrases can be added to individual pieces.",
      "Set contents and personalization are confirmed before production.",
    ],
    perfectFor: ["Group gifts", "Custom sets", "Special occasions"],
    fulfillmentNote:
      "Made to order. Larger sets may need extra production time depending on quantity and personalization.",
    imagePath: "/images/products/collection-placeholder-3.jpg",
    imageAlt: "Made-to-order gift set",
    imageAvailable: false,
    salesChannel: "both" as const,
    websiteUrl: "/products/collection-placeholder-3",
    etsyUrl: "https://www.etsy.com",
    tags: ["made to order", "gift set", "team orders", "under 50"],
    isFeatured: true,
    adminNotes:
      "Confirm coordinated set contents, real imagery, and final Etsy URL before featuring.",
    updatePriority: "medium" as ProductUpdatePriority,
    needsImage: true,
    needsEtsyLink: true,
    needsWebsiteDetails: false,
  },
];

export const productCatalog = [...sampleProducts, ...collectionProducts];

export const activeProductCatalog = productCatalog.filter(
  (product) => product.launchStatus === "active",
);

export const activeCollectionProducts = collectionProducts.filter(
  (product) => product.launchStatus === "active",
);

export const visibleProductCatalog = productCatalog.filter(
  (product) =>
    product.launchStatus === "active" ||
    (contentPreviewSettings.showPreviewContent &&
      product.launchStatus === "preview"),
);

export const websiteProducts = visibleProductCatalog.filter(
  (product) =>
    (product.salesChannel === "website" || product.salesChannel === "both"),
);

export const activeTrendingCollections = trendingCollections.filter(
  (collection) => collection.launchStatus === "active",
);

export const homepageCollectionsByGroup = occasionCollections.reduce(
  (groups, collection) => {
    collection.collectionGroups.forEach((group) => {
      groups[group].push(collection);
    });

    return groups;
  },
  {
    occasion: [],
    seasonal: [],
    sports: [],
    teacher: [],
    holiday: [],
    "gifts-under-50": [],
    "custom-orders": [],
  } as Record<CollectionGroup, typeof occasionCollections>,
);

export const activeTrendingCollectionsByGroup = activeTrendingCollections.reduce(
  (groups, collection) => {
    collection.collectionGroups.forEach((group) => {
      groups[group].push(collection);
    });

    return groups;
  },
  {
    occasion: [],
    seasonal: [],
    sports: [],
    teacher: [],
    holiday: [],
    "gifts-under-50": [],
    "custom-orders": [],
  } as Record<CollectionGroup, typeof activeTrendingCollections>,
);

// Value cards: update these trust/value messages when the brand promise changes.
export const valueCards = [
  {
    title: "Personalized with Care",
    description: customerMessaging.personalizationMessage,
  },
  {
    title: "Ready for Gifting",
    description: customerMessaging.readyToGiftMessage,
  },
  {
    title: "Perfect for Teams & Groups",
    description: customerMessaging.bulkOrderMessage,
  },
  {
    title: "Seasonal Drops You'll Love",
    description: customerMessaging.seasonalShoppingMessage,
  },
];

// Footer links: update footer group labels and link names here. Links can stay "#" until real pages exist.
export const footerLinks = [
  {
    title: "Shop",
    links: [
      { label: "Sports Mom Gifts", href: "/collections/sports-mom-gifts" },
      { label: "Teacher Gifts", href: "/collections/teacher-gifts" },
      { label: "Team Gifts", href: "/collections/team-gifts" },
      { label: "Holiday Gifts", href: "/collections/holiday-gifts" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "Shipping", href: "#contact" },
      { label: "Custom Orders", href: "#contact" },
      { label: "FAQs", href: "#contact" },
    ],
  },
  {
    title: "Brand",
    links: [
      { label: "About", href: "#about" },
      { label: "Etsy Shop", href: "https://www.etsy.com" },
      { label: "Instagram", href: "https://www.instagram.com" },
    ],
  },
];
