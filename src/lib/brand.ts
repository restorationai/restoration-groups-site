// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "restoration-groups",
  displayName: "The Restoration Group",
  shortName: "The Restoration Group",
  legalName: "The Restoration Group",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  domain: "therestorationgroup.com",
  canonicalUrl: "https://therestorationgroup.com",
  phone: "(844) 808-8838",
  phoneRaw: "+18448088838",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(908) 341-9611",
  trackingPhoneRaw: "+19083419611",
  email: "office@restorationgroups.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2021",
  responseMinutes: "60",
  primaryCity: "Fair Lawn",
  primaryState: "NJ",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Fair Lawn, NJ & North Jersey",
  serviceRegionDetail: "Bergen, Passaic, Essex, Union and Middlesex Counties, plus NYC boroughs",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Fair Lawn",
  addressState: "NJ",
  streetAddress: "8 Harlow Crescent",
  postalCode: "07410",
  lat: "40.9403",
  lng: "-74.1318",
  placeId: "ChIJWYxcvlr6wokRi9KZOyNx400",
  googleCid: "5612453956771500683",
  imagesBase: "https://images.therestorationgroup.com",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-E4FC6VR918",
  clarityProjectId: "zmcj27fhyq",
  logoUrl: "/images/logo.png?v=20261214",
  licenseNumbers: [] as string[],
  licenseAuthority: "NJ Division of Consumer Affairs",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "NJ Licensed Home Improvement Contractor",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm #210213"] as string[],
  trustBadges: ["IICRC Certified Firm #210213", "NJ Licensed Home Improvement Contractor", "24/7 Emergency Response", "Serving NJ Since 2021"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/e686bb6ec6ab46353c4f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/dfb6e59954cfaa75e444.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/20250b0dc509724742f2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/140f8f6393649aebf206.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/7ae0a4f4c51c80fe17fc.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/989a948a0b3c55b8e639.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/ddec295fa8cdab70cf84.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/30d7bc22856b055c4789.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/632eef12ba7af4c591fa.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/e608b72cbe44ea78f892.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/dd48662bfbdb9773f4e1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/0626df2570e5b5743e5a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/b0136f88befacedc42fa.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/49bd471839b832c6aa63.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/4bbbbab28223be653037.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/6402c05489bb1a473f48.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/fe194d630ff04384c123.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/329ba938096288c9dbdb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/d823fc38a3e58a13d285.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/ce28be11ed573a3b1831.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/dbfec0959fdcdfb199f6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/63e86117c5cf1fa9be89.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/8015e5081016c2326381.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783527517866/site-gallery/0cb0ffe1bfc4e6baf51e.jpg"] as string[],
  sameAsUrls: ["https://maps.google.com/maps?cid=5612453956771500683", "https://www.yelp.com/biz/the-restoration-group-highland-park", "https://www.homeadvisor.com/rated.DivineRestorationGroup.146130937.html", "https://www.facebook.com/media/set/?vanity=restorationgroupcentralnj&set=a.108116711980491", "https://homeguide.com/nj/paterson/water-damage-restoration/the-restoration-group-vhnT_n48y"] as string[],
  credentials: [{"name": "IICRC Certified Firm #210213", "kind": "certification", "authority": "IICRC", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "IICRC Certified Firm #210213"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.8",
  gbpReviewCount: "179",
  gbpReviews: [
    { author: "Katie", rating: 5, text: "Very happy with the work from The Restoration Group. They were courteous , professional, and kept the work space nice and clean during and after services. I would definitely recommend.", when: "December 2026" },
    { author: "Zacharias", rating: 5, text: "We had sewage flooding from our basement bathroom and Restoration Group showed up within the hour late in the night and followed-up with getting everything professionally cleaned the next morning. Very professional and exceptional customer service.", when: "December 2026" },
    { author: "Steve", rating: 5, text: "Men were very professional, did an exceptinal job cleaning up and very punctual and fast.. definitely would recommend.The office staff also kept us updated through the process.", when: "December 2026" },
    { author: "Marco", rating: 5, text: "We had a leak in the 2nd floor bathtub that caused damage in that room and in the ceiling and wall in the room below it. The insurance company recommended the Restoration Group to do the initial work - remove tiling, walls, ceiling, etc., then treat for mold, then dry everything, and then clean up…", when: "December 2026" },
    { author: "Ashley", rating: 5, text: "Came quickly, everyone was very friendly and professional.", when: "December 2026" },
    { author: "Rina", rating: 5, text: "The Restoration Group was great in communicating each step of my remediation process and they always kept to the window of time we agreed on for being on site. Thank you Restoration Group!", when: "November 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 water, fire & mold damage restoration across New Jersey.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "The Restoration Group has been restoring New Jersey homes and businesses since 2021, with crews across northern and central New Jersey, the New York City metro and eastern Pennsylvania. We specialize in rapid-response water, fire, storm and mold damage restoration through full reconstruction, and as an IICRC Certified Firm we answer the phone 24/7. When disaster strikes, our team returns your property to its pre-loss condition quickly and safely.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
